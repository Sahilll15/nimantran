const P = (n) => +n.toFixed(1);
const motifs = Array.from({ length: 24 }, (_, i) => {
  const t = (i / 24) * Math.PI * 2, x = 150 + 128 * Math.cos(t), y = 150 + 128 * Math.sin(t), r = i % 2 ? 6 : 12;
  return `<g transform="translate(${P(x)} ${P(y)}) rotate(${P((t * 180) / Math.PI + 90)})"><path class="em-m${i % 2}" d="M0 ${-r} L${r * 0.75} 0 L0 ${r} L${-r * 0.75} 0Z"/>${i % 2 ? "" : `<path class="em-mc" d="M0 -5 L3.8 0 L0 5 L-3.8 0Z"/>`}</g>`;
}).join("");
const star = (x, y) => `<g transform="translate(${x} ${y})">${Array.from({ length: 8 }, (_, i) => `<path class="em-st${i % 2}" transform="rotate(${i * 45})" d="M0 -6 L7 -20 L0 -34 L-7 -20Z"/>`).join("")}<circle r="5" class="em-st1"/></g>`;
const corners = `<svg class="em-corners" viewBox="0 0 360 360" aria-hidden="true">${star(38, 40)}${star(322, 36)}${star(36, 322)}${star(324, 324)}</svg>`;
const fit = (s) => Math.min(54, Math.floor(205 / (Math.max(String(s).length, 3) * 0.56)));
const work = (d, k, cover) => `
  <svg class="em-svg" viewBox="0 0 300 300" aria-hidden="true">
    <defs>
      <pattern id="ems${k}" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><rect width="3" height="3" class="em-sat-a"/><rect width="3" height="1.1" class="em-sat-b"/></pattern>
      <pattern id="emh${k}" width="3" height="2.4" patternUnits="userSpaceOnUse"><rect width="3" height="2.4" class="em-dar-a"/><rect width="3" height="0.7" class="em-dar-b"/></pattern>
      <linearGradient id="emg${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient>
      <clipPath id="emc1${k}"><rect class="em-wipe em-w1" x="0" y="60" width="300" height="90"/></clipPath>
      <clipPath id="emc2${k}"><rect class="em-wipe em-w2" x="0" y="150" width="300" height="80"/></clipPath>
      <mask id="emk${k}"><path class="em-mpath" pathLength="1" d="M70 72 C 100 52 130 66 150 56 C 170 66 200 52 230 72 M86 252 C 110 262 130 248 150 256 C 170 248 190 262 214 252"/></mask>
    </defs>
    <g class="em-ring" style="--h:url(#emh${k})">${motifs}</g>
    <circle cx="150" cy="150" r="112" class="em-run" />
    ${cover ? `<g class="em-chalk"><text x="150" y="128" style="font-size:${fit(d.groom)}px">${d.e(d.groom)}</text><text x="150" y="208" style="font-size:${fit(d.bride)}px">${d.e(d.bride)}</text></g>` : ""}
    <g clip-path="url(#emc1${k})"><text x="150" y="128" class="em-name" style="font-size:${fit(d.groom)}px;fill:url(#ems${k})">${d.e(d.groom)}</text><text x="150" y="128" class="em-gloss" style="font-size:${fit(d.groom)}px;fill:url(#emg${k})">${d.e(d.groom)}</text></g>
    <text x="150" y="162" class="em-amp">&amp;</text>
    <g clip-path="url(#emc2${k})"><text x="150" y="208" class="em-name" style="font-size:${fit(d.bride)}px;fill:url(#ems${k})">${d.e(d.bride)}</text><text x="150" y="208" class="em-gloss" style="font-size:${fit(d.bride)}px;fill:url(#emg${k})">${d.e(d.bride)}</text></g>
    <g mask="url(#emk${k})"><path class="em-vine" d="M70 72 C 100 52 130 66 150 56 C 170 66 200 52 230 72 M86 252 C 110 262 130 248 150 256 C 170 248 190 262 214 252"/></g>
    <text x="150" y="236" class="em-date">${d.day} . ${d.mm} . ${d.year}</text>
    ${cover ? `<g class="em-needle"><path d="M0 0 L46 -7" class="em-steel"/><ellipse cx="41" cy="-6.2" rx="3" ry="1" class="em-eye"/><path d="M42 -6 C 60 -10 70 6 92 -2 C 110 -8 120 10 150 4" class="em-thread"/></g>` : ""}
  </svg>`;
const hoop = (d, k, cover) => `
  <div class="em-hoop">
    <div class="em-cloth">${work(d, k, cover)}</div>
    <i class="em-ring-in"></i><i class="em-ring-out"></i><i class="em-clasp"></i>
  </div>`;

export default {
  id: "embroidery",
  fonts: ["Kaushan Script", "Josefin Sans:wght@400;600;700"],
  openLabel: "Start stitching",
  openMs: 2700,
  cover: (d) => `
    <p class="em-kick"><small>Phulkari, hand-stitched</small>For ${d.e(d.guest || "you")}, one stitch at a time</p>
    <div class="em-stage"><div class="em-fabric">${corners}</div>${hoop(d, "c", true)}</div>`,
  hero: (d) => `
    <div class="em-stage em-hero"><div class="em-fabric">${corners}</div>${hoop(d, "h", false)}</div>
    <p class="em-when">${d.weekday}, ${d.day} ${d.month} ${d.year}<small>${d.e(d.venue || d.city)}, ${d.e(d.time)}</small></p>
    <p class="em-sub">Made with love and only a few pricked fingers.</p>`,
  css: `
  .fmt-embroidery.cover, .fmt-embroidery.hero2 { color: var(--c-ink); --cloth: color-mix(in srgb, var(--c-accent2) 45%, var(--c-ink)); --thread: color-mix(in srgb, var(--c-accent) 75%, #fff); --silk: color-mix(in srgb, var(--gold-2) 85%, #fff);
    background: repeating-linear-gradient(0deg, rgba(0,0,0,0.03) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(0,0,0,0.025) 0 1px, transparent 1px 3px), radial-gradient(ellipse at 50% 40%, color-mix(in srgb, var(--c-surface) 40%, #fff), color-mix(in srgb, var(--c-surface) 85%, var(--c-ink)) 140%); }
  .em-kick { position: absolute; top: 7%; left: 0; right: 0; margin: 0; text-align: center; font: 400 26px "Kaushan Script", cursive; color: var(--c-ink); transition: opacity 0.4s; }
  .em-kick small { display: block; margin-bottom: 6px; font: 600 11px "Josefin Sans", sans-serif; letter-spacing: 0.26em; text-transform: uppercase; color: var(--c-accent2); }
  .open .em-kick { opacity: 0; }
  .em-stage { position: relative; width: 390px; height: 390px; margin-top: 54px; display: grid; place-items: center; }
  .em-fabric { position: absolute; width: 360px; height: 360px; transform: rotate(5deg); border-radius: 6px; box-shadow: 0 20px 30px color-mix(in srgb, var(--c-ink) 30%, transparent);
    background: radial-gradient(ellipse at 20% 20%, rgba(255,255,255,0.12), transparent 40%), linear-gradient(115deg, transparent 30%, rgba(0,0,0,0.18) 34%, transparent 40%, transparent 70%, rgba(255,255,255,0.08) 74%, transparent 80%), repeating-linear-gradient(0deg, rgba(0,0,0,0.12) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 3px), var(--cloth);
    clip-path: polygon(2% 3%, 30% 0, 62% 2%, 98% 0, 100% 34%, 97% 70%, 100% 98%, 64% 100%, 34% 97%, 0 100%, 3% 64%, 0 30%); }
  .em-hoop { position: relative; width: 330px; height: 330px; }
  .em-cloth { position: absolute; inset: 12px; border-radius: 50%; overflow: hidden;
    background: radial-gradient(circle at 50% 45%, rgba(255,255,255,0.08), transparent 60%, rgba(0,0,0,0.35)), repeating-linear-gradient(0deg, rgba(0,0,0,0.16) 0 1px, transparent 1px 2.6px), repeating-linear-gradient(90deg, rgba(255,255,255,0.07) 0 1px, transparent 1px 2.6px), var(--cloth); box-shadow: inset 0 0 18px rgba(0,0,0,0.55); }
  .em-ring-in, .em-ring-out { position: absolute; border-radius: 50%; pointer-events: none; }
  .em-ring-in { inset: 4px; border: 9px solid #c08a4e; box-shadow: inset 0 2px 3px rgba(0,0,0,0.4); background: none; border-color: #c99359 #a8723a #9a6630 #c08a4e; }
  .em-ring-out { inset: -6px; border: 12px solid #d7a466; border-color: #e3b679 #b27a3c #a06a30 #d0995a; box-shadow: 0 10px 18px rgba(0,0,0,0.35), inset 0 0 0 1px rgba(255,255,255,0.25), 0 0 0 1px rgba(90,50,10,0.4);
 }
  .em-ring-out::after { content: ""; position: absolute; inset: -12px; border-radius: 50%; background: repeating-conic-gradient(rgba(90,50,15,0.12) 0 2deg, transparent 2deg 7deg); -webkit-mask: radial-gradient(circle, transparent calc(50% - 12px), #000 calc(50% - 11px)); mask: radial-gradient(circle, transparent calc(50% - 12px), #000 calc(50% - 11px)); }
  .em-clasp { position: absolute; left: 50%; top: -24px; width: 30px; height: 26px; margin-left: -15px; border-radius: 4px; background: linear-gradient(90deg, #8a6a2a, #f3dc85 40%, #b08a3a 60%, #6e5420); box-shadow: 0 3px 5px rgba(0,0,0,0.35); }
  .em-clasp::before { content: ""; position: absolute; left: 50%; top: -14px; width: 12px; height: 14px; margin-left: -6px; border-radius: 3px 3px 1px 1px; background: repeating-linear-gradient(#e8d08a 0 2px, #8a6a2a 2px 3px); }
  .em-svg { width: 100%; height: 100%; display: block; overflow: visible; }
  .em-sat-a { fill: var(--silk); } .em-sat-b { fill: color-mix(in srgb, var(--gold-1) 80%, #000); opacity: 0.45; }
  .em-dar-a { fill: var(--thread); } .em-dar-b { fill: rgba(0,0,0,0.3); }
  .em-m0 { fill: var(--h); filter: drop-shadow(0 1px 0.5px rgba(0,0,0,0.5)); }
  .em-m1 { fill: var(--silk); filter: drop-shadow(0 1px 0.5px rgba(0,0,0,0.5)); }
  .em-mc { fill: var(--c-page); }
  .em-run { fill: none; stroke: var(--silk); stroke-width: 1.6; stroke-dasharray: 4 3; stroke-linecap: round; opacity: 0.9; }
  .em-name, .em-gloss, .em-chalk text { font-family: "Kaushan Script", cursive; text-anchor: middle; }
  .em-name { stroke: color-mix(in srgb, var(--gold-1) 70%, #000); stroke-width: 0.9; stroke-dasharray: 2.2 1.2; paint-order: stroke; filter: drop-shadow(0 1.5px 0.6px rgba(0,0,0,0.55)); }
  .em-chalk text { fill: none; stroke: rgba(255,255,255,0.55); stroke-width: 0.9; stroke-dasharray: 1 2.6; }
  .em-amp { font: 400 22px "Kaushan Script", cursive; text-anchor: middle; fill: var(--thread); filter: drop-shadow(0 1px 0.5px rgba(0,0,0,0.5)); }
  .em-vine { fill: none; stroke: var(--thread); stroke-width: 2.2; stroke-dasharray: 5 3; stroke-linecap: round; }
  .em-mpath { fill: none; stroke: #fff; stroke-width: 10; stroke-dasharray: 1 1; stroke-dashoffset: 0; }
  .em-date { font: 700 12px "Josefin Sans", sans-serif; letter-spacing: 2px; text-anchor: middle; fill: none; stroke: var(--silk); stroke-width: 0.8; stroke-dasharray: 1.6 0.9; }
  .em-wipe { transform-box: fill-box; transform-origin: 0 50%; }
  .cover .em-wipe { transform: scaleX(0); }
  .cover .em-mpath { stroke-dashoffset: 1; }
  .cover .em-amp, .cover .em-date { opacity: 0; }
  .open .em-w1 { animation: em-wipe 0.9s steps(18) 0.25s forwards; }
  .open .em-w2 { animation: em-wipe 0.9s steps(18) 1.3s forwards; }
  @keyframes em-wipe { to { transform: scaleX(1); } }
  .open .em-amp { transition: opacity 0.2s 1.15s; opacity: 1; }
  .open .em-mpath { transition: stroke-dashoffset 1s ease-in-out 1.3s; stroke-dashoffset: 0; }
  .open .em-date { transition: opacity 0.4s 2.1s; opacity: 1; }
  .open .em-chalk { opacity: 0; transition: opacity 0.6s 1.6s; }
  .em-needle { transform: translate(210px, 40px) rotate(-30deg); }
  .em-steel { stroke: #dfe3e8; stroke-width: 2; stroke-linecap: round; filter: drop-shadow(1px 2px 1px rgba(0,0,0,0.5)); }
  .em-eye { fill: var(--cloth); }
  .em-thread { fill: none; stroke: var(--silk); stroke-width: 1.4; }
  .open .em-needle { animation: em-sew 2.2s linear 0.2s forwards; }
  @keyframes em-sew {
    0% { transform: translate(60px, 112px) rotate(-30deg); } 6% { transform: translate(78px, 124px) rotate(-18deg); } 12% { transform: translate(96px, 108px) rotate(-34deg); } 18% { transform: translate(116px, 124px) rotate(-18deg); } 24% { transform: translate(136px, 108px) rotate(-34deg); } 30% { transform: translate(158px, 124px) rotate(-18deg); } 36% { transform: translate(180px, 108px) rotate(-34deg); } 42% { transform: translate(214px, 120px) rotate(-22deg); }
    48% { transform: translate(64px, 190px) rotate(-30deg); } 54% { transform: translate(84px, 204px) rotate(-18deg); } 60% { transform: translate(106px, 188px) rotate(-34deg); } 66% { transform: translate(128px, 204px) rotate(-18deg); } 72% { transform: translate(150px, 188px) rotate(-34deg); } 78% { transform: translate(174px, 204px) rotate(-18deg); } 84% { transform: translate(200px, 190px) rotate(-30deg); } 92% { transform: translate(236px, 200px) rotate(-24deg); opacity: 1; } 100% { transform: translate(300px, 150px) rotate(-40deg); opacity: 0; } }
  .em-hero { margin-top: 30px; }
  .em-corners { position: absolute; inset: 0; width: 100%; height: 100%; }
  .em-st0 { fill: var(--thread); stroke: rgba(0,0,0,0.25); stroke-width: 0.6; stroke-dasharray: 1.5 1; } .em-st1 { fill: var(--silk); stroke: rgba(0,0,0,0.25); stroke-width: 0.6; }
  .em-corners g { filter: drop-shadow(0 1px 0.5px rgba(0,0,0,0.5)); }
  .em-when { position: relative; margin: 10px 0 0; font: 400 28px "Kaushan Script", cursive; color: var(--c-ink); }
  .em-when small { display: block; margin-top: 4px; font: 600 12px "Josefin Sans", sans-serif; letter-spacing: 0.16em; text-transform: uppercase; color: var(--c-accent2); }
  .em-sub { position: relative; margin: 10px 0 0; font: 400 14px "Josefin Sans", sans-serif; opacity: 0.8; }
  `,
};
