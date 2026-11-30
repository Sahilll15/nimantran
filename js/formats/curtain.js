// Grand stage: valance with fringe, velvet drapes that gather to tiebacks, footlights and a spotlight.
const V = "color-mix(in srgb, var(--c-accent) 45%, #12000a)";
const grad = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" style="stop-color:${c}"/>`).join("")}</linearGradient>`;

const valance = () => {
  const swag = (x0, x1) => {
    return `<path d="M${x0} 26 C ${x0 + 14} 92, ${x1 - 14} 92, ${x1} 26 Z" fill="url(#ctSw)"/>
      ${[0.3, 0.52, 0.72].map((k) => `<path d="M${x0 + 6} 30 C ${x0 + 18} ${30 + 56 * k}, ${x1 - 18} ${30 + 56 * k}, ${x1 - 6} 30" fill="none" stroke="rgba(0,0,0,.32)" stroke-width="3"/><path d="M${x0 + 8} 31 C ${x0 + 20} ${33 + 56 * k}, ${x1 - 20} ${33 + 56 * k}, ${x1 - 8} 31" fill="none" stroke="rgba(255,255,255,.13)" stroke-width="2"/>`).join("")}
      <path d="M${x0 + 2} 30 C ${x0 + 15} 94, ${x1 - 15} 94, ${x1 - 2} 30" fill="none" stroke="url(#ctGd)" stroke-width="12" stroke-dasharray="1.3 1.7"/>
      <path d="M${x0 + 2} 27 C ${x0 + 15} 87, ${x1 - 15} 87, ${x1 - 2} 27" fill="none" stroke="url(#ctGd)" stroke-width="2.6"/>`;
  };
  const jabot = (x) => `<path d="M${x - 13} 22 L${x + 13} 22 L${x + 9} 102 Q${x} 112 ${x - 9} 102Z" fill="url(#ctJb)"/><path d="M${x} 24 V104" stroke="rgba(0,0,0,.35)" stroke-width="2"/>
    <path d="M${x - 9} 104 Q${x} 114 ${x + 9} 104" fill="none" stroke="url(#ctGd)" stroke-width="10" stroke-dasharray="1.3 1.7"/>`;
  return `<svg class="ct-val" viewBox="0 0 400 124" preserveAspectRatio="none" aria-hidden="true"><defs>
    ${grad("ctSw", [[0, `color-mix(in srgb, ${V} 70%, #000)`], [0.5, `color-mix(in srgb, var(--c-accent) 72%, #2a0010)`], [1, `color-mix(in srgb, ${V} 80%, #000)`]])}
    ${grad("ctJb", [[0, `color-mix(in srgb, ${V} 60%, #000)`], [1, `color-mix(in srgb, var(--c-accent) 66%, #1a0008)`]])}
    ${grad("ctGd", [[0, "var(--gold-2)"], [0.6, "var(--gold-1)"], [1, "var(--gold-2)"]])}</defs>
    <rect x="0" y="0" width="400" height="30" fill="url(#ctJb)"/>
    ${swag(-6, 136)}${swag(130, 270)}${swag(264, 406)}${jabot(133)}${jabot(267)}
    <rect x="0" y="22" width="400" height="5" fill="url(#ctGd)"/><rect x="0" y="0" width="400" height="3" fill="url(#ctGd)"/>
  </svg>`;
};

const tassel = `<svg viewBox="0 0 60 120" aria-hidden="true"><defs>${grad("ctTs", [[0, "var(--gold-2)"], [1, "var(--gold-1)"]])}</defs>
  <path d="M-40 10 Q 12 22 30 36" fill="none" stroke="url(#ctTs)" stroke-width="5" stroke-linecap="round"/>
  <path d="M-40 18 Q 14 30 30 40" fill="none" stroke="var(--gold-1)" stroke-width="2" opacity=".7"/>
  <circle cx="30" cy="42" r="9" fill="url(#ctTs)"/><rect x="23" y="49" width="14" height="7" rx="3" fill="var(--gold-1)"/>
  <path d="M22 56 L38 56 L46 104 Q30 112 14 104Z" fill="url(#ctTs)"/>
  ${Array.from({ length: 9 }, (_, i) => `<path d="M${18 + i * 3} 58 L${14 + i * 4} 104" stroke="rgba(0,0,0,.28)" stroke-width="1"/>`).join("")}
</svg>`;

const where = (d) => (!d.venue ? d.city : !d.city || d.venue.toLowerCase().includes(d.city.toLowerCase()) ? d.venue : `${d.venue}, ${d.city}`);
const stage = (d, cover) => `
  <div class="ct-stage ${cover ? "" : "ct-lit"}">
    <div class="ct-wall">${d.art.center("ct-wall-art")}</div>
    <div class="ct-spot"></div>
    <div class="ct-floor"></div>
    <div class="ct-show">
      <p class="ct-pre">The ${d.e(d.surnames[0])} and ${d.e(d.surnames[1])} families present</p>
      <h1 class="ct-names"><span>${d.e(d.groom)}</span><i>and</i><span>${d.e(d.bride)}</span></h1>
      <p class="ct-run">A love story in several functions</p>
      <p class="ct-date"><small>One night only</small>${d.weekday}, ${d.day} ${d.month} ${d.year}<br><em>${d.e(where(d))}</em></p>
    </div>
    <div class="ct-lights">${"<i></i>".repeat(9)}</div>
    <div class="ct-drape ct-l"><div class="ct-fab"></div></div>
    <div class="ct-drape ct-r"><div class="ct-fab"></div></div>
    <span class="ct-tie ct-tl">${tassel}</span><span class="ct-tie ct-tr">${tassel}</span>
    ${cover ? `<div class="ct-bill"><span class="ct-cord"></span><span class="ct-cord r"></span><div><small>Tonight</small><b>House full</b><em>Front row kept for ${d.e(d.you)}</em></div></div>` : ""}
    ${valance()}
  </div>`;

// Inner edge of each drape: closed is a straight seam, open is a swag pinched at the tieback.
const ys = [0, 14, 28, 42, 56, 62, 74, 87, 100];
const closedX = [100, 100, 100, 100, 100, 100, 100, 100, 100];
const openX = [42, 34, 25, 16, 11, 12, 19, 27, 34];
const poly = (xs, flip) => {
  const pts = ys.map((y, i) => `${flip ? 100 - xs[i] : xs[i]}% ${y}%`);
  return flip ? `polygon(100% 0%, ${pts.join(", ")}, 100% 100%)` : `polygon(0% 0%, ${pts.join(", ")}, 0% 100%)`;
};

export default {
  id: "curtain",
  fonts: ["Cinzel Decorative:wght@700", "Cinzel:wght@400;600", "Cormorant Garamond:ital,wght@1,500"],
  openLabel: "Raise the curtain",
  openMs: 2500,
  cover: (d) => stage(d, true),
  hero: (d) => stage(d, false),
  css: `
  .fmt-curtain.cover, .fmt-curtain.hero2 { background: #050204; color: var(--c-ink); }
  .fmt-curtain.hero2 { padding: 0; min-height: 92svh; }
  .ct-stage { position: absolute; inset: 0; z-index: 0; overflow: hidden; }
  .ct-wall { position: absolute; inset: 0; background: radial-gradient(ellipse 70% 55% at 50% 52%, color-mix(in srgb, var(--c-surface) 70%, #000), #070306 78%); }
  .ct-wall-art { position: absolute; left: 50%; top: 42%; width: 128%; transform: translate(-50%, -50%); opacity: 0.08; }
  .ct-floor { position: absolute; left: -10%; right: -10%; bottom: 0; height: 25%; transform: perspective(300px) rotateX(38deg); transform-origin: 50% 100%;
    background: linear-gradient(color-mix(in srgb, var(--c-surface) 40%, #1a0e06), #0b0603), repeating-linear-gradient(90deg, rgba(0,0,0,.4) 0 2px, transparent 2px 34px); background-blend-mode: multiply; }
  .ct-floor::before { content: ""; position: absolute; inset: 0; background: radial-gradient(ellipse 40% 60% at 50% 30%, color-mix(in srgb, var(--gold-2) 40%, transparent), transparent 70%); opacity: 0; transition: opacity 0.8s 1s; }
  .ct-spot { position: absolute; left: 50%; top: 40px; width: 560px; height: 92%; transform: translateX(-50%); opacity: 0; pointer-events: none; mix-blend-mode: screen; transition: opacity 0.35s 1.05s;
    background: radial-gradient(ellipse 36% 9% at 50% 90%, color-mix(in srgb, var(--gold-2) 45%, #fff), transparent 75%), conic-gradient(from 163deg at 50% 0, transparent, color-mix(in srgb, var(--gold-2) 30%, transparent) 9deg, color-mix(in srgb, #fff 26%, transparent) 17deg, color-mix(in srgb, var(--gold-2) 30%, transparent) 25deg, transparent 34deg); filter: blur(5px); }
  .ct-show { position: absolute; left: 0; right: 0; top: 128px; display: flex; flex-direction: column; align-items: center; text-align: center; padding: 0 22px; opacity: 0; transform: translateY(10px) scale(0.97); transition: opacity 0.7s 1.25s, transform 1s cubic-bezier(.2,.7,.2,1) 1.25s; }
  .ct-pre { margin: 0 0 14px; font: 600 11px "Cinzel", serif; letter-spacing: 0.16em; text-transform: uppercase; opacity: 0.85; max-width: 300px; }
  .ct-names { margin: 0; font: 700 clamp(40px, 12.6vw, 54px)/1 "Cinzel Decorative", serif; }
  .ct-names span { display: block; background: var(--foil); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 3px 0 rgba(0,0,0,.55)) drop-shadow(0 0 18px color-mix(in srgb, var(--gold-2) 35%, transparent)); }
  .ct-names i { display: block; margin: 6px 0 8px; font: italic 500 24px "Cormorant Garamond", serif; color: var(--c-accent); }
  .ct-run { margin: 16px 0 0; font: italic 500 18px "Cormorant Garamond", serif; opacity: 0.9; }
  .ct-date { margin: 12px 0 0; font: 600 15px/1.45 "Cinzel", serif; letter-spacing: 0.04em; }
  .ct-date small { display: block; font-size: 10px; letter-spacing: 0.24em; text-transform: uppercase; color: var(--c-accent); }
  .ct-date em { font: italic 500 17px "Cormorant Garamond", serif; letter-spacing: 0; opacity: 0.85; }
  .ct-lights { position: absolute; left: 6%; right: 6%; bottom: calc(25% - 8px); display: flex; justify-content: space-between; z-index: 3; }
  .ct-lights i { width: 20px; height: 9px; border-radius: 20px 20px 3px 3px; background: linear-gradient(var(--gold-2), var(--gold-1) 60%, #3a2a10); box-shadow: 0 -2px 6px color-mix(in srgb, var(--gold-2) 50%, transparent); transition: box-shadow 0.6s 0.9s; }
  .ct-drape { position: absolute; top: 0; bottom: 0; width: 53%; z-index: 4; transition: clip-path 1.5s cubic-bezier(.55,0,.25,1) 0.2s; filter: drop-shadow(0 0 14px rgba(0,0,0,.7)); }
  .ct-l { left: 0; clip-path: ${poly(closedX, false)}; } .ct-r { right: 0; clip-path: ${poly(closedX, true)}; }
  .ct-fab { position: absolute; inset: 0; transition: transform 1.5s cubic-bezier(.55,0,.25,1) 0.2s;
    background:
      linear-gradient(180deg, rgba(0,0,0,.6), transparent 26%, transparent 66%, color-mix(in srgb, var(--gold-2) 14%, transparent) 88%, rgba(0,0,0,.35)),
      linear-gradient(var(--gold-1), var(--gold-2) 40%, var(--gold-1)) bottom / 100% 9px no-repeat,
      repeating-linear-gradient(90deg, rgba(0,0,0,.42) 0, rgba(0,0,0,.05) 8px, rgba(255,255,255,.2) 15px, rgba(255,255,255,.03) 21px, rgba(0,0,0,.25) 29px, rgba(0,0,0,.5) 33px),
      repeating-linear-gradient(90deg, transparent 0, rgba(255,255,255,.08) 23px, transparent 41px, rgba(0,0,0,.22) 58px, transparent 71px),
      ${V}; }
  .ct-l .ct-fab { transform-origin: 0 50%; } .ct-r .ct-fab { transform-origin: 100% 50%; }
  .ct-fab::after { content: ""; position: absolute; top: 0; bottom: 0; width: 18px; }
  .ct-l .ct-fab::after { right: 0; background: linear-gradient(90deg, transparent, rgba(255,255,255,.14) 60%, rgba(0,0,0,.3)); }
  .ct-r .ct-fab::after { left: 0; background: linear-gradient(90deg, rgba(0,0,0,.75), rgba(0,0,0,.2) 50%, transparent); }
  .ct-tie { position: absolute; top: 49%; width: 58px; z-index: 5; opacity: 0; transition: opacity 0.4s 1.35s, transform 0.6s cubic-bezier(.3,1.6,.5,1) 1.35s; transform: translateY(-8px); }
  .ct-tie svg { width: 100%; display: block; overflow: visible; }
  .ct-tl { left: 5%; } .ct-tr { right: 5%; } .ct-tr svg { transform: scaleX(-1); }
  .ct-val { position: absolute; left: 0; top: 0; width: 100%; height: 124px; z-index: 6; filter: drop-shadow(0 8px 10px rgba(0,0,0,.6)); }
  .ct-bill { position: absolute; left: 50%; top: 150px; z-index: 5; transform: translateX(-50%); transition: transform 1.1s cubic-bezier(.6,0,.4,1) 0.05s; }
  .ct-cord { position: absolute; left: 34px; bottom: 100%; width: 2px; height: 70px; background: linear-gradient(var(--gold-1), var(--gold-2)); }
  .ct-cord.r { left: auto; right: 34px; }
  .ct-bill > div { width: 214px; padding: 16px 14px 14px; text-align: center; color: var(--c-ink); border-radius: 6px;
    background: radial-gradient(circle at 50% 0, color-mix(in srgb, var(--c-surface) 80%, #fff 6%), color-mix(in srgb, var(--c-surface) 70%, #000));
    box-shadow: inset 0 0 0 2px var(--gold-1), inset 0 0 0 6px color-mix(in srgb, var(--c-surface) 70%, #000), inset 0 0 0 7px var(--gold-2), 0 18px 30px rgba(0,0,0,.6); }
  .ct-bill small { display: block; font: 600 11px "Cinzel", serif; letter-spacing: 0.3em; text-transform: uppercase; color: var(--c-accent); }
  .ct-bill b { display: block; margin: 4px 0; font: 700 28px "Cinzel Decorative", serif; background: var(--foil); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .ct-bill em { font: italic 500 16px "Cormorant Garamond", serif; }
  .open .ct-l, .ct-lit .ct-l { clip-path: ${poly(openX, false)}; }
  .open .ct-r, .ct-lit .ct-r { clip-path: ${poly(openX, true)}; }
  .open .ct-fab, .ct-lit .ct-fab { transform: scaleX(0.5); }
  .open .ct-bill { transform: translate(-50%, -330px); }
  .open .ct-spot, .ct-lit .ct-spot, .open .ct-floor::before, .ct-lit .ct-floor::before { opacity: 1; }
  .open .ct-show, .ct-lit .ct-show { opacity: 1; transform: none; }
  .open .ct-tie, .ct-lit .ct-tie { opacity: 1; transform: none; }
  .open .ct-lights i, .ct-lit .ct-lights i { box-shadow: 0 -4px 10px var(--gold-2), 0 -14px 40px color-mix(in srgb, var(--gold-2) 70%, transparent); }
  .ct-lit .ct-drape, .ct-lit .ct-fab, .ct-lit .ct-show, .ct-lit .ct-tie, .ct-lit .ct-spot { transition: none; }
  .fmt-curtain.hero2 .ct-show { top: 136px; }
  `,
};
