import * as icons from "simple-icons";
import { fontFaces, measure } from "./fonts.mjs";

export const C = {
  ink: "#121016",
  inkSoft: "#4A4651",
  gray: "#8C8894",
  line: "#DAD6E0",
  paper: "#FFFFFF",
  paper2: "#F7F5F2",
  purple: "#7B5CFF",
  purpleDeep: "#5A3FD9",
  purpleSoft: "#ECE7FF",
  gold: "#F6B92B",
  goldSoft: "#FFF2C9",
  pink: "#FF8FA6",
  skin: "#F8DCC6",
  hair: "#3466D6",
  hairDark: "#1E3F98",
  mouth: "#7A1F2E",
  straw: "#F2C35B",
  strawDeep: "#B9862E",
  red: "#D7263D",
  parch: "#F4E6C6",
  parchDeep: "#5A3A1C",
};

export const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const n1 = (v) => Number(v.toFixed(1));

const baseCss = `
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes drift{0%,100%{transform:translateX(0)}50%{transform:translateX(16px)}}
@keyframes driftb{0%,100%{transform:translateX(0)}50%{transform:translateX(-14px)}}
@keyframes don{0%,55%,100%{transform:scale(1)}7%{transform:scale(1.32)}18%{transform:scale(.94)}28%{transform:scale(1.05)}}
@keyframes boing{0%,70%,100%{transform:translateY(0) scale(1,1)}76%{transform:translateY(0) scale(1.18,.78)}84%{transform:translateY(-14px) scale(.88,1.14)}92%{transform:translateY(0) scale(1.06,.95)}}
@keyframes laugh{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(4deg)}}
@keyframes wiggle{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(12deg)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes blink{0%,49%{opacity:1}50%,100%{opacity:0}}
@keyframes flame{0%,100%{transform:scale(1,1)}50%{transform:scale(1.035,1.08)}}
@keyframes steam{0%{transform:translateY(0) scale(.7);opacity:0}25%{opacity:1}100%{transform:translateY(-30px) scale(1.15);opacity:0}}
@keyframes pulse{0%,100%{opacity:.55}50%{opacity:1}}
.fb{transform-box:fill-box;transform-origin:center}
.bob{animation:bob 3.2s ease-in-out infinite}
.drift{animation:drift 11s ease-in-out infinite}
.driftb{animation:driftb 13s ease-in-out infinite}
.don{animation:don 1.8s cubic-bezier(.3,1.6,.5,1) infinite;transform-box:fill-box;transform-origin:center}
.boing{animation:boing 3.6s cubic-bezier(.3,1.5,.5,1) infinite;transform-box:fill-box;transform-origin:50% 100%}
.laugh{animation:laugh .9s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 90%}
.wiggle{animation:wiggle 1.2s ease-in-out infinite;transform-box:fill-box;transform-origin:0% 100%}
.flame{animation:flame 1.4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}
.steam{animation:steam 2.6s ease-out infinite;transform-box:fill-box;transform-origin:center}
.caret{animation:blink 1s steps(1) infinite}
.pulse{animation:pulse 2.4s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
`;

const defsCommon = `<pattern id="tone" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="3.5" cy="3.5" r="1.3" fill="${C.ink}"/></pattern><pattern id="toneP" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="3.5" cy="3.5" r="1.5" fill="${C.purple}"/></pattern>`;

export async function svg({ w, h, label, body, css = "", defs = "" }) {
  const style = (await fontFaces(body)) + baseCss + css;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}"><title>${esc(
    label
  )}</title><style>${style.replace(/\s*\n\s*/g, "")}</style><defs>${defsCommon}${defs}</defs>${body}</svg>`;
}

export function text(x, y, str, { f = "m", size = 16, fill = C.ink, anchor = "start", tracking = 0, stroke, sw = 0, extra = "" } = {}) {
  const st = stroke ? ` stroke="${stroke}" stroke-width="${sw}" paint-order="stroke fill" stroke-linejoin="round"` : "";
  const tr = tracking ? ` letter-spacing="${tracking}"` : "";
  return `<text x="${n1(x)}" y="${n1(y)}" class="${f}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${tr}${st} ${extra}>${esc(str)}</text>`;
}

export function vtext(x, y, str, { f = "b", size = 16, fill = C.ink, gap = 1.12 } = {}) {
  return [...str].map((ch, i) => text(x, y + i * size * gap, ch, { f, size, fill, anchor: "middle" })).join("");
}

export function page(x, y, w, h, { fill = C.paper, sw = 2.5 } = {}) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${C.ink}" stroke-width="${sw}"/>`;
}

export function speedLines(cx, cy, r0, r1, n, seed, { color = C.ink, opacity = 0.12 } = {}) {
  const r = rng(seed);
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * 2 * i) / n + (r() - 0.5) * 0.08;
    const s = r0 + r() * 40;
    const e = r1 - r() * 60;
    d += `M${n1(cx + Math.cos(a) * s)} ${n1(cy + Math.sin(a) * s)}L${n1(cx + Math.cos(a) * e)} ${n1(cy + Math.sin(a) * e)}`;
  }
  return `<path d="${d}" stroke="${color}" stroke-width="1.4" opacity="${opacity}" stroke-linecap="round"/>`;
}

export function cloud(cx, cy, s = 1, { seed = 1, swirl = true, sw = 2.6 } = {}) {
  const r = rng(seed);
  const puffs = [
    [-62, 8, 28],
    [-32, -12, 34],
    [4, -24, 40],
    [40, -8, 32],
    [68, 10, 24],
    [-18, 16, 28],
    [24, 16, 30],
  ].map(([x, y, rr]) => [x + (r() - 0.5) * 8, y + (r() - 0.5) * 6, rr * (0.92 + r() * 0.16)]);
  const k = sw / s;
  const outline = puffs.map(([x, y, rr]) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(rr + k)}"/>`).join("");
  const fill = puffs.map(([x, y, rr]) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(rr)}"/>`).join("");
  const sw2 = swirl
    ? `<path d="M-6 -4 a3 3 0 1 1 6 0 a6 6 0 1 1 -12 0 a10 10 0 1 1 20 0 a14 14 0 1 1 -28 0" fill="none" stroke="${C.purple}" stroke-width="${n1(2.4 / s)}" stroke-linecap="round"/>`
    : "";
  return `<g transform="translate(${cx} ${cy}) scale(${s})"><g fill="${C.ink}">${outline}</g><g fill="${C.paper}">${fill}</g><path d="M-70 18 Q0 30 76 16" fill="none" stroke="${C.purpleSoft}" stroke-width="${n1(8 / s)}" stroke-linecap="round" opacity=".9"/>${sw2}</g>`;
}

export function sun(cx, cy, r, { rays = 16 } = {}) {
  let d = "";
  for (let i = 0; i < rays; i++) {
    const a = (Math.PI * 2 * i) / rays;
    d += `M${n1(Math.cos(a) * (r + 10))} ${n1(Math.sin(a) * (r + 10))}L${n1(Math.cos(a) * (r + (i % 2 ? 22 : 34)))} ${n1(Math.sin(a) * (r + (i % 2 ? 22 : 34)))}`;
  }
  return `<g transform="translate(${cx} ${cy})"><g style="animation:spin 40s linear infinite"><path d="${d}" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/></g><circle r="${r}" fill="${C.gold}" stroke="${C.ink}" stroke-width="2.6"/><circle r="${r - 8}" fill="url(#tone)" opacity=".12"/></g>`;
}

export function sfx(x, y, str, { size = 44, rot = 0, delay = 0, fill = C.ink, stroke = C.paper, sw = 7 } = {}) {
  return `<g transform="translate(${x} ${y}) rotate(${rot})"><g class="don" style="animation-delay:${delay}s">${text(0, 0, str, { f: "d", size, fill, anchor: "middle", stroke, sw })}</g></g>`;
}

export function mascot(cx, cy, s = 1) {
  const ink = `stroke="${C.ink}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const collar = [[-46, -56, 11], [-28, -61, 12], [-9, -63, 11], [10, -63, 11], [29, -61, 12], [47, -56, 11]];
  const puff = (x, y, r, d) => `<g class="steam" style="animation-delay:${d}s"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${C.ink}" stroke-width="2.4"/></g>`;
  const hair = "M-58 -112 C-76 -126 -78 -160 -60 -176 C-74 -196 -62 -222 -40 -226 C-48 -210 -40 -198 -30 -196 C-34 -226 -14 -248 8 -246 C-2 -232 0 -218 10 -208 C16 -236 40 -244 56 -230 C44 -226 40 -214 44 -204 C62 -212 82 -196 78 -174 C70 -178 66 -174 64 -168 C80 -154 76 -124 58 -112 C54 -126 48 -132 42 -136 C36 -128 26 -128 22 -140 C16 -130 4 -130 0 -142 C-4 -130 -16 -130 -22 -140 C-26 -128 -36 -128 -42 -136 C-48 -132 -54 -126 -58 -112 Z";
  return `<g transform="translate(${cx} ${cy}) scale(${s})"><g class="bob">
<g class="laugh">
<path d="M-34 -62 C-54 -58 -60 -20 -58 2 H58 C60 -20 54 -58 34 -62 Z" fill="${C.paper}" ${ink}/>
<path d="M-8 -50 V-30 M8 -50 V-30" stroke="${C.purple}" stroke-width="2.6" stroke-linecap="round"/><circle cx="-8" cy="-28" r="3" fill="${C.purple}"/><circle cx="8" cy="-28" r="3" fill="${C.purple}"/>
${collar.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.ink}" stroke="${C.ink}" stroke-width="6"/>`).join("")}
${collar.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join("")}
<path d="M-50 -52 q6 4 12 0 M34 -54 q6 4 12 0" fill="none" stroke="${C.purpleSoft}" stroke-width="3" stroke-linecap="round"/>
<path d="M27 -60 a2.5 2.5 0 1 1 5 0 a5 5 0 1 1 -10 0" fill="none" stroke="${C.purple}" stroke-width="2" stroke-linecap="round"/>
<g class="flame"><path d="${hair}" transform="translate(7 3)" fill="${C.purpleSoft}" ${ink}/></g>
<circle cx="-50" cy="-110" r="9" fill="${C.skin}" ${ink}/><circle cx="50" cy="-110" r="9" fill="${C.skin}" ${ink}/>
<circle cx="0" cy="-114" r="50" fill="${C.skin}" ${ink}/>
<g class="flame"><path d="${hair}" fill="#fff" ${ink}/></g>
<path d="M-48 -178 C-52 -194 -46 -206 -38 -212 M-6 -196 C-8 -214 -2 -226 8 -232 M42 -194 C44 -206 50 -214 58 -218" fill="none" stroke="${C.purpleSoft}" stroke-width="4" stroke-linecap="round"/>
<path d="M-34 -104 q11 -14 22 0 M12 -104 q11 -14 22 0" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>
<ellipse cx="-33" cy="-88" rx="10" ry="5.5" fill="${C.pink}" opacity=".75"/><ellipse cx="33" cy="-88" rx="10" ry="5.5" fill="${C.pink}" opacity=".75"/>
<path d="M-24 -90 Q0 -44 24 -90 Z" fill="${C.mouth}" ${ink}/>
<path d="M-21 -89 H21 Q0 -82 -21 -89Z" fill="#fff"/>
<ellipse cx="0" cy="-66" rx="11" ry="6" fill="${C.pink}"/>
</g>
${puff(-90, -150, 7, 0)}${puff(94, -190, 6, 0.9)}${puff(-70, -238, 5, 1.7)}
<rect x="-46" y="-52" width="92" height="50" rx="7" fill="#2B2833" ${ink}/>
<circle cx="0" cy="-27" r="9" fill="${C.purple}"/><path d="M-4 -27 a2 2 0 1 1 4 0 a4 4 0 1 1 -8 0" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>
<rect x="-34" y="-46" width="16" height="9" rx="2" fill="${C.gold}" transform="rotate(-8 -26 -42)"/>
<path d="M-54 -2 H54 L60 8 H-60Z" fill="#B9B5C2" ${ink}/>
<circle cx="-52" cy="-18" r="9" fill="${C.skin}" ${ink}/><circle cx="52" cy="-18" r="9" fill="${C.skin}" ${ink}/>
<ellipse cx="-30" cy="14" rx="15" ry="8" fill="${C.ink}"/><ellipse cx="30" cy="14" rx="15" ry="8" fill="${C.ink}"/>
</g></g>`;
}

const iconMap = {
  React: "siReact",
  "Next.js": "siNextdotjs",
  Expo: "siExpo",
  Flutter: "siFlutter",
  "HTML/CSS": "siHtml5",
  TypeScript: "siTypescript",
  JavaScript: "siJavascript",
  "Node.js": "siNodedotjs",
  "Express.js": "siExpress",
  PostgreSQL: "siPostgresql",
  Supabase: "siSupabase",
  Git: "siGit",
  GitHub: "siGithub",
  Figma: "siFigma",
  Jira: "siJira",
  Notion: "siNotion",
  Drizzle: "siDrizzle",
  "React Native": "siReact",
};

export const hasIcon = (name) => Boolean(iconMap[name] && icons[iconMap[name]]);

export function icon(name, x, y, size, color = C.ink) {
  const si = icons[iconMap[name]];
  if (!si) return "";
  return `<path transform="translate(${n1(x)} ${n1(y)}) scale(${size / 24})" d="${si.path}" fill="${color}"/>`;
}

export function rule(x1, y, x2, { sw = 1.5, color = C.ink, opacity = 1, dash = "" } = {}) {
  return `<path d="M${x1} ${y}H${x2}" stroke="${color}" stroke-width="${sw}" opacity="${opacity}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
}

export function typeLines(x, y, lines, { f = "b", size = 22, fill = C.ink, cycle = 4 } = {}) {
  const T = cycle * lines.length;
  let css = "";
  let out = "";
  lines.forEach((l, i) => {
    const w = Math.ceil(measure(l, f, size)) + 2;
    const start = (i * cycle) / T;
    const p = (v) => `${((start + v / T) * 100).toFixed(2)}%`;
    const n = Math.max(6, [...l].length);
    css += `@keyframes ty${i}{0%{transform:scaleX(0)}${p(0)}{transform:scaleX(0)}${p(cycle * 0.35)}{transform:scaleX(1)}${p(cycle * 0.82)}{transform:scaleX(1)}${p(cycle * 0.95)}{transform:scaleX(0)}100%{transform:scaleX(0)}}`;
    css += `@keyframes cr${i}{0%{transform:translateX(0);opacity:0}${p(0)}{transform:translateX(0);opacity:1}${p(cycle * 0.35)}{transform:translateX(${w}px);opacity:1}${p(cycle * 0.82)}{transform:translateX(${w}px);opacity:1}${p(cycle * 0.95)}{transform:translateX(0);opacity:1}${p(cycle * 0.99)}{opacity:0}100%{opacity:0}}`;
    out += `<clipPath id="tc${i}"><rect x="${x}" y="${y - size}" width="${w}" height="${size * 1.4}" style="transform-box:fill-box;transform-origin:0 0;animation:ty${i} ${T}s steps(${n * 3},end) infinite"/></clipPath>`;
    out += `<g clip-path="url(#tc${i})">${text(x, y, l, { f, size, fill })}</g>`;
    out += `<rect x="${x + 2}" y="${y - size * 0.82}" width="3" height="${size}" fill="${C.purple}" style="animation:cr${i} ${T}s steps(${n * 3},end) infinite;opacity:0"/>`;
  });
  return { css, svg: out };
}

export function strawHat(cx, cy, s = 1, { cls = "", id = "hat" } = {}) {
  const dome = "M-84 0 C-88 -70 -60 -112 0 -114 C60 -112 88 -70 84 0 A84 24 0 0 1 -84 0Z";
  const weave = Array.from({ length: 11 }, (_, i) => {
    const a = (Math.PI * (i + 0.5)) / 11;
    return `M${n1(Math.cos(a) * 98)} ${n1(Math.sin(a) * 25 + 6)}L${n1(Math.cos(a) * 146)} ${n1(Math.sin(a) * 39 + 4)}`;
  }).join("");
  return `<g transform="translate(${cx} ${cy}) scale(${s})"><g class="${cls}">
<clipPath id="${id}"><path d="${dome}"/></clipPath>
<ellipse cx="0" cy="4" rx="156" ry="44" fill="${C.straw}" stroke="${C.ink}" stroke-width="3"/>
<path d="${weave}" stroke="${C.strawDeep}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M-140 12 A146 34 0 0 0 140 12" fill="none" stroke="${C.strawDeep}" stroke-width="2"/>
<path d="${dome}" fill="${C.straw}" stroke="${C.ink}" stroke-width="3"/>
<g clip-path="url(#${id})"><rect x="-100" y="-46" width="200" height="42" fill="${C.red}"/><path d="M-100 -46H100" stroke="${C.ink}" stroke-width="2.6"/><path d="M-100 -4 Q0 22 100 -4" fill="none" stroke="${C.ink}" stroke-width="2.6"/><path d="M-62 -72 Q0 -86 62 -72 M-74 -58 Q0 -72 74 -58 M-44 -92 Q0 -102 44 -92" fill="none" stroke="${C.strawDeep}" stroke-width="1.6"/><rect x="18" y="-120" width="90" height="140" fill="${C.ink}" opacity=".08"/></g>
<path d="M-38 -100 C-20 -108 20 -108 38 -100" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>
</g></g>`;
}

export function jollyRoger(cx, cy, s = 1, { bone = C.paper, bg = C.ink, band = C.hair, id = "jr" } = {}) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
<g fill="${bone}"><rect x="-34" y="-4" width="68" height="9" rx="4.5" transform="rotate(32)"/><rect x="-34" y="-4" width="68" height="9" rx="4.5" transform="rotate(-32)"/>
<circle cx="-30" cy="-15" r="6"/><circle cx="-26" cy="-22" r="6"/><circle cx="30" cy="-15" r="6"/><circle cx="26" cy="-22" r="6"/><circle cx="-30" cy="15" r="6"/><circle cx="-26" cy="22" r="6"/><circle cx="30" cy="15" r="6"/><circle cx="26" cy="22" r="6"/>
<circle cx="0" cy="-6" r="21"/><rect x="-12" y="6" width="24" height="16" rx="5"/></g>
<clipPath id="${id}"><circle cx="0" cy="-6" r="21"/></clipPath>
<rect x="-24" y="-22" width="48" height="9" fill="${band}" clip-path="url(#${id})"/>
<path d="M20 -18 l12 -6 l-3 8 l9 2 l-12 4Z" fill="${band}"/>
<g fill="${bg}"><ellipse cx="-8" cy="-3" rx="6" ry="6.5"/><ellipse cx="8" cy="-3" rx="6" ry="6.5"/><path d="M0 4 l-3 5 h6Z"/><rect x="-6" y="15" width="2" height="6"/><rect x="-1" y="15" width="2" height="6"/><rect x="4" y="15" width="2" height="6"/></g>
</g>`;
}

export function berry(x, y, size, color = C.ink) {
  const w = size * 0.62;
  return `<g transform="translate(${n1(x)} ${n1(y)})">${text(0, 0, "B", { f: "d", size, fill: color })}<path d="M${n1(w * 0.34)} ${n1(-size * 0.92)}V${n1(size * 0.14)}M${n1(w * 0.62)} ${n1(-size * 0.92)}V${n1(size * 0.14)}" stroke="${color}" stroke-width="${n1(size * 0.07)}" stroke-linecap="round"/></g>`;
}

export function ship(cx, cy, s = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">
<path d="M-46 -4 H48 C44 10 30 16 14 17 H-30 C-40 15 -46 8 -46 -4Z" fill="${C.paper}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>
<path d="M-46 -4 V-16 H-26 V-4" fill="${C.paper}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>
<path d="M0 -4 V-74 M48 -2 L70 -14" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>
<path d="M-26 -68 H26 Q34 -44 26 -18 H-26 Q-18 -44 -26 -68Z" fill="${C.paper}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>
${jollyRoger(1, -42, 0.38, { bone: C.ink, bg: C.paper, band: C.hair, id: "jrs" })}
<path d="M0 -74 H22 L18 -69 L22 -64 H0" fill="${C.ink}"/>
</g>`;
}
