// Design = format (the invite's concept) x art style x colourway. Ids look like "envelope.paisley.rani".
import { ART, ART_IDS } from "./artstyles.js";
import { getTheme as doorTheme, themeVars as doorVars, fontHref } from "./themes.js";
import { FORMATS, READY } from "./formats/list.js";
export { FORMATS, READY, ART, ART_IDS };

const METAL = {
  gold: ["#A8812F", "#F3DC85", "#8C6A22, #E9CF7A 18%, #FFF4C4 30%, #C9A24A 46%, #F7E3A0 62%, #9C7A2E 80%, #E9CF7A 100%"],
  silver: ["#8E959E", "#E9EEF3", "#6E757E, #D9DEE4 18%, #FFFFFF 30%, #A9B0B8 46%, #E6EAEE 62%, #7D848C 80%, #D9DEE4 100%"],
  rose: ["#A8706A", "#F6CFC4", "#8A5A52, #E8B7A8 18%, #FFE6DC 30%, #C98E80 46%, #F2C9BC 62%, #94625A 80%, #E8B7A8 100%"],
};
// [id, name, page, ink, accent, accent2, surface, detail, metal]
export const LIGHT = [
  ["marigold", "Marigold", "#FFF4DC", "#4A2A0A", "#E08A00", "#B3122E", "#FFE3A8", "#C9A24A", "gold"],
  ["rani", "Rani Pink", "#FCE8EF", "#4A0F2A", "#D81B60", "#E08A00", "#F8CFDD", "#C9A24A", "rose"],
  ["sindoor", "Sindoor", "#FBEDE6", "#4A0E0E", "#B3122E", "#D9932A", "#F2D5C8", "#C9A24A", "gold"],
  ["mehendi", "Mehendi", "#EEF3E2", "#23361A", "#4E7A2A", "#C9532E", "#DDE8C8", "#A8812F", "gold"],
  ["peacock", "Peacock", "#E6F2F1", "#0E3440", "#0F7C7A", "#D98A00", "#CCE6E3", "#8E959E", "silver"],
  ["royal", "Royal Purple", "#EFE8F6", "#2E1446", "#6A2A9A", "#C9922A", "#DDD0EE", "#C9A24A", "gold"],
  ["ivory", "Ivory Gold", "#FBF6EC", "#2A2118", "#A8812F", "#7A1F2B", "#F1E6CF", "#C9A24A", "gold"],
  ["blush", "Blush", "#FBEFEC", "#4A2A2E", "#C76B7A", "#A8812F", "#F4DAD5", "#C9A27A", "rose"],
  ["sky", "Sky Blue", "#EAF1FB", "#142A4A", "#2F6FD0", "#D98A1A", "#D3E2F6", "#8E959E", "silver"],
];
export const DARK = [
  ["marigold", "Marigold Night", "#1E1205", "#FFF1D6", "#F4A300", "#E04A3A", "#3A2408", "#F3DC85", "gold"],
  ["rani", "Rani Pink", "#1E0612", "#FFE6F0", "#FF4D8D", "#F4C542", "#3A0C24", "#F6CFC4", "rose"],
  ["sindoor", "Sindoor", "#1A0505", "#FFEDE6", "#E0344F", "#F3C44B", "#3A0A0E", "#F3DC85", "gold"],
  ["mehendi", "Mehendi", "#08140B", "#EAF3DD", "#8BC34A", "#F4A300", "#14281A", "#F3DC85", "gold"],
  ["peacock", "Peacock", "#04161B", "#E2F4F2", "#19B5AD", "#F4A300", "#0B2E36", "#E9EEF3", "silver"],
  ["royal", "Royal Purple", "#0E0618", "#F0E6FF", "#9B5CFF", "#F4C542", "#22103A", "#F3DC85", "gold"],
  ["midnight", "Midnight Gold", "#060608", "#F2EEE6", "#E8C26A", "#C0392B", "#17161A", "#F3DC85", "gold"],
  ["wine", "Wine", "#16060E", "#FFE6EE", "#F3A6B7", "#F6D58A", "#3A1028", "#F6CFC4", "rose"],
  ["navy", "Navy Silver", "#050B1E", "#E6EEFF", "#6FA8FF", "#E9C46A", "#10224A", "#E9EEF3", "silver"],
];
const DOOR_COLOURS = ["udaipur", "jaipur", "banaras", "mehendi", "navy", "midnight", "emerald", "indigo", "coral"];

export const fmt = (id) => FORMATS.find((x) => x.id === id) || FORMATS[0];
export function colours(formatId) {
  const f = fmt(formatId);
  if (f.id === "doors") return DOOR_COLOURS.map((id) => { const t = doorTheme(`${id}-haveli`); return { id, name: t.paletteName, swatch: [t.p[2][1], t.p[3]] }; });
  return (f.mode === "dark" ? DARK : LIGHT).map((c) => ({ id: c[0], name: c[1], swatch: [c[2], c[4]] }));
}
export const DEFAULT_DESIGN = "doors.jaali.udaipur";
export function parseDesign(id = "") {
  const legacy = id.match(/^([a-z]+)-([a-z]+)$/);                      // old "udaipur-haveli" ids
  if (legacy) return { format: "doors", art: "jaali", colour: legacy[1] };
  const [format, art, colour] = id.split(".");
  const f = fmt(format), cs = colours(f.id);
  return { format: f.id, art: ART[art] ? art : "jaali", colour: cs.some((c) => c.id === colour) ? colour : cs[0].id };
}
export const designId = (d) => `${d.format}.${d.art}.${d.colour}`;
export const totalDesigns = () => READY.length * ART_IDS.length * 9;

/** Palette for the chosen design, in the shape formats draw with. */
export function palette(d) {
  const f = fmt(d.format);
  if (f.id === "doors") {
    const t = doorTheme(`${d.colour}-haveli`), v = doorVars(t);
    return { mode: "dark", page: v["--night"], ink: "#FFF6E3", accent: v["--marigold"], accent2: v["--sindoor"], surface: v["--peacock-soft"], detail: v["--gold-2"], m1: v["--gold-1"], m2: v["--gold-2"], foil: v["--foil"], doorVars: v };
  }
  const c = (f.mode === "dark" ? DARK : LIGHT).find((x) => x[0] === d.colour);
  const m = METAL[c[8]];
  return { mode: f.mode, page: c[2], ink: c[3], accent: c[4], accent2: c[5], surface: c[6], detail: c[7], m1: m[0], m2: m[1], foil: `linear-gradient(105deg, ${m[2]})` };
}

export function artFor(d, p) {
  const a = ART[d.art];
  return { tile: a.tile(p.mode === "dark" ? p.detail : p.accent, p.mode === "dark" ? 0.12 : 0.14), center: (cls = "") => `<svg class="art-center ${cls}" viewBox="0 0 400 400" aria-hidden="true">${a.center({ a: p.mode === "dark" ? p.m2 : p.m1, b: p.accent, c: p.accent2, ink: p.ink })}</svg>`, name: a.name };
}

export function applyDesign(d, mod) {
  const p = palette(d), root = document.documentElement, st = root.style;
  const vars = p.doorVars ? { ...p.doorVars } : {
    "--night": p.page, "--peacock": p.page, "--bg-end": p.surface, "--peacock-soft": p.surface,
    "--ivory": p.ink, "--ivory-dim": `color-mix(in srgb, ${p.ink} 72%, ${p.page})`, "--marigold": p.accent, "--sindoor": p.accent2,
    "--gold-1": p.m1, "--gold-2": p.m2, "--foil": p.foil, "--deep": p.mode === "dark" ? `color-mix(in srgb, ${p.accent2} 55%, #1a0a05)` : p.ink,
    "--seal-1": p.accent, "--seal-2": p.accent2, "--seal-3": p.ink, "--seal-ring": p.accent2,
  };
  const art = ART[d.art];
  vars["--jaali"] = art.tile(p.mode === "dark" ? p.detail : p.accent, 0.08);
  vars["--jaali-door"] = art.tile(p.m2, 0.45);
  Object.assign(vars, { "--c-page": p.page, "--c-ink": p.ink, "--c-accent": p.accent, "--c-accent2": p.accent2, "--c-surface": p.surface, "--c-detail": p.detail, "--art-tile": art.tile(p.mode === "dark" ? p.detail : p.accent, 0.16) });
  for (const [k, v] of Object.entries(vars)) st.setProperty(k, v);
  root.dataset.mode = p.mode;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", p.page);
  const fonts = mod?.fonts || ["Rozha One"];
  const key = fonts.join("|"); let ready = Promise.resolve();
  if (!document.querySelector(`link[data-font="${key}"]`)) {
    const l = document.createElement("link"); l.rel = "stylesheet"; l.href = fontHref(fonts); l.dataset.font = key;
    ready = new Promise((r) => { l.onload = l.onerror = r; }); document.head.appendChild(l);
  }
  if (mod?.css) {
    let tag = document.getElementById("fmt-css");
    if (!tag) { tag = document.createElement("style"); tag.id = "fmt-css"; document.head.appendChild(tag); }
    tag.textContent = mod.css;
  }
  const fam = fonts.map((f) => f.split(":")[0]);
  return Promise.race([ready.then(() => Promise.all(fam.map((f) => document.fonts?.load(`40px "${f}"`)))), new Promise((r) => setTimeout(r, 2500))]);
}

export const loadFormat = (id) => (id === "doors" ? Promise.resolve(null) : import(`./formats/${id}.js`).then((m) => m.default));
