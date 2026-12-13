import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { loadFonts } from "./lib/fonts.mjs";
import { me, islands, fallbackPosts, fallbackStats } from "./lib/data.mjs";
import { hero, wanted, devilFruit, voyage, episode, status, nextEpisode, linkButton } from "./lib/cards.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const only = process.argv.includes("--live-only");

async function out(path, content) {
  await writeFile(root + path, content);
  console.log(`${path}  ${(Buffer.byteLength(content) / 1024).toFixed(1)} KB`);
}

async function latestPosts(n = 4) {
  try {
    const res = await fetch(me.rss, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`RSS ${res.status}`);
    const xml = await res.text();
    const pick = (item, tag) => {
      const m = item.match(new RegExp(`<${tag}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${tag}>`));
      return m ? m[1].trim() : "";
    };
    const unescape = (s) =>
      s.replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
    const posts = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => ({
      title: unescape(pick(item, "title")),
      date: new Date(pick(item, "pubDate")).toISOString().slice(0, 10),
      category: unescape(pick(item, "category")) || "Notes",
    }));
    if (!posts.length) throw new Error("RSS had no items");
    posts.sort((a, b) => b.date.localeCompare(a.date));
    return posts.slice(0, n);
  } catch (err) {
    console.warn(`Using fallback posts: ${err.message}`);
    return fallbackPosts.slice(0, n);
  }
}

const query = `query($login:String!){user(login:$login){pullRequests{totalCount}contributionsCollection{totalCommitContributions restrictedContributionsCount}repositoriesContributedTo(first:1,contributionTypes:[COMMIT,PULL_REQUEST,REPOSITORY]){totalCount}repositories(first:100,ownerAffiliations:OWNER,isFork:false){nodes{stargazerCount languages(first:10,orderBy:{field:SIZE,direction:DESC}){edges{size node{name color}}}}}}}`;

async function githubStats() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    console.warn("Using fallback stats: no GITHUB_TOKEN");
    return fallbackStats;
  }
  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json", "User-Agent": "profile-readme-build" },
      body: JSON.stringify({ query, variables: { login: me.handle } }),
      signal: AbortSignal.timeout(20000),
    });
    const json = await res.json();
    if (!res.ok || json.errors) throw new Error(JSON.stringify(json.errors || res.status));
    const u = json.data.user;
    const sizes = new Map();
    let stars = 0;
    for (const r of u.repositories.nodes) {
      stars += r.stargazerCount;
      for (const e of r.languages.edges) {
        const cur = sizes.get(e.node.name) || { size: 0, color: e.node.color || "#999999" };
        cur.size += e.size;
        sizes.set(e.node.name, cur);
      }
    }
    const total = [...sizes.values()].reduce((s, v) => s + v.size, 0) || 1;
    const langs = [...sizes.entries()]
      .sort((a, b) => b[1].size - a[1].size)
      .slice(0, 6)
      .map(([name, v]) => ({ name, pct: (v.size / total) * 100, color: v.color }));
    return {
      commits: u.contributionsCollection.totalCommitContributions + u.contributionsCollection.restrictedContributionsCount,
      prs: u.pullRequests.totalCount,
      contributedTo: u.repositoriesContributedTo.totalCount,
      stars,
      langs,
    };
  } catch (err) {
    console.warn(`Using fallback stats: ${err.message}`);
    return fallbackStats;
  }
}

await loadFonts();
await mkdir(root + "assets", { recursive: true });
await mkdir(root + "profile", { recursive: true });

const stats = await githubStats();
await out("profile/status.svg", await status(stats, await latestPosts()));
await out("profile/wanted.svg", await wanted(stats));

if (!only) {
  await out("assets/hero.svg", await hero());
  await out("assets/fruit.svg", await devilFruit());
  await out("assets/voyage.svg", await voyage());
  for (const [i, p] of islands.entries()) await out(`assets/ep-${p.key}.svg`, await episode(p, i));
  await out("assets/next.svg", await nextEpisode());
  await out("assets/link-linkedin.svg", await linkButton("linkedin", "LinkedIn", "kendall-maputi"));
  await out("assets/link-portfolio.svg", await linkButton("portfolio", "Portfolio", "kendall-maputi.vercel.app"));
  await out("assets/link-email.svg", await linkButton("email", "Email", "Click, or copy below ↓"));
  await out("assets/link-cv.svg", await linkButton("cv", "CV", "View the PDF"));
}
