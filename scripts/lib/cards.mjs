import { C, svg, text, vtext, page, speedLines, cloud, sun, sfx, mascot, icon, hasIcon, rule, typeLines, strawHat, jollyRoger, berry, ship } from "./art.mjs";
import { fit, wrap, measure } from "./fonts.mjs";
import { skills, crew } from "./data.mjs";
import { episodeArt, eventIcons, linkIcons } from "./landmarks.mjs";

function bouncyWord(x, y, word, { size, fill = C.ink, stroke, sw = 0, delay = 0 }) {
  let out = "";
  let cx = x;
  [...word].forEach((ch, i) => {
    out += `<g class="boing" style="animation-delay:${(delay + i * 0.07).toFixed(2)}s">${text(cx, y, ch, { f: "d", size, fill, stroke, sw })}</g>`;
    cx += measure(ch, "d", size) + 2;
  });
  return { svg: out, w: cx - x };
}

function label(x, y, en, jp, { color = C.purple } = {}) {
  const w = measure(en, "d", 13, 2.6);
  return text(x, y, en, { f: "d", size: 13, fill: color, tracking: 2.6 }) + (jp ? text(x + w + 12, y, jp, { f: "b", size: 13, fill: C.gray }) : "");
}

export async function hero() {
  const W = 1000;
  const H = 440;
  const size = fit("KENDALL", "d", 88, 470);
  const k = bouncyWord(56, 178, "KENDALL", { size });
  const m = bouncyWord(56, 178 + size * 1.08, "MAPUTI", { size, fill: C.paper, stroke: C.ink, sw: 5, delay: 0.5 });
  const t = typeLines(58, 322, ["Software engineering student · iACADEMY Cebu", "Building web apps for real people", "Mostly React + TypeScript"], {
    size: 21,
  });
  const body = `
${page(2, 2, W - 4, H - 4)}
${speedLines(790, 210, 110, 580, 80, 3, { opacity: 0.1 })}
<circle cx="790" cy="178" r="150" fill="url(#tone)" opacity=".1"/>
${sun(790, 170, 104, { rays: 24 })}
<g class="driftb">${cloud(960, 300, 0.62, { seed: 4 })}</g>
<g class="drift">${cloud(626, 330, 0.8, { seed: 7 })}</g>
${strawHat(790, 262, 0.98, { cls: "bob", id: "heroHat" })}
${cloud(720, 372, 1.05, { seed: 2, swirl: false })}
${cloud(880, 380, 1.15, { seed: 9 })}
${sfx(628, 104, "ドン", { size: 46, rot: -12, delay: 0 })}
${sfx(940, 92, "ドン", { size: 34, rot: 10, delay: 0.25 })}
${sfx(612, 236, "ドットット", { size: 22, rot: -6, delay: 0.5 })}
${label(58, 76, "WELL-BLUU", "ソフトウェア工学専攻")}
${k.svg}
${m.svg}
${vtext(530, 78, "ケンダル・マプティ", { f: "b", size: 17, fill: C.gray })}
${t.svg}
<circle class="pulse" cx="64" cy="381" r="6" fill="${C.purple}"/>
${text(78, 386, "OPEN TO INTERNSHIPS", { f: "d", size: 14, fill: C.ink, tracking: 2 })}
${text(78 + measure("OPEN TO INTERNSHIPS", "d", 14, 2) + 18, 386, "CEBU, PH · インターン募集中", { f: "b", size: 14, fill: C.gray })}
`;
  return svg({
    w: W,
    h: H,
    label: "Kendall Maputi (well-bluu). Software engineering student at iACADEMY Cebu. Building web apps for real people, mostly React and TypeScript. A straw hat floats on sun-god clouds. Open to internships.",
    body,
    css: t.css,
  });
}

export async function wanted(stats) {
  const W = 490;
  const H = 700;
  const px = 18;
  const pw = W - 36;
  const ph = H - 36;
  const cx = W / 2;
  const fx = px + 40;
  const fw = pw - 80;
  const fy = 150;
  const fh = 260;
  const bounty = (stats.commits * 1000000).toLocaleString("en-US") + "-";
  const bsize = fit(bounty, "d", 40, pw - 120);
  const bw = measure(bounty, "d", bsize) + bsize * 0.8;
  const desc = wrap("Wanted for building web apps for real people: an ice cream shop, a boarding house, a 3D printing studio.", "m", 15, pw - 90);
  const body = `
<rect x="${px}" y="${px}" width="${pw}" height="${ph}" fill="${C.parch}" stroke="${C.ink}" stroke-width="2.5"/>
<rect x="${px + 12}" y="${px + 12}" width="${pw - 24}" height="${ph - 24}" fill="none" stroke="${C.parchDeep}" stroke-width="1.4"/>
<rect x="${px}" y="${px}" width="${pw}" height="${ph}" fill="url(#tone)" opacity=".05"/>
${text(cx, 128, "WANTED", { f: "d", size: fit("WANTED", "d", 84, pw - 70, 20, 6), fill: C.parchDeep, anchor: "middle", tracking: 6 })}
<clipPath id="photo"><rect x="${fx}" y="${fy}" width="${fw}" height="${fh}"/></clipPath>
<g clip-path="url(#photo)">
<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" fill="${C.paper}"/>
${speedLines(cx, fy + fh * 0.55, 60, 300, 50, 8, { opacity: 0.12 })}
${sun(cx + 110, fy + 64, 28)}
${cloud(cx - 4, fy + fh - 8, 1.05, { seed: 41, swirl: false })}
${mascot(cx - 4, fy + fh - 24, 0.92)}
${cloud(fx + 20, fy + fh + 4, 0.7, { seed: 43, swirl: false })}
${cloud(fx + fw - 10, fy + fh + 6, 0.7, { seed: 44, swirl: false })}
</g>
<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" fill="none" stroke="${C.parchDeep}" stroke-width="3"/>
${text(cx, fy + fh + 50, "DEAD OR ALIVE", { f: "d", size: 24, fill: C.parchDeep, anchor: "middle", tracking: 3 })}
${text(cx, fy + fh + 100, "KENDALL MAPUTI", { f: "d", size: fit("KENDALL MAPUTI", "d", 38, pw - 70, 10, 2), fill: C.ink, anchor: "middle", tracking: 2 })}
${berry(cx - bw / 2, fy + fh + 152, bsize, C.ink)}
${text(cx - bw / 2 + bsize * 0.8, fy + fh + 152, bounty, { f: "d", size: bsize, fill: C.ink })}
${rule(px + 40, fy + fh + 172, px + pw - 40, { color: C.parchDeep, sw: 1.2 })}
${desc.map((l, i) => text(cx, fy + fh + 198 + i * 21, l, { f: "m", size: 15, fill: C.parchDeep, anchor: "middle" })).join("")}
${text(cx, H - 38, "iACADEMY CEBU", { f: "d", size: 13, fill: C.parchDeep, anchor: "middle", tracking: 5 })}
`;
  return svg({
    w: W,
    h: H,
    label: `Wanted poster, dead or alive: Kendall Maputi. Bounty: ${bounty} berries, one million for every commit this past year. Wanted for building web apps for real people: an ice cream shop, a boarding house, a 3D printing studio.`,
    body,
  });
}

export async function devilFruit() {
  const W = 490;
  const H = 700;
  const L = 44;
  let out = label(L, 66, "DEVIL FRUIT", "悪魔の実");
  out += text(L, 116, "Webu Webu", { f: "d", size: 34, fill: C.ink });
  out += text(L, 158, "no Mi", { f: "d", size: 34, fill: C.purple });
  out += text(L, 188, "Model: Full-Stack", { f: "b", size: 15, fill: C.gray });
  const swirl = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0 a3 3 0 1 1 6 0 a6 6 0 1 1 -12 0 a9 9 0 1 1 18 0 a12 12 0 1 1 -24 0" fill="none" stroke="${C.ink}" stroke-width="2.6" stroke-linecap="round"/>`;
  out += `<g transform="translate(386 126)"><g class="bob"><circle r="56" fill="${C.purple}" stroke="${C.ink}" stroke-width="3"/><circle r="50" fill="url(#tone)" opacity=".15"/>${swirl(-20, -14, 1)}${swirl(18, 12, 1.05)}${swirl(-18, 28, 0.7)}${swirl(24, -26, 0.65)}<ellipse cx="-22" cy="-28" rx="11" ry="6" fill="#fff" opacity=".45" transform="rotate(-30 -22 -28)"/><path d="M-2 -54 C-4 -68 4 -80 14 -84" fill="none" stroke="${C.ink}" stroke-width="3.4" stroke-linecap="round"/><path d="M6 -72 C20 -92 44 -86 48 -72 C32 -66 18 -66 6 -72Z" fill="#7BC96F" stroke="${C.ink}" stroke-width="2.6" stroke-linejoin="round"/></g></g>`;
  let y = 236;
  out += rule(L, y - 12, W - L, { color: C.line });
  y += 18;
  for (const g of skills) {
    out += text(L, y, g.group.toUpperCase(), { f: "b", size: 12, fill: C.gray, tracking: 1.8 });
    y += 30;
    let x = L;
    for (const it of g.items) {
      const name = it.label || it;
      const hot = Boolean(it.hot);
      const iw = hasIcon(name) ? 23 : 0;
      const w = iw + measure(name, "b", 15.5) + 20;
      if (x + w > W - 30) {
        x = L;
        y += 29;
      }
      if (iw) out += icon(name, x, y - 14, 16, hot ? C.purple : C.ink);
      out += text(x + iw, y, name, { f: "b", size: 15.5, fill: hot ? C.purple : C.ink });
      x += w;
    }
    y += 36;
  }
  out += text(L, H - 76, "Side quest: 3D-printed clickers, sold by DM.", { f: "m", size: 14, fill: C.gray });
  out += text(L, H - 52, "Fuel: coffee and webnovels.", { f: "m", size: 14, fill: C.gray });
  const body = `${page(18, 18, W - 36, H - 36)}${out}`;
  return svg({
    w: W,
    h: H,
    label: `Devil fruit: the Webu Webu no Mi, model full-stack. Abilities. ${skills.map((g) => g.group + ": " + g.items.map((i) => i.label || i).join(", ")).join(". ")}.`,
    body,
  });
}

export async function voyage() {
  const W = 1000;
  const H = 170;
  const stops = [
    [470, 100],
    [590, 70],
    [710, 104],
    [830, 72],
  ];
  const end = [944, 98];
  const route = `M380 112 C 420 112, 440 100, ${stops[0][0]} ${stops[0][1]} S 560 70, ${stops[1][0]} ${stops[1][1]} S 680 104, ${stops[2][0]} ${stops[2][1]} S 800 72, ${stops[3][0]} ${stops[3][1]} S 920 98, ${end[0]} ${end[1]}`;
  let wave = "M2 136";
  for (let i = 0; i < 40; i++) wave += " q12.5 -7 25 0 t25 0";
  const body = `
${page(2, 2, W - 4, H - 4)}
<clipPath id="vc"><rect x="3" y="3" width="${W - 6}" height="${H - 6}"/></clipPath>
<g clip-path="url(#vc)">
<path d="${wave} V${H} H2Z" fill="${C.purpleSoft}"/>
<path d="${wave}" fill="none" stroke="${C.ink}" stroke-width="2"/>
<path id="rt" d="${route}" fill="none" stroke="${C.ink}" stroke-width="2.4" stroke-dasharray="3 9" stroke-linecap="round"/>
${stops
  .map(
    ([x, y], i) =>
      `<circle cx="${x}" cy="${y}" r="17" fill="${i === 0 ? C.purple : C.paper}" stroke="${C.ink}" stroke-width="2.4"/>${text(x, y + 6, String(i + 1).padStart(2, "0"), { f: "d", size: 14, fill: i === 0 ? C.paper : C.ink, anchor: "middle" })}`
  )
  .join("")}
<circle cx="${end[0]}" cy="${end[1]}" r="17" fill="${C.gold}" stroke="${C.ink}" stroke-width="2.4"/>${text(end[0], end[1] + 7, "?", { f: "d", size: 18, fill: C.ink, anchor: "middle" })}
<g><g transform="translate(0 -8)">${ship(0, 0, 0.42)}</g><animateMotion dur="16s" repeatCount="indefinite" calcMode="linear"><mpath href="#rt"/></animateMotion></g>
</g>
${label(52, 64, "GRAND LINE ARC", "偉大なる航路編")}
${text(50, 112, "Four islands so far.", { f: "d", size: 26, fill: C.ink })}
`;
  return svg({ w: W, h: H, label: "Grand Line arc: four islands so far, and a fifth still unknown. Each episode below opens its repo.", body });
}

const kanji = ["一", "二", "三", "四", "五"];

export async function episode(p, i) {
  const W = 1000;
  const H = 176;
  const band = 116;
  const desc = wrap(p.desc, "m", 16, 600).slice(0, 2);
  const tx = band + 40;
  const titleSize = fit(p.title, "d", 32, 460);
  const tw = measure(p.title, "d", titleSize);
  let meta = text(tx, 92, p.roleLong, { f: "b", size: 14, fill: C.purple });
  let mx = tx + measure(p.roleLong, "b", 14) + 16;
  for (const s of p.stack) {
    meta += text(mx, 92, "·", { f: "b", size: 14, fill: C.gray });
    mx += 14;
    if (hasIcon(s)) {
      meta += icon(s, mx, 79, 14, C.inkSoft);
      mx += 19;
    }
    meta += text(mx, 92, s, { f: "b", size: 14, fill: C.inkSoft });
    mx += measure(s, "b", 14) + 12;
  }
  const body = `
${page(2, 2, W - 4, H - 4)}
<rect x="2" y="2" width="${band}" height="${H - 4}" fill="${C.ink}"/>
${text(band / 2 + 2, 62, String(i + 1).padStart(2, "0"), { f: "d", size: 40, fill: C.paper, anchor: "middle" })}
${vtext(band / 2 + 2, 96, `第${kanji[i]}話`, { f: "b", size: 17, fill: "#BDB3FF", gap: 1.15 })}
${text(tx, 60, p.title, { f: "d", size: titleSize, fill: C.ink })}
${p.live ? `<circle class="pulse" cx="${tx + tw + 20}" cy="49" r="5" fill="${C.purple}"/>${text(tx + tw + 31, 54, "LIVE", { f: "d", size: 12, fill: C.purple, tracking: 2 })}` : ""}
${meta}
${desc.map((l, j) => text(tx, 124 + j * 24, l, { f: "m", size: 16, fill: C.inkSoft })).join("")}
${speedLines(900, 76, 50, 130, 36, 10 + i, { opacity: 0.12 })}
<circle cx="900" cy="76" r="52" fill="${C.paper}" stroke="${C.ink}" stroke-width="2"/>
<circle cx="900" cy="76" r="46" fill="url(#toneP)" opacity=".16"/>
<g transform="translate(902 96) scale(.72)"><g class="bob">${episodeArt[p.landmark]}</g></g>
${text(W - 38, H - 18, "VIEW REPO →", { f: "d", size: 12, fill: C.purple, anchor: "end", tracking: 2 })}
`;
  return svg({ w: W, h: H, label: `Episode ${i + 1}: ${p.title}, ${p.roleLong}. ${p.desc} Built with ${p.stack.join(", ")}.`, body });
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export async function status(stats, posts) {
  const W = 1000;
  const L = 52;
  let out = label(L, 64, "STATUS", "ステータス");
  out += text(W - 100, 64, "updated daily from GitHub and my blog", { f: "m", size: 13, fill: C.gray, anchor: "end" });
  out += jollyRoger(W - 66, 56, 0.5, { bone: C.ink, bg: C.paper, band: C.hair, id: "jrStatus" });
  const tiles = [
    [stats.commits, "commits", "past year"],
    [stats.prs, "pull requests", "all time"],
    [stats.contributedTo, "repos", "contributed to"],
    [stats.stars, "stars", "earned"],
  ];
  const cw = (W - 2 * L) / 4;
  tiles.forEach(([n, a, b], i) => {
    const x = L + i * cw;
    if (i) out += `<path d="M${x} 92 V168" stroke="${C.line}" stroke-width="1.5"/>`;
    out += text(x + (i ? 28 : 0), 140, n.toLocaleString("en-US"), { f: "d", size: 50, fill: i === 0 ? C.purple : C.ink });
    out += text(x + (i ? 30 : 2), 166, `${a.toUpperCase()} · ${b}`, { f: "b", size: 12, fill: C.gray, tracking: 1 });
  });
  let y = 218;
  out += label(L, y, "HAKI", "覇気 · languages");
  y += 22;
  const barW = W - 2 * L;
  const total = stats.langs.reduce((s, l) => s + l.pct, 0) || 1;
  const palette = [C.purple, C.ink, C.gold, "#B9A8FF", C.gray, C.line];
  let acc = 0;
  let bar = "";
  stats.langs.forEach((l, i) => {
    const w = (l.pct / total) * barW;
    bar += `<rect x="${(L + acc).toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="12" fill="${palette[i]}"/>`;
    acc += w;
  });
  out += `<clipPath id="bar"><rect x="${L}" y="${y}" width="${barW}" height="12" rx="6"/></clipPath><g clip-path="url(#bar)">${bar}</g>`;
  y += 40;
  let lx = L;
  stats.langs.forEach((l, i) => {
    out += `<rect x="${lx}" y="${y - 10}" width="10" height="10" rx="2" fill="${palette[i]}"/>`;
    out += text(lx + 16, y, l.name, { f: "b", size: 14, fill: C.ink });
    const pct = `${l.pct.toFixed(1)}%`;
    out += text(lx + 21 + measure(l.name, "b", 14), y, pct, { f: "m", size: 14, fill: C.gray });
    lx += 21 + measure(l.name, "b", 14) + measure(pct, "m", 14) + 24;
  });
  y += 52;
  out += rule(L, y - 20, W - L, { color: C.line });
  const top = y + 18;
  let ly = top;
  out += label(L, ly, "LOG POSE", "記録指針 · latest posts");
  ly += 34;
  for (const p of posts.slice(0, 3)) {
    const dt = new Date(p.date + "T00:00:00Z");
    out += text(L, ly, `${dt.getUTCDate()} ${MONTHS[dt.getUTCMonth()]}`, { f: "b", size: 13, fill: C.gray });
    out += text(L + 64, ly, p.title, { f: "b", size: fit(p.title, "b", 16, 370), fill: C.ink });
    ly += 32;
  }
  const R = 540;
  let ry = top;
  out += label(R, ry, "ARCS", "編 · hackathons & events");
  ry += 34;
  for (const c of crew) {
    out += `<g transform="translate(${R + 12} ${ry - 6}) scale(.62)">${eventIcons[c.icon]}</g>`;
    out += text(R + 34, ry, c.head, { f: "b", size: 15, fill: C.ink });
    out += text(R + 40 + measure(c.head, "b", 15), ry, c.sub, { f: "m", size: 15, fill: C.inkSoft });
    ry += 30;
  }
  out += `<path d="M${R - 30} ${top - 14} V${Math.max(ly, ry) - 18}" stroke="${C.line}" stroke-width="1.5"/>`;
  const H = Math.max(ly, ry) + 24;
  const body = `${page(2, 2, W - 4, H - 4)}${out}`;
  return svg({
    w: W,
    h: H,
    label: `Status: ${stats.commits} commits in the past year, ${stats.prs} pull requests, contributed to ${stats.contributedTo} repos, ${stats.stars} stars. Languages: ${stats.langs
      .map((l) => `${l.name} ${l.pct.toFixed(1)}%`)
      .join(", ")}. Latest posts: ${posts
      .slice(0, 3)
      .map((p) => p.title)
      .join("; ")}. Events: ${crew.map((c) => `${c.head}, ${c.sub}`).join("; ")}.`,
    body,
  });
}

export async function nextEpisode() {
  const W = 1000;
  const H = 300;
  const lines = wrap("I'm looking for an internship where I can learn from a team and work on real products.", "m", 17, 470);
  const body = `
${page(2, 2, W - 4, H - 4)}
${speedLines(800, 170, 100, 500, 60, 21, { opacity: 0.09 })}
${sun(915, 92, 34)}
${strawHat(900, 236, 0.34, { cls: "bob", id: "nextHat" })}
${cloud(760, 262, 1.05, { seed: 31 })}
${mascot(760, 244, 0.78)}
<g class="drift">${cloud(660, 250, 0.6, { seed: 33, swirl: false })}</g>
<g class="driftb">${cloud(930, 268, 0.6, { seed: 35, swirl: false })}</g>
${sfx(634, 100, "ドン!!", { size: 40, rot: -10 })}
${label(56, 66, "NEXT EPISODE", "次回予告")}
${text(54, 128, "Kendall joins", { f: "d", size: 40, fill: C.ink })}
${text(54, 176, "your crew?", { f: "d", size: 40, fill: C.purple })}
${lines.map((l, i) => text(56, 216 + i * 26, l, { f: "m", size: 17, fill: C.inkSoft })).join("")}
${text(56, 216 + lines.length * 26 + 20, "Links below ↓", { f: "b", size: 14, fill: C.gray })}
`;
  return svg({ w: W, h: H, label: "Next episode: Kendall joins your crew? I'm looking for an internship where I can learn from a team and work on real products.", body });
}

export async function linkButton(kind, labelText, sub) {
  const W = 240;
  const H = 70;
  const lw = measure(labelText, "d", 18, 1);
  const body = `
${page(2, 2, W - 4, H - 4, { sw: 2 })}
<g transform="translate(30 35)">${linkIcons[kind]}</g>
${text(56, 32, labelText, { f: "d", size: 18, fill: C.ink, tracking: 1 })}
<rect x="56" y="39" width="${lw.toFixed(1)}" height="4" rx="2" fill="${C.purple}"/>
${text(56, 58, sub, { f: "m", size: fit(sub, "m", 12, 170), fill: C.gray })}
`;
  return svg({ w: W, h: H, label: `${labelText}: ${sub}`, body });
}
