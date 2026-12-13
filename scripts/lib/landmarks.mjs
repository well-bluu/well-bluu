import { C } from "./art.mjs";

const ink = `stroke="${C.ink}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const thin = `stroke="${C.ink}" stroke-width="1.6" stroke-linecap="round" fill="none"`;

export const episodeArt = {
  icecream: `<path d="M-18 -30 L0 14 L18 -30Z" fill="${C.paper}" ${ink}/><path d="M-11 -22 L7 -10 M-5 -30 L12 -19 M12 -22 L-6 -10 M5 -30 L-12 -19" ${thin}/><circle cx="-8" cy="-40" r="14" fill="${C.paper}" ${ink}/><circle cx="10" cy="-42" r="13" fill="${C.purpleSoft}" ${ink}/><circle cx="1" cy="-60" r="12" fill="${C.paper}" ${ink}/><circle cx="3" cy="-77" r="5" fill="${C.purple}" ${ink}/>`,
  houses: `<path d="M-46 10 V-22 L-26 -40 L-6 -22 V10Z" fill="${C.paper}" ${ink}/><rect x="-32" y="-12" width="12" height="22" fill="${C.purpleSoft}" ${ink}/><path d="M2 10 V-32 L26 -54 L50 -32 V10Z" fill="${C.paper}" ${ink}/><rect x="14" y="-26" width="9" height="9" fill="${C.gold}" ${ink}/><rect x="30" y="-26" width="9" height="9" fill="${C.paper}" ${ink}/><rect x="19" y="-8" width="14" height="18" fill="${C.purple}" ${ink}/>`,
  leaf: `<path d="M-6 14 C-46 4 -50 -54 -8 -80 C32 -54 32 4 -6 14Z" fill="${C.paper}" ${ink}/><path d="M-6 14 C-8 -22 -8 -48 -8 -80" ${thin}/><path d="M-7 -16 L-24 -30 M-7 -36 L-26 -50 M-7 -26 L10 -42" ${thin}/><g transform="translate(30 -38)"><path d="M0 20 C-12 6 -16 -2 -16 -9 A16 16 0 1 1 16 -9 C16 -2 12 6 0 20Z" fill="${C.purple}" ${ink}/><circle cx="0" cy="-9" r="6" fill="${C.paper}" ${ink}/></g>`,
  printer: `<rect x="-42" y="-70" width="84" height="80" rx="4" fill="${C.paper}" ${ink}/><path d="M-42 -54 H42" ${ink}/><rect x="-12" y="-64" width="20" height="13" rx="2" fill="${C.purple}" ${ink}/><path d="M-2 -51 V-44" ${ink}/><rect x="-19" y="-10" width="38" height="8" rx="2" fill="${C.gold}" ${ink}/><rect x="-15" y="-19" width="30" height="8" rx="2" fill="${C.gold}" ${ink}/><rect x="-11" y="-28" width="22" height="8" rx="2" fill="${C.gold}" ${ink}/>`,
};

export const eventIcons = {
  trophy: `<path d="M-14 -16 H14 V-5 A14 14 0 0 1 -14 -5Z" fill="${C.gold}" ${ink}/><path d="M-14 -12 H-21 A7 7 0 0 0 -14 -1 M14 -12 H21 A7 7 0 0 1 14 -1" fill="none" ${ink}/><path d="M0 9 V14 M-9 17 H9" ${ink}/>`,
  flag: `<path d="M-12 18 V-20" ${ink}/><path d="M-12 -18 C0 -25 5 -12 18 -17 V1 C5 6 0 -7 -12 0Z" fill="${C.purple}" ${ink}/>`,
  mega: `<path d="M-19 -7 H-9 L12 -19 V15 L-9 3 H-19Z" fill="${C.paper}" ${ink}/><path d="M17 -9 q5 7 0 14" fill="none" ${ink}/>`,
  shield: `<path d="M0 -20 L17 -13 V0 C17 12 9 18 0 21 C-9 18 -17 12 -17 0 V-13Z" fill="${C.paper}" ${ink}/><path d="M-7 0 L-2 6 L8 -6" fill="none" stroke="${C.purple}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`,
  ticket: `<path d="M-20 -12 H20 V-4 A4 4 0 0 0 20 4 V12 H-20 V4 A4 4 0 0 0 -20 -4Z" fill="${C.goldSoft}" ${ink}/><path d="M7 -12 V12" stroke="${C.ink}" stroke-width="1.8" stroke-dasharray="3 3"/>`,
};

export const linkIcons = {
  linkedin: `<rect x="-13" y="-13" width="26" height="26" rx="5" fill="${C.ink}"/><text x="0" y="7" font-size="17" class="b" fill="#fff" text-anchor="middle">in</text>`,
  portfolio: `<circle r="13" fill="${C.paper}" ${ink}/><path d="M-13 0 H13 M0 -13 C-7 -6 -7 6 0 13 M0 -13 C7 -6 7 6 0 13" fill="none" stroke="${C.ink}" stroke-width="1.8"/>`,
  email: `<rect x="-15" y="-10" width="30" height="20" rx="3" fill="${C.paper}" ${ink}/><path d="M-13 -7 L0 3 L13 -7" fill="none" ${ink}/>`,
  cv: `<path d="M-10 -14 H5 L11 -8 V14 H-10Z" fill="${C.paper}" ${ink}/><path d="M-5 -2 H6 M-5 4 H6 M-5 10 H2" stroke="${C.ink}" stroke-width="1.8" stroke-linecap="round"/>`,
};
