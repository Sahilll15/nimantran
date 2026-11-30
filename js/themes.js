import { jaali } from "./art.js";

const METALS = {
  gold: ["#A8812F", "#F3DC85", "#8C6A22, #E9CF7A 18%, #FFF4C4 30%, #C9A24A 46%, #F7E3A0 62%, #9C7A2E 80%, #E9CF7A"],
  silver: ["#8E959E", "#E9EEF3", "#6E757E, #D9DEE4 18%, #FFFFFF 30%, #A9B0B8 46%, #E6EAEE 62%, #7D848C 80%, #D9DEE4"],
  rose: ["#A8706A", "#F6CFC4", "#8A5A52, #E8B7A8 18%, #FFE6DC 30%, #C98E80 46%, #F2C9BC 62%, #94625A 80%, #E8B7A8"],
  copper: ["#9A5B2E", "#F0B98A", "#7A4520, #D98E55 18%, #FFD2A8 30%, #B86A35 46%, #E9A673 62%, #8A4F25 80%, #D98E55"],
};
const RED = ["#E0344F", "#9E0F27", "#5E0716", "#7A0A1E"];
const GOLD = ["#F7D26A", "#C9962B", "#7A5710", "#5A3D08"];

// [id, name, bg night/mid/end/soft, accent, accent2, metal, door 1/2/3/edge/panel1/panel2, seal 1/2/3/ring, sky 4 stops]
const P = [
  ["udaipur", "Udaipur Peacock", ["#0A1A26", "#0E3440", "#0B2A33", "#17505C"], "#F4A300", "#B3122E", "gold", ["#7A4320", "#4B2410", "#3A1B0B", "#2B1407", "#5A2C12", "#3A1B0B"], RED, ["#0B1236", "#3B1D5A", "#B4466B", "#F59E5B"]],
  ["jaipur", "Jaipur Pink", ["#2A0B16", "#5A1530", "#3E0F22", "#7A2846"], "#FFB3C1", "#E8A13A", "rose", ["#B4566A", "#8A3A4E", "#5E2433", "#3E1420", "#7A3446", "#4E1C2A"], ["#F2C14E", "#C98A1C", "#8A5A0E", "#6B430A"], ["#2A0B2E", "#7A2050", "#E0607A", "#FFB38A"]],
  ["banaras", "Banarasi Red", ["#1E0606", "#5C0B12", "#3D0A0E", "#7E1A22"], "#F3C44B", "#FFD98A", "gold", ["#8E1B22", "#5E0F15", "#3B080C", "#24050A", "#6E141B", "#3E0A0E"], GOLD, ["#1A0510", "#4A0E28", "#B03A3A", "#F2A05A"]],
  ["mehendi", "Mehendi Green", ["#07160D", "#14402A", "#0D2E1E", "#22583A"], "#C8E05A", "#F4A300", "gold", ["#2E5A2A", "#1D3C1B", "#122812", "#0A1A0B", "#24461F", "#142A12"], RED, ["#0A1A2A", "#1F4A3A", "#7FA04A", "#F2C85A"]],
  ["navy", "Royal Navy", ["#050B1E", "#0F2257", "#0A1840", "#1C347A"], "#E9C46A", "#F28C8C", "gold", ["#20366E", "#14244C", "#0C1734", "#070E22", "#1A2C5C", "#0E1A3A"], GOLD, ["#03071A", "#13245A", "#5A4A9A", "#E39A6A"]],
  ["midnight", "Midnight Gold", ["#050505", "#141210", "#0C0B0A", "#26221C"], "#E8C26A", "#C0392B", "gold", ["#2A231C", "#1A1511", "#100C09", "#080605", "#241D16", "#120E0A"], RED, ["#02020A", "#151530", "#3A2A50", "#C98A4A"]],
  ["maroon", "Maroon Velvet", ["#1A0509", "#4A0D1C", "#330915", "#6A1A2C"], "#F5C26B", "#F7E7CE", "rose", ["#6E1F2C", "#4A121C", "#2E0A11", "#1E060B", "#561826", "#330C15"], ["#F2E2C4", "#C9A97A", "#8A6A40", "#5A4428"], ["#14040C", "#4A0E2A", "#A8385A", "#F0A07A"]],
  ["emerald", "Emerald Palace", ["#031612", "#0A3D32", "#062B23", "#13584A"], "#F2D16B", "#E85D75", "gold", ["#1F5A4C", "#123B32", "#0A261F", "#05150F", "#184A3E", "#0C2A23"], ["#F06A8A", "#B8304E", "#701028", "#5A0C20"], ["#02101A", "#0E3A4A", "#3A8A7A", "#F2C86A"]],
  ["wine", "Wine and Rose", ["#16060E", "#3E1028", "#2A0A1B", "#5A1E3E"], "#F3A6B7", "#F6D58A", "rose", ["#6A2A3A", "#46182A", "#2C0E1A", "#1C0811", "#542032", "#2E0E1C"], GOLD, ["#12040E", "#3A0E30", "#9A3A6A", "#F4A07A"]],
  ["indigo", "Jodhpur Indigo", ["#050A1A", "#13286A", "#0C1C4E", "#2A4A9A"], "#F4A300", "#E8E2D0", "silver", ["#2A4E9A", "#1A346A", "#0E2048", "#081430", "#22427E", "#122452"], ["#F7B23A", "#D17A0E", "#8A4A05", "#5A3005"], ["#040820", "#142C6A", "#4A6AB0", "#F2B05A"]],
  ["teal", "Temple Teal", ["#031416", "#0B3E44", "#072C30", "#14585E"], "#F5A623", "#E2463A", "copper", ["#7A4A2A", "#52301A", "#341E10", "#22130A", "#603A20", "#3A2212"], ["#2BB3A8", "#13786F", "#08443F", "#053330"], ["#021018", "#0A3A48", "#3A8A8A", "#F2A75A"]],
  ["mysore", "Mysore Purple", ["#12061E", "#3A1258", "#280C3E", "#52207A"], "#F4C542", "#F06A8A", "gold", ["#5A2A7A", "#3C1A52", "#241032", "#160A20", "#4A2266", "#2A1240"], GOLD, ["#0E041E", "#3A1260", "#9A4A9A", "#F4B06A"]],
  ["sandal", "Sandalwood", ["#1A120A", "#4A3220", "#33231A", "#6A4A30"], "#F2C27A", "#9E2A2B", "copper", ["#9A6A40", "#6E4A2A", "#4A301A", "#2E1E10", "#805634", "#503420"], RED, ["#1A1020", "#5A3A4A", "#C07A5A", "#F6C27A"]],
  ["plum", "Plum Blossom", ["#1A0716", "#4E1446", "#350E30", "#6E2464"], "#FFB7D5", "#FFD166", "rose", ["#6A2A5E", "#46183E", "#2C0E26", "#1C0818", "#562250", "#320E2C"], GOLD, ["#16061A", "#4A1450", "#B04A8A", "#FFB08A"]],
  ["saffron", "Saffron Dusk", ["#1E0A02", "#5A2406", "#3E1804", "#7E3A10"], "#FFC24A", "#FFE7B0", "gold", ["#8A4A1A", "#5E3010", "#3A1C08", "#241004", "#6E3A14", "#40200A"], RED, ["#1A0820", "#5A1A3A", "#D0502A", "#FFB04A"]],
  ["olive", "Olive Grove", ["#0E1006", "#2E3412", "#20250C", "#48501E"], "#E8D36A", "#D9583B", "gold", ["#5A5A2A", "#3C3C1A", "#26260E", "#161606", "#4A4A22", "#2A2A10"], ["#E86A4A", "#B0401E", "#6A2008", "#4A1404"], ["#0A0E14", "#2A3A2A", "#8A9A4A", "#F2D07A"]],
  ["silver", "Silver Night", ["#07090C", "#1A2230", "#121822", "#2C384A"], "#C9D6E8", "#E06C75", "silver", ["#3A4656", "#262F3C", "#171D26", "#0D1117", "#303B4A", "#1C232E"], ["#E9EEF3", "#A9B0B8", "#5E656E", "#3E444C"], ["#04060C", "#1A2440", "#4A5A80", "#C8B0A0"]],
  ["coral", "Coral Sunset", ["#1E0808", "#5A1E18", "#3E1410", "#7E3228"], "#FF9A6A", "#FFD8A8", "copper", ["#A8483A", "#7A3026", "#4E1C16", "#2E0E0A", "#8A3A2E", "#561E18"], GOLD, ["#1E0A20", "#6A1E3A", "#E0604A", "#FFB86A"]],
];

// [id, name, display font, jaali pattern, top panel radius, seal radius]
const S = [
  ["haveli", "Haveli", "Rozha One", "star", "999px 999px 8px 8px", "50%"],
  ["mughal", "Mughal", "Tiro Devanagari Hindi", "lattice", "50% 50% 8px 8px / 32% 32% 8px 8px", "50%"],
  ["rajputana", "Rajputana", "Eczar", "chevron", "8px", "22%"],
  ["temple", "Temple", "Yatra One", "flower", "999px", "50% 50% 50% 50% / 60% 60% 40% 40%"],
  ["palace", "Palace", "Laila", "scales", "44px 44px 8px 8px", "30%"],
  ["garden", "Garden", "Amita", "dots", "50% 6px 50% 6px", "50% 8px 50% 8px"],
];
export const FONTS = [...new Set(S.map((s) => s[2]))];

export const THEMES = P.flatMap((p) => S.map((s) => ({ id: `${p[0]}-${s[0]}`, name: `${p[1]}, ${s[1]}`, palette: p[0], paletteName: p[1], style: s[0], styleName: s[1], p, s })));
export const PALETTES = P.map((p) => ({ id: p[0], name: p[1], swatch: [p[2][1], p[3], METALS[p[5]][1]] }));
export const STYLES = S.map((s) => ({ id: s[0], name: s[1], font: s[2] }));
export const DEFAULT_THEME = "udaipur-haveli";
export const getTheme = (id) => THEMES.find((t) => t.id === id) || THEMES[0];

/** CSS custom properties for one theme; used on :root for the invite and inline on gallery thumbnails. */
export function themeVars(t) {
  const [, , bg, accent, accent2, metal, door, seal] = t.p;
  const [, , font, pattern, panel, sealR] = t.s;
  const m = METALS[metal];
  return {
    "--night": bg[0], "--peacock": bg[1], "--bg-end": bg[2], "--peacock-soft": bg[3],
    "--marigold": accent, "--sindoor": accent2,
    "--gold-1": m[0], "--gold-2": m[1], "--foil": `linear-gradient(105deg, ${m[2]} 100%)`,
    "--door-1": door[0], "--door-2": door[1], "--door-3": door[2], "--door-edge": door[3], "--panel-1": door[4], "--panel-2": door[5],
    "--seal-1": seal[0], "--seal-2": seal[1], "--seal-3": seal[2], "--seal-ring": seal[3],
    "--seal-ink": lum(seal[1]) > 0.5 ? door[2] : m[1], "--seal-ink-2": lum(seal[1]) > 0.5 ? door[1] : m[1],
    "--display": `"${font}", "Rozha One", Georgia, serif`, "--panel-radius": panel, "--seal-radius": sealR,
    "--jaali": jaali(56, m[0], 0.08, pattern), "--jaali-door": jaali(30, m[1], 0.45, pattern),
  };
}

export const sky = (t) => t.p[8];
const lum = (hex) => { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };

export function fontHref(families) {
  return "https://fonts.googleapis.com/css2?" + families.map((f) => `family=${f.replace(/ /g, "+")}`).join("&") + "&display=swap";
}

export function applyTheme(t) {
  const root = document.documentElement.style;
  for (const [k, v] of Object.entries(themeVars(t))) root.setProperty(k, v);
  const font = t.s[2];
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t.p[2][1]);
  let ready = Promise.resolve();
  if (!document.querySelector(`link[data-font="${font}"]`)) {
    const l = document.createElement("link");
    l.rel = "stylesheet"; l.href = fontHref([font]); l.dataset.font = font;
    ready = new Promise((r) => { l.onload = l.onerror = r; });
    document.head.appendChild(l);
  }
  // Resolves once the theme's display font can paint, or after 2 s on a slow network.
  return Promise.race([ready.then(() => document.fonts?.load(`40px "${font}"`)), new Promise((r) => setTimeout(r, 2000))]);
}
