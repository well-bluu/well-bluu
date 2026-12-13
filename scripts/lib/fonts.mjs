import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import opentype from "opentype.js";
import subsetFont from "subset-font";

const dir = fileURLToPath(new URL("../fonts/", import.meta.url));

const sources = {
  d: { file: "DelaGothicOne.ttf", family: "Dela" },
  m: { file: "ZenKaku-Medium.ttf", family: "ZenKaku", weight: 500 },
  b: { file: "ZenKaku-Bold.ttf", family: "ZenKakuB", weight: 700 },
};

const loaded = {};

export async function loadFonts() {
  for (const [key, src] of Object.entries(sources)) {
    const raw = await readFile(dir + src.file);
    const ab = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength);
    loaded[key] = { ...src, raw, font: opentype.parse(ab) };
  }
}

export function measure(text, key, size, tracking = 0) {
  return loaded[key].font.getAdvanceWidth(text, size, { kerning: true }) + tracking * Math.max(0, [...text].length - 1);
}

export function wrap(text, key, size, maxWidth) {
  const lines = [];
  let line = "";
  for (const w of text.split(/\s+/)) {
    const next = line ? line + " " + w : w;
    if (line && measure(next, key, size) > maxWidth) {
      lines.push(line);
      line = w;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function fit(text, key, size, maxWidth, min = 10, tracking = 0) {
  let s = size;
  while (s > min && measure(text, key, s, tracking) > maxWidth) s -= 0.5;
  return s;
}

const decode = (s) =>
  s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");

export async function fontFaces(svgBody) {
  const chars = {};
  for (const m of svgBody.matchAll(/<text[^>]*class="([a-z])[^"]*"[^>]*>([\s\S]*?)<\/text>/g)) {
    const key = m[1];
    if (!sources[key]) continue;
    chars[key] = (chars[key] || " ") + decode(m[2].replace(/<[^>]+>/g, ""));
  }
  let css = "";
  for (const [key, str] of Object.entries(chars)) {
    const f = loaded[key];
    const woff2 = await subsetFont(f.raw, [...new Set(str)].join(""), { targetFormat: "woff2" });
    css += `@font-face{font-family:'${f.family}';src:url(data:font/woff2;base64,${woff2.toString("base64")}) format('woff2')}.${key}{font-family:'${f.family}',sans-serif}`;
  }
  return css;
}
