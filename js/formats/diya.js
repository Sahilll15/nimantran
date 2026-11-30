// Brass aarti thali: a temple bell swings, then five diyas light one by one and the names appear in their glow.
const where = (d) => (!d.venue ? d.city : !d.city || d.venue.toLowerCase().includes(d.city.toLowerCase()) ? d.venue : `${d.venue}, ${d.city}`);
// [x, y, scale, light delay s, spout side]
const DIYAS = [[96, 420, 0.9, 0.75, 1], [195, 402, 0.85, 1.0, 1], [294, 420, 0.9, 1.25, -1], [104, 468, 1.08, 1.5, 1], [286, 468, 1.08, 1.75, -1]];

const diya = ([x, y, s, dl, side], i) => `
  <div class="dy-diya" style="left:${x}px;top:${y}px;--s:${s};--dl:${dl}s;--fl:${(0.7 + (i % 3) * 0.17).toFixed(2)}s">
    <span class="dy-glow"></span>
    <svg viewBox="0 0 70 50" aria-hidden="true" style="${side < 0 ? "transform:scaleX(-1)" : ""}">
      <path d="M6 26 C 8 44, 54 46, 60 26 L 66 18 C 58 22, 50 22, 46 22 L 10 22 Z" fill="url(#dyClay)"/>
      <ellipse cx="32" cy="24" rx="26" ry="5.5" fill="#4a1c08"/><ellipse cx="32" cy="24.6" rx="22" ry="3.8" fill="url(#dyOil)"/>
      <path d="M50 22 L66 18 L60 26Z" fill="#7a3414"/>
      ${[14, 24, 34, 44].map((cx, k) => `<circle cx="${cx + 2}" cy="${33 + (k % 2) * 2}" r="1.6" fill="${k % 2 ? "#f6e7c8" : "var(--c-accent2)"}"/>`).join("")}
      <path d="M12 30 Q 33 40 54 30" fill="none" stroke="#f6e7c8" stroke-width=".8" stroke-dasharray="2 2" opacity=".7"/>
      <path d="M60 20 l3 -5" stroke="#2a1205" stroke-width="1.6" stroke-linecap="round"/>
    </svg>
    <span class="dy-flame ${side < 0 ? "l" : ""}"></span>
  </div>`;

const marigold = (x, y, r, k) => `<g transform="translate(${x} ${y})">${Array.from({ length: 14 }, (_, i) => `<ellipse cx="${(r * 0.55 * Math.cos(i * 0.449)).toFixed(1)}" cy="${(r * 0.4 * Math.sin(i * 0.449)).toFixed(1)}" rx="${(r * 0.42).toFixed(1)}" ry="${(r * 0.3).toFixed(1)}" style="fill:${i % 2 ? "var(--c-accent)" : `color-mix(in srgb, var(--c-accent) 70%, ${k ? "#fff" : "#000"})`}"/>`).join("")}<circle r="${(r * 0.35).toFixed(1)}" style="fill:color-mix(in srgb, var(--c-accent) 60%, #000)"/></g>`;

const bell = `<svg class="dy-bell" viewBox="0 0 80 190" aria-hidden="true"><defs>
  <linearGradient id="dyBr" x1="0" x2="1"><stop offset="0" style="stop-color:var(--gold-1)"/><stop offset=".3" style="stop-color:var(--gold-2)"/><stop offset=".5" style="stop-color:#fff4cf"/><stop offset=".7" style="stop-color:var(--gold-2)"/><stop offset="1" style="stop-color:var(--gold-1)"/></linearGradient></defs>
  ${Array.from({ length: 8 }, (_, i) => `<ellipse cx="40" cy="${6 + i * 10}" rx="${i % 2 ? 2 : 4}" ry="5.5" fill="none" stroke="url(#dyBr)" stroke-width="2.2"/>`).join("")}
  <path d="M32 86 Q40 78 48 86 L46 94 H34Z" fill="url(#dyBr)"/>
  <path d="M40 92 C 22 92 20 120 18 140 C 16 152 8 156 6 162 H74 C 72 156 64 152 62 140 C 60 120 58 92 40 92Z" fill="url(#dyBr)"/>
  <path d="M22 132 H58 M20 142 H60" stroke="var(--gold-1)" stroke-width="1.4" opacity=".8"/>
  <path d="M6 162 H74 L72 168 H8Z" style="fill:color-mix(in srgb, var(--gold-1) 80%, #000)"/>
  <path d="M40 160 V176" stroke="var(--gold-1)" stroke-width="2.4"/><circle cx="40" cy="180" r="6" fill="url(#dyBr)"/>
  <path d="M30 102 Q26 124 24 144" stroke="#fff" stroke-width="2" opacity=".45" fill="none"/>
</svg>`;

const thali = (d, lit) => `
  <div class="dy-stage ${lit ? "dy-lit" : ""}">
    <div class="dy-warm"></div>
    <div class="dy-bellwrap">${bell}<i class="dy-ring a"></i><i class="dy-ring b"></i></div>
    <div class="dy-text">
      <p class="dy-sv">शुभ विवाह</p>
      <h1 class="dy-names">${d.e(d.groom)}<i>weds</i>${d.e(d.bride)}</h1>
      <p class="dy-when">${d.weekday}, ${d.day} ${d.month} ${d.year}<br><b>${d.e(where(d))}</b></p>
    </div>
    ${lit ? "" : `<div class="dy-ask"><p class="dy-sv">शुभ विवाह</p><p class="dy-ask-h">Ring the bell, ${d.e(d.you)}.</p><p class="dy-ask-s">Five diyas are waiting to share some news.</p></div>`}
    <div class="dy-cloth"></div>
    <div class="dy-plate-wrap"><div class="dy-lip"></div><div class="dy-plate"><div class="dy-art">${d.art.center()}</div></div></div>
    <svg class="dy-items" viewBox="0 0 390 560" aria-hidden="true"><defs>
      <linearGradient id="dyClay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c2622e"/><stop offset="1" stop-color="#6a2810"/></linearGradient>
      <radialGradient id="dyOil"><stop offset="0" style="stop-color:var(--gold-2)"/><stop offset="1" stop-color="#5a2a08"/></radialGradient>
      <radialGradient id="dyKum" cx=".4" cy=".3"><stop offset="0" style="stop-color:color-mix(in srgb, var(--c-accent2) 70%, #fff)"/><stop offset="1" style="stop-color:color-mix(in srgb, var(--c-accent2) 70%, #000)"/></radialGradient>
      <radialGradient id="dyHal" cx=".4" cy=".3"><stop offset="0" stop-color="#ffe58a"/><stop offset="1" stop-color="#c98a00"/></radialGradient></defs>
      ${marigold(170, 424, 15, 0)}${marigold(198, 430, 18, 1)}${marigold(224, 422, 14, 0)}${marigold(186, 412, 12, 1)}${marigold(212, 410, 11, 0)}
      ${[[150, 440, 20], [242, 436, -30], [176, 446, 60], [226, 448, 120], [140, 470, 80], [252, 470, 10]].map(([x, y, r]) => `<path d="M0 0 C 5 -6 12 -4 12 1 C 8 6 3 5 0 0Z" transform="translate(${x} ${y}) rotate(${r})" style="fill:var(--c-accent2)" opacity=".9"/>`).join("")}
      <g><ellipse cx="166" cy="482" rx="22" ry="8" style="fill:color-mix(in srgb, var(--gold-1) 80%, #000)"/><path d="M144 482 Q166 500 188 482Z" fill="url(#dyBr)"/><path d="M148 481 Q166 466 184 481Z" fill="url(#dyKum)"/></g>
      <g><ellipse cx="224" cy="482" rx="22" ry="8" style="fill:color-mix(in srgb, var(--gold-1) 80%, #000)"/><path d="M202 482 Q224 500 246 482Z" fill="url(#dyBr)"/><path d="M206 481 Q224 467 242 481Z" fill="url(#dyHal)"/></g>
      ${Array.from({ length: 16 }, (_, i) => `<ellipse cx="${150 + ((i * 37) % 100)}" cy="${458 + ((i * 13) % 16)}" rx="1.6" ry=".8" fill="#fff8e6" transform="rotate(${(i * 47) % 180} ${150 + ((i * 37) % 100)} ${458 + ((i * 13) % 16)})"/>`).join("")}
    </svg>
    ${DIYAS.map(diya).join("")}
  </div>`;

export default {
  id: "diya",
  fonts: ["Eczar:wght@500;700"],
  openLabel: "Ring the bell",
  openMs: 2700,
  cover: (d) => thali(d, false),
  hero: (d) => thali(d, true),
  css: `
  .fmt-diya.cover, .fmt-diya.hero2 { background: color-mix(in srgb, var(--c-page) 80%, #000); color: var(--c-ink); }
  .fmt-diya.hero2 { padding: 0; min-height: 680px; }
  .dy-stage { position: absolute; left: 50%; top: max(0px, calc(50% - 332px)); height: 664px; width: 390px; margin-left: -195px; z-index: 0; }
  .fmt-diya .dy-stage::before { content: ""; position: absolute; inset: 0 -40px; background: var(--art-tile), radial-gradient(ellipse 80% 60% at 50% 30%, color-mix(in srgb, var(--c-surface) 70%, transparent), transparent 70%); opacity: 0.6; }
  .dy-warm { position: absolute; left: -60px; right: -60px; top: 0; bottom: 0; opacity: 0; transition: opacity 1.2s 1.2s;
    background: radial-gradient(ellipse 60% 34% at 50% 68%, color-mix(in srgb, #ffb347 34%, transparent), transparent 70%), radial-gradient(ellipse 70% 30% at 50% 30%, color-mix(in srgb, var(--c-accent) 18%, transparent), transparent 70%); }
  .dy-bellwrap { position: absolute; right: 26px; top: -6px; width: 52px; transform-origin: 50% 0; }
  .dy-bell { width: 52px; display: block; filter: drop-shadow(0 6px 8px rgba(0,0,0,.5)); }
  .dy-ring { position: absolute; top: 110px; width: 26px; height: 44px; border: 2px solid var(--gold-2); border-color: transparent var(--gold-2) transparent transparent; border-radius: 50%; opacity: 0; }
  .dy-ring.a { right: -18px; } .dy-ring.b { left: -18px; transform: scaleX(-1); }
  .open .dy-bellwrap { animation: dy-swing 1.7s cubic-bezier(.3,0,.4,1) forwards; }
  @keyframes dy-swing { 12% { transform: rotate(16deg); } 30% { transform: rotate(-12deg); } 48% { transform: rotate(8deg); } 64% { transform: rotate(-5deg); } 80% { transform: rotate(2deg); } 100% { transform: none; } }
  .open .dy-ring { animation: dy-ring 0.7s ease-out 0.15s 2; }
  @keyframes dy-ring { from { opacity: 1; translate: 0 0; scale: 0.6; } to { opacity: 0; translate: 10px 0; scale: 1.5; } }
  .dy-text, .dy-ask { position: absolute; left: 0; right: 0; top: 112px; padding: 0 24px; text-align: center; }
  .dy-text { opacity: 0; transform: translateY(8px); transition: opacity 1s 1.9s, transform 1.2s cubic-bezier(.2,.7,.2,1) 1.9s; }
  .open .dy-text, .dy-lit .dy-text { opacity: 1; transform: none; }
  .dy-ask { top: 150px; transition: opacity 0.4s; } .open .dy-ask { opacity: 0; }
  .dy-sv { margin: 0 0 6px; font: 500 18px "Eczar", serif; color: var(--c-accent); }
  .dy-ask-h { margin: 0; font: 700 32px/1.15 "Eczar", serif; }
  .dy-ask-s { margin: 10px auto 0; max-width: 260px; font: 500 16px/1.4 "Eczar", serif; opacity: 0.75; }
  .dy-names { margin: 0; font: 700 46px/1 "Eczar", serif; background: var(--foil); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 0 16px color-mix(in srgb, #ffb347 45%, transparent)); }
  .dy-names i { display: block; margin: 4px 0; font: 500 20px "Eczar", serif; font-style: italic; color: var(--c-ink); -webkit-text-fill-color: var(--c-ink); }
  .dy-when { margin: 12px 0 0; font: 500 16px/1.45 "Eczar", serif; }
  .dy-when b { font-weight: 500; color: var(--c-accent); }
  .dy-cloth { position: absolute; left: -30px; right: -30px; top: 386px; height: 210px; border-radius: 50%; background: radial-gradient(closest-side, color-mix(in srgb, var(--c-accent2) 30%, var(--c-surface)), color-mix(in srgb, var(--c-surface) 60%, transparent) 70%, transparent); }
  .dy-plate-wrap { position: absolute; left: 50%; top: 448px; width: 0; height: 0; perspective: 800px; }
  .dy-plate, .dy-lip { position: absolute; left: -158px; top: -158px; width: 316px; height: 316px; border-radius: 50%; transform: rotateX(67deg); }
  .dy-lip { top: -150px; background: color-mix(in srgb, var(--gold-1) 60%, #000); box-shadow: 0 0 40px rgba(0,0,0,.6); }
  .dy-plate { overflow: hidden;
    background: radial-gradient(circle, transparent 60%, rgba(0,0,0,.25) 61%, transparent 63%), conic-gradient(from 20deg, var(--gold-1), var(--gold-2), var(--gold-1) 25%, var(--gold-2) 40%, var(--gold-1) 55%, #fff3c9 62%, var(--gold-1) 70%, var(--gold-2) 85%, var(--gold-1));
    box-shadow: inset 0 0 0 9px var(--gold-2), inset 0 0 0 11px color-mix(in srgb, var(--gold-1) 60%, #000), inset 0 0 30px rgba(0,0,0,.35); }
  .dy-plate::before { content: ""; position: absolute; inset: -3px; border-radius: 50%; background: radial-gradient(circle at 50% 0, transparent 5px, color-mix(in srgb, var(--gold-1) 70%, #000) 6px, transparent 7px) 0 0 / 22px 22px; -webkit-mask: radial-gradient(circle, transparent 96%, #000 97%); mask: radial-gradient(circle, transparent 96%, #000 97%); }
  .dy-art { position: absolute; inset: 15%; mix-blend-mode: multiply; opacity: 0.55; filter: grayscale(1) contrast(1.4); }
  .dy-items { position: absolute; left: 0; top: 16px; width: 390px; height: 560px; overflow: visible; }
  .dy-diya { position: absolute; width: calc(70px * var(--s)); height: calc(50px * var(--s)); margin: calc(-25px * var(--s)) 0 0 calc(-35px * var(--s)); }
  .dy-diya svg { position: relative; width: 100%; height: 100%; display: block; filter: drop-shadow(0 4px 3px rgba(0,0,0,.45)); }
  .dy-flame { position: absolute; left: 90%; top: 30%; width: calc(14px * var(--s)); height: calc(26px * var(--s)); margin: calc(-25px * var(--s)) 0 0 calc(-7px * var(--s)); border-radius: 50% 50% 50% 50% / 64% 64% 36% 36%;
    background: radial-gradient(ellipse 40% 34% at 50% 78%, #fff, transparent 80%), radial-gradient(ellipse at 50% 80%, #fff3b0 20%, #ffb02e 55%, color-mix(in srgb, var(--c-accent) 70%, #ff5a00) 85%, transparent 100%);
    transform-origin: 50% 90%; transform: scale(0); opacity: 0; transition: transform 0.35s cubic-bezier(.3,1.7,.5,1) var(--dl), opacity 0.2s var(--dl); filter: drop-shadow(0 0 6px #ffb347); }
  .dy-flame.l { left: 10%; }
  .dy-glow { position: absolute; left: 50%; top: -60%; width: 170px; height: 170px; margin-left: -85px; border-radius: 50%; background: radial-gradient(closest-side, color-mix(in srgb, #ffc566 55%, transparent), transparent); opacity: 0; transition: opacity 0.6s var(--dl); mix-blend-mode: screen; pointer-events: none; }
  .open .dy-flame, .dy-lit .dy-flame { transform: none; opacity: 1; animation: dy-flick var(--fl) ease-in-out calc(var(--dl) + 0.35s) infinite alternate; }
  @keyframes dy-flick { 0% { transform: scale(1) skewX(0); } 40% { transform: scale(0.94, 1.08) skewX(-5deg); } 100% { transform: scale(1.05, 0.93) skewX(4deg); } }
  .open .dy-glow, .dy-lit .dy-glow, .open .dy-warm, .dy-lit .dy-warm { opacity: 1; }
  .dy-lit .dy-flame, .dy-lit .dy-glow, .dy-lit .dy-text, .dy-lit .dy-warm { transition: none; }
  `,
};
