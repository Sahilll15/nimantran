const rnd = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const deckle = (seed) => {
  const r = rnd(seed), p = [], j = 0.42;
  for (let x = 0; x <= 100; x += 2) p.push(`${x}% ${(r() * j).toFixed(2)}%`);
  for (let y = 0; y <= 100; y += 1) p.push(`${(100 - r() * j * 1.4).toFixed(2)}% ${y}%`);
  for (let x = 100; x >= 0; x -= 2) p.push(`${x}% ${(100 - r() * j).toFixed(2)}%`);
  for (let y = 100; y >= 0; y -= 1.5) p.push(`${(r() * j * 1.4).toFixed(2)}% ${y}%`);
  return `clip-path: polygon(${p.join(",")})`;
};
const crest = (d, k) => `<svg class="st-crest" viewBox="0 0 200 200" aria-hidden="true">
  <defs>
    <filter id="str${k}" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.5" result="d"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.7 1.95" result="holes"/><feComposite in="d" in2="holes" operator="in"/></filter>
    <path id="stp${k}" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0"/>
  </defs>
  <g filter="url(#str${k})" class="st-ink">
    <circle cx="100" cy="100" r="94" fill="none" stroke-width="5"/><circle cx="100" cy="100" r="86" fill="none" stroke-width="1.6"/>
    <circle cx="100" cy="100" r="60" fill="none" stroke-width="2.4"/>
    ${Array.from({ length: 24 }, (_, i) => `<circle cx="${(100 + 64.5 * Math.cos((i / 24) * Math.PI * 2)).toFixed(1)}" cy="${(100 + 64.5 * Math.sin((i / 24) * Math.PI * 2)).toFixed(1)}" r="1.8" stroke="none"/>`).join("")}
    <text class="st-ring"><textPath href="#stp${k}" startOffset="0">${d.e(d.groom)} weds ${d.e(d.bride)} * ${d.day} ${d.e(d.monthShort)} ${d.year} *</textPath></text>
    <text x="100" y="114" class="st-mono">${d.e(d.gi)}<tspan class="st-amp" dx="2" dy="-4">&amp;</tspan><tspan dx="2" dy="4">${d.e(d.bi)}</tspan></text>
    <path d="M70 128 q 30 14 60 0 M84 72 q 16 -12 32 0" fill="none" stroke-width="2"/>
  </g>
</svg>`;
const seal = `<svg class="st-brass" viewBox="0 0 200 200" aria-hidden="true">
  <defs><radialGradient id="stg1" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#fff3c4"/><stop offset=".35" stop-color="#d9a441"/><stop offset=".75" stop-color="#8a5a17"/><stop offset="1" stop-color="#4d300a"/></radialGradient>
  <radialGradient id="stg2" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fff6d6"/><stop offset=".4" stop-color="#e2b357"/><stop offset="1" stop-color="#6e4610"/></radialGradient></defs>
  <circle cx="100" cy="100" r="96" fill="url(#stg1)"/><circle cx="100" cy="100" r="80" fill="none" stroke="#5a3a0c" stroke-width="2" opacity=".6"/>
  <circle cx="100" cy="100" r="74" fill="none" stroke="#ffe9a8" stroke-width="1.2" opacity=".6"/>
  ${Array.from({ length: 32 }, (_, i) => `<circle cx="${(100 + 88 * Math.cos((i / 32) * Math.PI * 2)).toFixed(1)}" cy="${(100 + 88 * Math.sin((i / 32) * Math.PI * 2)).toFixed(1)}" r="2" fill="#5a3a0c" opacity=".45"/>`).join("")}
  <circle cx="100" cy="100" r="46" fill="url(#stg2)" stroke="#5a3a0c" stroke-opacity=".5" stroke-width="2"/>
  <circle cx="100" cy="100" r="22" fill="url(#stg1)"/><ellipse cx="90" cy="88" rx="12" ry="7" fill="#fff" opacity=".55" transform="rotate(-30 90 88)"/>
</svg>`;
const decree = (d, k, sealed) => `
  <div class="st-doc">
    <div class="st-paper" style="${deckle(97)}">
      <div class="st-panel">
        <p class="st-inv" lang="hi">॥ शुभ विवाह ॥</p>
        <div class="st-spot">${crest(d, k)}</div>
        <h1 class="st-title">Farmaan</h1>
        <p class="st-by">By order of the ${d.e(d.surnames[0])} and ${d.e(d.surnames[1])} households</p>
        <p class="st-body">Be it known to all, and to ${d.e(d.guest || "you")} in particular, that <b>${d.e(d.groom)}</b> and <b>${d.e(d.bride)}</b> shall be wed on ${d.weekday}, the ${d.day} of ${d.month}, ${d.year}, at ${d.e(d.venue || d.city)}.</p>
        <p class="st-rule">Attendance is compulsory. Dancing is strongly advised. Excuses shall not be entertained.</p>
        <p class="st-sign">Decreed at ${d.e(d.city)}, ${d.e(d.time)}</p>
      </div>
    </div>
    ${sealed ? "" : `<span class="st-shadow"></span><div class="st-seal">${seal}</div><i class="st-dust"></i>`}
  </div>`;

export default {
  id: "stamp",
  fonts: ["Cinzel Decorative:wght@700;900", "IM Fell English:ital@0;1", "Tiro Devanagari Hindi"],
  openLabel: "Seal the decree",
  openMs: 2300,
  cover: (d) => decree(d, "c", false),
  hero: (d) => `${decree(d, "h", true)}`,
  css: `
  .fmt-stamp.cover, .fmt-stamp.hero2 { color: var(--c-ink); background: var(--art-tile), radial-gradient(ellipse at 50% 35%, color-mix(in srgb, var(--c-surface) 60%, #fff), color-mix(in srgb, var(--c-surface) 75%, var(--c-ink)) 130%); }
  .st-doc { position: relative; width: 344px; margin-top: -96px; }
  .fmt-stamp.hero2 .st-doc { margin-top: 0; }
  .st-paper { position: relative; padding: 13px; filter: drop-shadow(0 16px 20px color-mix(in srgb, var(--c-ink) 30%, transparent));
    background: radial-gradient(circle 2px, color-mix(in srgb, var(--gold-2) 80%, #fff) 60%, transparent) 0 0 / 23px 19px, radial-gradient(circle 1.4px, var(--gold-1) 60%, transparent) 9px 7px / 31px 27px, var(--art-tile), var(--art-tile), linear-gradient(160deg, color-mix(in srgb, var(--c-accent) 60%, var(--c-ink)), color-mix(in srgb, var(--c-accent) 35%, var(--c-ink))); }
  .st-panel { position: relative; padding: 16px 20px 18px; text-align: center; color: #3a2614;
    background: repeating-linear-gradient(83deg, rgba(120,80,30,0.04) 0 1px, transparent 1px 9px), repeating-linear-gradient(-12deg, rgba(120,80,30,0.035) 0 1px, transparent 1px 13px), radial-gradient(ellipse at 50% 40%, #fbf2dc, #f0e0bc 70%, #e4cfa2);
    box-shadow: 0 0 0 2px var(--gold-1), 0 0 0 4px color-mix(in srgb, var(--c-accent) 50%, var(--c-ink)), 0 0 0 5px var(--gold-2), inset 0 0 26px rgba(120,80,30,0.3); }
  .st-panel > * { margin: 0; position: relative; }
  .st-inv { font: 400 15px "Tiro Devanagari Hindi", serif; color: color-mix(in srgb, var(--c-accent2) 70%, #3a2614); }
  .st-spot { width: 112px; height: 112px; margin: 6px auto 6px !important; border-radius: 50%; }
  .cover .st-spot { box-shadow: inset 0 0 0 1.5px rgba(90,60,20,0.25); }
  .st-crest { width: 100%; height: 100%; overflow: visible; }
  .st-ink { fill: color-mix(in srgb, var(--c-accent2) 85%, #000); stroke: color-mix(in srgb, var(--c-accent2) 85%, #000); }
  .st-ring { font: 700 13.5px "Cinzel Decorative", serif; letter-spacing: 1.2px; stroke: none; }
  .st-mono { font: 900 44px "Cinzel Decorative", serif; text-anchor: middle; stroke: none; } .st-amp { font-size: 20px; }
  .cover .st-crest { opacity: 0; transform: scale(0.92); filter: blur(3px); }
  .open .st-crest { animation: st-ink 0.7s cubic-bezier(.2,.8,.3,1) 0.62s forwards; }
  @keyframes st-ink { 0% { opacity: 0; transform: scale(0.85); filter: blur(4px); } 30% { opacity: 1; transform: scale(1.06); filter: blur(1.5px); } 100% { opacity: 1; transform: scale(1); filter: blur(0); } }
  .st-title { font: 900 38px/1.05 "Cinzel Decorative", serif; color: color-mix(in srgb, var(--c-accent) 55%, #2a1a0c); letter-spacing: 0.02em; }
  .st-by { margin-top: 2px !important; font: italic 400 14px "IM Fell English", serif; color: #5a4128; }
  .st-by::after { content: "~ * ~"; display: block; font: 400 14px "IM Fell English", serif; letter-spacing: 0.4em; color: var(--c-detail); margin: 4px 0 2px; }
  .st-body { font: 400 16.5px/1.42 "IM Fell English", serif; text-wrap: pretty; }
  .st-body b { font: 700 20px "Cinzel Decorative", serif; color: color-mix(in srgb, var(--c-accent2) 75%, #2a1a0c); }
  .st-rule { margin-top: 10px !important; font: italic 400 14.5px/1.35 "IM Fell English", serif; color: #5a4128; }
  .cover .st-body { font-size: 15.5px; } .cover .st-body b { font-size: 18px; }
  .st-sign { margin-top: 10px !important; font: 700 11px "Cinzel Decorative", serif; letter-spacing: 0.12em; color: var(--c-detail); }
  .st-seal, .st-shadow { position: absolute; left: 50%; top: 59px; width: 124px; height: 124px; margin-left: -62px; }
  .st-seal { transform: translate(62px, -26px) scale(1.18) rotate(-14deg); animation: st-hover 3s ease-in-out infinite; z-index: 3; }
  .st-brass { width: 100%; height: 100%; display: block; filter: drop-shadow(0 2px 1px rgba(0,0,0,0.4)); }
  @keyframes st-hover { 0%, 100% { transform: translate(62px, -26px) scale(1.18) rotate(-14deg); } 50% { transform: translate(62px, -34px) scale(1.21) rotate(-10deg); } }
  .st-shadow { border-radius: 50%; background: rgba(40,20,5,0.45); filter: blur(14px); transform: translate(24px, 10px) scale(0.9); opacity: 0.6; z-index: 2; }
  .open .st-seal { animation: st-slam 1.7s cubic-bezier(.4,0,.3,1) forwards; }
  @keyframes st-slam { 0% { transform: translate(62px, -26px) scale(1.18) rotate(-14deg); } 28% { transform: translate(6px, -16px) scale(1.55) rotate(-4deg); } 36% { transform: translate(0, 0) scale(0.98) rotate(0); animation-timing-function: ease-out; } 42% { transform: translate(0, 0) scale(1.02) rotate(0); } 62% { transform: translate(0, 0) scale(1) rotate(0); opacity: 1; } 100% { transform: translate(120px, -160px) scale(1.5) rotate(25deg); opacity: 0; } }
  .open .st-shadow { animation: st-sh 1.7s cubic-bezier(.4,0,.3,1) forwards; }
  @keyframes st-sh { 28% { transform: translate(18px, 22px) scale(1.15); opacity: 0.35; } 36% { transform: translate(2px, 3px) scale(0.98); opacity: 0.8; filter: blur(3px); } 62% { transform: translate(2px, 3px) scale(0.98); opacity: 0.8; filter: blur(3px); } 100% { transform: translate(90px, -40px) scale(1.4); opacity: 0; } }
  .fmt-stamp.open .cover-inner { animation: st-thud 0.38s ease-out 0.6s; }
  @keyframes st-thud { 15% { transform: translate(-5px, 4px); } 35% { transform: translate(4px, -3px); } 60% { transform: translate(-2px, 1px); } }
  .st-dust { position: absolute; left: 50%; top: 121px; width: 4px; height: 4px; margin: -2px; border-radius: 50%; z-index: 1; opacity: 0;
    box-shadow: 70px -10px 0 1px var(--c-accent2), -72px 6px 0 0 var(--c-accent2), 64px 30px 0 -1px var(--c-accent2), -60px -34px 0 1px var(--c-accent2), 20px 72px 0 0 var(--c-accent2), -30px 70px 0 1px var(--c-accent2), 40px -66px 0 0 var(--c-accent2); }
  .open .st-dust { animation: st-dust 0.5s ease-out 0.62s forwards; }
  @keyframes st-dust { from { opacity: 0; transform: scale(0.6); } to { opacity: 0.8; transform: scale(1); } }
  `,
};
