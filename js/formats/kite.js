const kite = (d, name, cls, body, band, flip) => `
  <div class="kt-kite ${cls}">
    <div class="kt-sway">
      <svg viewBox="0 0 200 240" aria-hidden="true">
        <defs><linearGradient id="kt-sh-${cls}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient></defs>
        <path d="M100 6 L194 100 L100 194 L6 100 Z" fill="${body}"/>
        <path d="M6 100 L194 100 L100 194 Z" fill="${band}"/>
        <path d="M100 6 L${flip ? 194 : 6} 100 L100 100 Z" fill="${band}" opacity=".35"/>
        <circle cx="100" cy="100" r="44" fill="color-mix(in srgb, var(--c-page) 85%, #fff)" stroke="${band}" stroke-width="5"/>
        <path d="M100 6 L194 100 L100 194 L6 100 Z" fill="url(#kt-sh-${cls})"/>
        <path d="M100 6 L194 100 L100 194 L6 100 Z" fill="none" stroke="color-mix(in srgb, var(--c-ink) 50%, transparent)" stroke-width="1.5"/>
        <path d="M100 6 L100 194" stroke="#9a7444" stroke-width="3.5"/>
        <path d="M8 100 Q 100 18 192 100" fill="none" stroke="#9a7444" stroke-width="3.5"/>
        <path d="M100 194 L80 226 L120 226 Z" fill="${band}" stroke="color-mix(in srgb, var(--c-ink) 40%, transparent)" stroke-width="1"/>
        <path d="M100 70 L100 150" stroke="color-mix(in srgb, var(--c-ink) 55%, transparent)" stroke-width="1"/>
      </svg>
      <span class="kt-name" style="--n:${Math.max(name.length, 4)}">${d.e(name)}</span>
      <i class="kt-tail"></i>
    </div>
  </div>`;

const roofs = `<svg class="kt-roofs" viewBox="0 0 390 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <g class="far"><path d="M0 70 H40 V52 H52 V70 H96 V40 H140 V64 H176 V30 H186 V22 H204 V30 H214 V58 H262 V44 H300 V66 H336 V36 H350 V28 H366 V36 H390 V170 H0 Z"/></g>
  <g class="near">
    <path d="M0 104 H26 V96 H66 V104 H118 V86 H150 V112 H190 V100 H240 V90 H282 V108 H320 V94 H354 V102 H390 V170 H0 Z"/>
    <rect x="72" y="68" width="34" height="30" rx="6"/><rect x="70" y="64" width="38" height="8" rx="3"/>
    <rect x="296" y="62" width="30" height="34" rx="6"/><rect x="294" y="58" width="34" height="8" rx="3"/>
    <path d="M150 112 V96 M160 112 V96 M170 112 V96 M180 112 V96 M150 98 H190" stroke-width="2" class="rail"/>
    <path d="M200 100 L212 76 M212 76 L232 100" stroke-width="2.5" class="rail"/>
  </g>
  <path class="line" d="M106 70 Q 200 96 296 64"/>
  <g class="flags">${Array.from({ length: 11 }, (_, i) => { const t = (i + 0.5) / 11, x = 106 + 190 * t, y = (1 - t) * (1 - t) * 70 + 2 * (1 - t) * t * 96 + t * t * 64; return `<path d="M${(x - 5).toFixed(1)} ${y.toFixed(1)} L${(x + 5).toFixed(1)} ${(y + 0.5).toFixed(1)} L${x.toFixed(1)} ${(y + 11).toFixed(1)} Z"/>`; }).join("")}</g>
  <g class="win">${Array.from({ length: 16 }, (_, i) => `<rect x="${12 + i * 24}" y="${126 + (i % 3) * 14}" width="8" height="9" rx="1"/>`).join("")}</g>
  </svg>`;

const charkhi = (cls) => `<svg class="kt-spool ${cls}" viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="8" width="32" height="24" rx="4" fill="var(--c-accent2)"/><path d="M4 12 H36 M4 16 H36 M4 20 H36 M4 24 H36 M4 28 H36" stroke="#fff" stroke-opacity=".35"/><rect x="1" y="5" width="4" height="30" rx="2" fill="#9a7444"/><rect x="35" y="5" width="4" height="30" rx="2" fill="#9a7444"/><rect x="18" y="32" width="4" height="8" fill="#9a7444"/></svg>`;

const scene = (d, live) => `
  <div class="kt-sun"></div>
  <div class="kt-clouds"><i></i><i></i><i></i></div>
  <div class="kt-stage">
    <div class="kt-copy">
      <p class="kt-kick">${live ? `Sankranti special, for ${d.e(d.you)}` : "Sankranti special"}</p>
      <h1 class="kt-h">Our strings got tangled.<br><em>We are keeping it that way.</em></h1>
      <p class="kt-date">${d.weekday}, ${d.day} ${d.month} ${d.year}<b></b>${d.e(d.time)}</p>
      ${live ? "" : `<p class="kt-venue">${d.e(d.venue || d.city)}</p>`}
    </div>
    <svg class="kt-birds" viewBox="0 0 80 30" aria-hidden="true"><path d="M2 12 Q 8 4 14 12 Q 20 4 26 12"/><path d="M36 22 Q 41 15 46 22 Q 51 15 56 22"/><path d="M60 6 Q 64 1 68 6 Q 72 1 76 6"/></svg>
    <svg class="kt-strings" viewBox="0 0 390 600" aria-hidden="true">
      <path class="kt-up" d="M100 292 Q 130 400 195 452"/>
      <path class="kt-up" d="M288 316 Q 270 410 195 452"/>
      <path class="kt-low" d="M195 452 Q 160 500 62 570"/>
      <path class="kt-low" d="M195 452 Q 240 510 330 572"/>
    </svg>
    <span class="kt-knot"></span>
    ${kite(d, d.groom, "kk", "var(--c-accent)", "var(--c-accent2)", false)}
    ${kite(d, d.bride, "km", "var(--c-accent2)", "var(--c-accent)", true)}
    ${live ? `<span class="kt-snip"></span>` : ""}
    ${charkhi("s1")}${charkhi("s2")}
  </div>
  ${roofs}`;

export default {
  id: "kite",
  fonts: ["Baloo Bhai 2:wght@500;700;800"],
  openLabel: "Cut the string",
  openMs: 2300,
  cover: (d) => scene(d, true),
  hero: (d) => scene(d, false),
  css: `
  .fmt-kite.cover, .fmt-kite.hero2 { color: var(--c-ink); background: linear-gradient(180deg, color-mix(in srgb, var(--c-surface) 70%, #9fd0ff 30%) 0%, color-mix(in srgb, var(--c-page) 85%, #fff) 60%, color-mix(in srgb, var(--c-surface) 80%, var(--c-accent)) 100%); }
  .fmt-kite.hero2 { padding: 64px 0 0; justify-content: flex-start; }
  .kt-sun { position: absolute; right: -30px; top: 60px; width: 200px; height: 200px; border-radius: 50%; pointer-events: none; background: radial-gradient(circle, color-mix(in srgb, #ffe08a 80%, var(--c-accent)) 0 24%, color-mix(in srgb, #ffd56b 45%, transparent) 25.5%, color-mix(in srgb, #ffd56b 18%, transparent) 42%, transparent 68%); }
  .kt-clouds i { position: absolute; width: 180px; height: 50px; border-radius: 50px; background: #fff; opacity: 0.6; filter: blur(10px); animation: kt-drift 40s linear infinite; }
  .kt-clouds i:nth-child(1) { top: 22%; left: -20%; } .kt-clouds i:nth-child(2) { top: 48%; left: 50%; width: 240px; animation-duration: 55s; } .kt-clouds i:nth-child(3) { top: 8%; left: 30%; width: 120px; animation-duration: 48s; }
  @keyframes kt-drift { to { transform: translateX(80vw); } }
  .kt-stage { position: relative; z-index: 2; width: 390px; height: 600px; flex: none; }
  .fmt-kite.cover .kt-stage { margin-top: -20px; }
  .kt-copy { position: absolute; left: 20px; right: 20px; top: 18px; text-align: center; }
  .kt-kick { margin: 0; font: 700 13px "Baloo Bhai 2", sans-serif; letter-spacing: 0.16em; text-transform: uppercase; color: var(--c-accent2); }
  .kt-h { margin: 4px 0 0; font: 800 29px/1.05 "Baloo Bhai 2", sans-serif; letter-spacing: -0.01em; }
  .kt-h em { display: block; font-style: normal; font-weight: 500; font-size: 21px; color: color-mix(in srgb, var(--c-ink) 80%, transparent); margin-top: 2px; }
  .kt-date { margin: 8px 0 0; font: 700 15px "Baloo Bhai 2", sans-serif; }
  .kt-date b { display: inline-block; width: 5px; height: 5px; margin: 0 8px 3px; border-radius: 50%; background: var(--c-accent2); vertical-align: middle; }
  .kt-venue { margin: 0; font: 500 15px "Baloo Bhai 2", sans-serif; opacity: 0.85; }
  .kt-kite { position: absolute; filter: drop-shadow(0 14px 12px color-mix(in srgb, var(--c-ink) 22%, transparent)); }
  .kt-kite.kk { --w: 172; left: 14px; top: 168px; width: 172px; transform: rotate(-14deg); }
  .kt-kite.km { --w: 148; left: 214px; top: 214px; width: 148px; transform: rotate(12deg); }
  .kt-sway { position: relative; animation: kt-sway 3.4s ease-in-out infinite alternate; transform-origin: 50% 80%; }
  .km .kt-sway { animation-duration: 2.8s; animation-delay: -1.2s; }
  @keyframes kt-sway { from { transform: rotate(-5deg) translate(-3px, 4px); } to { transform: rotate(5deg) translate(4px, -6px); } }
  .kt-kite svg { display: block; width: 100%; }
  .kt-name { position: absolute; left: 50%; top: 41.5%; transform: translate(-50%, -50%); font: 800 min(calc(var(--w) * 0.15px), calc(var(--w) * 0.72px / var(--n))) / 1 "Baloo Bhai 2", sans-serif; color: var(--c-ink); white-space: nowrap; }
  .kt-tail { position: absolute; left: 50%; top: 94%; width: 2px; height: 120px; background: linear-gradient(color-mix(in srgb, var(--c-ink) 60%, transparent), transparent); opacity: 0; transform-origin: top; }
  .kt-strings { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
  .kt-strings path { fill: none; stroke: color-mix(in srgb, var(--c-accent2) 75%, var(--c-ink)); stroke-width: 1.4; }
  .kt-knot { position: absolute; left: 188px; top: 445px; width: 14px; height: 14px; background: var(--c-accent2); transform: rotate(45deg); border-radius: 3px 0 3px 0; box-shadow: 0 0 0 3px color-mix(in srgb, var(--c-page) 70%, transparent); }
  .kt-knot::before, .kt-knot::after { content: ""; position: absolute; width: 14px; height: 14px; border-radius: 50%; background: inherit; }
  .kt-knot::before { left: -7px; top: 0; } .kt-knot::after { left: 0; top: -7px; }
  .kt-spool { position: absolute; width: 34px; filter: drop-shadow(0 4px 4px rgba(0,0,0,0.25)); }
  .s1 { left: 44px; top: 560px; transform: rotate(-12deg); } .s2 { left: 314px; top: 562px; transform: rotate(14deg); }
  .kt-birds { position: absolute; left: 230px; top: 150px; width: 80px; fill: none; stroke: color-mix(in srgb, var(--c-ink) 60%, transparent); stroke-width: 2; stroke-linecap: round; animation: kt-birds 8s ease-in-out infinite alternate; }
  @keyframes kt-birds { to { transform: translate(-30px, -12px); } }
  .kt-roofs { position: absolute; left: 0; bottom: 0; width: 100%; height: 26%; pointer-events: none; z-index: 1; }
  .kt-roofs .far { fill: color-mix(in srgb, var(--c-accent) 22%, color-mix(in srgb, var(--c-ink) 12%, var(--c-page))); }
  .kt-roofs .near, .kt-roofs .rail { fill: color-mix(in srgb, var(--c-ink) 58%, var(--c-page)); stroke: color-mix(in srgb, var(--c-ink) 58%, var(--c-page)); }
  .kt-roofs .flags path { fill: var(--c-accent); } .kt-roofs .flags path:nth-child(even) { fill: var(--c-accent2); } .kt-roofs .line { fill: none; stroke: color-mix(in srgb, var(--c-ink) 50%, transparent); stroke-width: 1; }
  .kt-roofs .near path:first-child { stroke: none; }
  .kt-roofs .rail { fill: none; }
  .kt-roofs .win { fill: color-mix(in srgb, var(--c-accent) 70%, #fff); opacity: 0.85; }
  .fmt-kite.hero2 .kt-roofs { height: 140px; }
  .kt-snip { position: absolute; left: 175px; top: 432px; width: 40px; height: 40px; opacity: 0; background: radial-gradient(circle, #fff 0 18%, transparent 20%), conic-gradient(from 0deg, transparent 0 10deg, #fff 10deg 20deg, transparent 20deg 55deg, #fff 55deg 65deg, transparent 65deg 100deg, #fff 100deg 110deg, transparent 110deg 145deg, #fff 145deg 155deg, transparent 155deg 190deg, #fff 190deg 200deg, transparent 200deg 235deg, #fff 235deg 245deg, transparent 245deg 280deg, #fff 280deg 290deg, transparent 290deg 325deg, #fff 325deg 335deg, transparent 335deg); border-radius: 50%; filter: drop-shadow(0 0 6px var(--c-accent)); }
  .fmt-kite.open .kt-snip { animation: kt-snip 0.45s ease-out forwards; }
  @keyframes kt-snip { 0% { opacity: 1; transform: scale(0.2) rotate(0); } 60% { opacity: 1; } 100% { opacity: 0; transform: scale(2.2) rotate(40deg); } }
  .fmt-kite.open .kt-knot, .fmt-kite.open .kt-up { animation: kt-fade 0.25s ease-out 0.15s forwards; }
  @keyframes kt-fade { to { opacity: 0; } }
  .fmt-kite.open .kt-low { animation: kt-fall 1s cubic-bezier(.4,0,.8,.6) 0.12s forwards; transform-box: fill-box; transform-origin: 50% 0; }
  @keyframes kt-fall { to { transform: translateY(70px) scaleY(1.2) rotate(6deg); opacity: 0; } }
  .fmt-kite.open .kt-tail { opacity: 1; transition: opacity 0.2s 0.15s; }
  .fmt-kite.open .kk { animation: kt-soar-k 1.7s cubic-bezier(.45,-0.3,.35,1) 0.1s forwards; }
  .fmt-kite.open .km { animation: kt-soar-m 1.7s cubic-bezier(.45,-0.3,.35,1) 0.18s forwards; }
  @keyframes kt-soar-k { to { transform: translate(16px, -160px) rotate(-24deg) scale(0.62); } }
  @keyframes kt-soar-m { to { transform: translate(-16px, -175px) rotate(20deg) scale(0.58); } }
  .fmt-kite.open .kt-roofs, .fmt-kite.open .kt-spool { transition: transform 1.5s cubic-bezier(.5,0,.3,1) 0.35s; transform: translateY(260px); }
  .fmt-kite.open .kt-sun { transition: transform 1.6s cubic-bezier(.5,0,.3,1) 0.35s; transform: translateY(160px); }
  .fmt-kite.open .kt-birds { animation: kt-scatter 1.2s ease-in 0.2s forwards; }
  @keyframes kt-scatter { to { transform: translate(120px, -160px) scale(0.6); opacity: 0; } }
  .fmt-kite.open .kt-copy { transition: transform 1s cubic-bezier(.5,0,.3,1) 0.2s, opacity 0.6s 0.2s; transform: translateY(-40px); opacity: 0; }
  .fmt-kite.hero2 .kt-stage { height: 620px; }
  .fmt-kite.hero2 .kt-birds { left: 280px; top: 176px; }
  `,
};
