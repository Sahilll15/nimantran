// Night sky over old city rooftops. Paper lanterns light, lift off the terraces and drift up around the names.
const where = (d) => (!d.venue ? d.city : !d.city || d.venue.toLowerCase().includes(d.city.toLowerCase()) ? d.venue : `${d.venue}, ${d.city}`);
const stars = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180">${Array.from({ length: 30 }, (_, i) => { const h = (k) => Math.abs(Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1; return `<circle cx="${(h(1) * 180).toFixed(1)}" cy="${(h(2) * 180).toFixed(1)}" r="${(0.35 + h(3) * 1.1).toFixed(2)}" fill="#fff" opacity="${(0.25 + h(4) * 0.7).toFixed(2)}"/>`; }).join("")}</svg>`)}")`;
// [left %, top %, scale, delay s, start offset in svh]
const LAN = [[12, 13, 1, 0, 61], [66, 11, 0.85, 0.15, 63], [90, 24, 0.55, 0.35, 50], [6, 30, 0.5, 0.5, 44], [30, 4, 0.55, 0.25, 70], [47, 2, 0.45, 0.45, 72], [89, 57, 0.8, 0.3, 17], [10, 58, 0.75, 0.1, 16], [55, 16, 0.4, 0.6, 58]];
const FAR = [[22, 22], [44, 9], [70, 19], [86, 44], [10, 50], [58, 26], [38, 18], [94, 8]];

const lantern = ([x, y, s, dl, dy], i) => `<i class="ln-lan" style="left:${x}%;top:${y}%;--s:${s};--dl:${dl}s;--dy:${dy}svh;--sw:${2.6 + (i % 3) * 0.7}s"><b class="ln-sway"><span class="ln-paper"></span><span class="ln-ring"></span><span class="ln-fire"></span></b></i>`;

const roofs = `<svg class="ln-roofs" viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <path class="ln-sil" d="M0 108 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v6 h12 V200 H0Z
    M60 200 V98 h8 v-10 h34 v10 h8 V200Z M64 88 h42 a21 21 0 0 0 -42 0Z M84 66 v-8 h2 v8Z
    M110 200 V106 h6 a39 39 0 0 1 78 0 h6 V200Z M154 66 v-18 h2 v18Z M151 52 a4 4 0 1 1 8 0 a4 4 0 1 1 -8 0Z
    M200 200 V84 h50 V200Z M214 84 V68 h24 v16Z M212 68 h28 v-3 h-28Z
    M250 200 V120 C 258 96 266 64 280 40 C 294 64 302 96 310 120 V200Z M278 40 v-12 h4 v12Z M276 30 a4 3 0 1 1 8 0Z
    M310 200 V100 h30 v14 h24 V200Z M364 200 V48 h12 V200Z M362 50 a8 9 0 0 1 16 0Z M369 41 v-8 h2 v8Z M376 200 V112 h24 V200Z"/>
  <g class="ln-win">${[[14, 130], [34, 150], [72, 120], [92, 140], [130, 130], [168, 126], [150, 158], [212, 100], [232, 128], [214, 160], [272, 140], [288, 166], [320, 122], [344, 140], [384, 130], [367, 80]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="${i % 3 ? 6 : 8}" height="${i % 3 ? 9 : 12}" rx="${i % 2 ? 3 : 0.5}" opacity="${0.35 + (i % 4) * 0.18}"/>`).join("")}</g>
  <path class="ln-wire" d="M0 104 Q 30 122 62 98 Q 86 116 112 104 M200 86 Q 226 104 252 118 M310 98 Q 336 116 364 92 Q 384 112 400 108"/>
  <path class="ln-bulbs a" d="M0 104 Q 30 122 62 98 Q 86 116 112 104 M200 86 Q 226 104 252 118 M310 98 Q 336 116 364 92 Q 384 112 400 108"/>
  <path class="ln-bulbs b" d="M0 104 Q 30 122 62 98 Q 86 116 112 104 M200 86 Q 226 104 252 118 M310 98 Q 336 116 364 92 Q 384 112 400 108"/>
</svg>`;

const sky = (d, lit) => `
  <div class="ln-sky ${lit ? "ln-lit" : ""}">
    <div class="ln-stars"></div><div class="ln-moon"></div>
    <div class="ln-far">${FAR.map(([x, y], i) => `<i style="left:${x}%;top:${y}%;--dl:${(i * 0.37).toFixed(2)}s"></i>`).join("")}</div>
    <div class="ln-text">
      <p class="ln-pre">Make a wish, ${d.e(d.you)}. Ours came true.</p>
      <h1 class="ln-names">${d.e(d.groom)}<i>&amp;</i>${d.e(d.bride)}</h1>
      <p class="ln-when">are getting married<br>${d.weekday}, ${d.day} ${d.month} ${d.year}<br><b>${d.e(where(d))}</b></p>
    </div>
    ${roofs}
    ${LAN.map(lantern).join("")}
    ${lit ? "" : `<p class="ln-kick">${d.e(d.guest || "Hey you")}, the sky is waiting.<small>Nine lanterns. One big announcement.</small></p>`}
  </div>`;

export default {
  id: "lantern",
  fonts: ["Amita:wght@400;700", "Mukta:wght@400;600"],
  openLabel: "Let them fly",
  openMs: 2700,
  cover: (d) => sky(d, false),
  hero: (d) => sky(d, true),
  css: `
  .fmt-lantern.cover, .fmt-lantern.hero2 { background: var(--c-page); color: var(--c-ink); }
  .fmt-lantern.hero2 { padding: 0; min-height: 92svh; }
  .ln-sky { position: absolute; inset: 0; z-index: 0; overflow: hidden;
    background: radial-gradient(ellipse 90% 40% at 50% 100%, color-mix(in srgb, var(--c-accent) 26%, var(--c-surface)), transparent 70%), linear-gradient(color-mix(in srgb, var(--c-page) 80%, #000), var(--c-page) 45%, color-mix(in srgb, var(--c-surface) 85%, var(--c-accent) 15%)); }
  .ln-stars { position: absolute; inset: 0 0 25% 0; background: ${stars}; background-size: 180px 180px; opacity: 0.9; -webkit-mask: linear-gradient(#000 40%, transparent); mask: linear-gradient(#000 40%, transparent); }
  .ln-moon { position: absolute; right: 7%; top: 5%; width: 46px; height: 46px; border-radius: 50%; box-shadow: inset -11px 5px 0 0 color-mix(in srgb, var(--c-ink) 92%, var(--gold-2)), 0 0 34px -6px color-mix(in srgb, var(--c-ink) 40%, transparent); transform: rotate(-20deg); }
  .ln-roofs { position: absolute; left: 0; bottom: 0; width: 100%; height: 34%; }
  .ln-sil { fill: color-mix(in srgb, var(--c-page) 55%, #000); }
  .ln-win rect { fill: var(--gold-2); }
  .ln-wire { fill: none; stroke: rgba(0,0,0,.6); stroke-width: .7; }
  .ln-bulbs { fill: none; stroke-width: 2.6; stroke-linecap: round; stroke-dasharray: 0.01 9; }
  .ln-bulbs.a { stroke: var(--c-accent); animation: ln-blink 1.6s steps(1) infinite; } .ln-bulbs.b { stroke: var(--gold-2); stroke-dashoffset: 4.5; animation: ln-blink 1.6s steps(1) 0.8s infinite; }
  @keyframes ln-blink { 50% { opacity: 0.35; } }
  .ln-lan { position: absolute; width: calc(46px * var(--s)); height: calc(60px * var(--s)); margin-left: calc(-23px * var(--s)); z-index: 2; transform: translateY(var(--dy)); }
  .ln-sway { position: absolute; inset: 0; display: block; transform-origin: 50% 0; }
  .ln-paper { position: absolute; inset: 0 0 8% 0; border-radius: 44% 44% 24% 24% / 30% 30% 14% 14%; overflow: hidden; filter: brightness(0.42) saturate(0.7); transition: filter 0.5s var(--dl), box-shadow 0.5s var(--dl);
    background: radial-gradient(ellipse 60% 55% at 50% 88%, #fff7da, transparent 75%), repeating-linear-gradient(90deg, transparent 0 22%, rgba(120,40,0,.18) 22% 24%), linear-gradient(90deg, rgba(110,30,0,.35), transparent 30%, transparent 70%, rgba(110,30,0,.35)), color-mix(in srgb, var(--c-accent) 55%, #ffc46b); }
  .ln-paper::after { content: ""; position: absolute; inset: 0; background: var(--art-tile), var(--art-tile), var(--art-tile); background-size: calc(30px * var(--s)) calc(30px * var(--s)); filter: brightness(0.2); mix-blend-mode: multiply; opacity: 0.9; }
  .ln-ring { position: absolute; left: 22%; right: 22%; bottom: 4%; height: 8%; border-radius: 50%; border: calc(2px * var(--s)) solid #3a1d08; }
  .ln-fire { position: absolute; left: 50%; bottom: 7%; width: 18%; height: 16%; margin-left: -9%; border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%; background: radial-gradient(#fff, #ffd36b 50%, transparent 75%); opacity: 0; transition: opacity 0.3s var(--dl); }
  .open .ln-paper, .ln-lit .ln-paper { filter: none; box-shadow: 0 0 calc(22px * var(--s)) calc(4px * var(--s)) color-mix(in srgb, var(--c-accent) 45%, #ffb24a 40%), 0 calc(10px * var(--s)) calc(40px * var(--s)) color-mix(in srgb, #ffb24a 40%, transparent); }
  .open .ln-fire, .ln-lit .ln-fire { opacity: 1; }
  .open .ln-lan { animation: ln-rise 2.3s cubic-bezier(.35,0,.2,1) calc(var(--dl) + 0.35s) forwards; }
  @keyframes ln-rise { from { transform: translateY(var(--dy)); } to { transform: translateY(0); } }
  .open .ln-sway, .ln-lit .ln-sway { animation: ln-sway var(--sw) ease-in-out infinite alternate; }
  @keyframes ln-sway { from { transform: rotate(-4deg) translateY(0); } to { transform: rotate(4deg) translateY(-6px); } }
  .ln-lit .ln-lan { transform: none; }
  .ln-far i { position: absolute; width: 4px; height: 5px; border-radius: 40%; background: #ffd57a; box-shadow: 0 0 8px 2px color-mix(in srgb, #ffb24a 70%, transparent); opacity: 0; }
  .open .ln-far i, .ln-lit .ln-far i { animation: ln-far 6s ease-in-out var(--dl) infinite alternate; }
  @keyframes ln-far { from { opacity: 0.4; transform: translateY(0); } to { opacity: 0.9; transform: translateY(-14px); } }
  .ln-text { position: absolute; left: 0; right: 0; top: 23%; z-index: 1; padding: 0 26px; text-align: center; opacity: 0; transform: translateY(16px); transition: opacity 1s 1.3s, transform 1.4s cubic-bezier(.2,.7,.2,1) 1.3s; }
  .open .ln-text, .ln-lit .ln-text { opacity: 1; transform: none; }
  .ln-pre { margin: 0 0 4px; font: 400 15px "Mukta", sans-serif; opacity: 0.85; }
  .ln-names { margin: 0; font: 700 clamp(46px, 14vw, 58px)/1.1 "Amita", serif; color: color-mix(in srgb, var(--gold-2) 60%, #fff); text-shadow: 0 0 22px color-mix(in srgb, #ffb24a 60%, transparent), 0 0 3px color-mix(in srgb, var(--c-accent) 50%, transparent); }
  .ln-names i { display: block; font: 400 26px/1.2 "Amita", serif; font-style: normal; color: var(--c-accent); }
  .ln-when { margin: 10px 0 0; font: 400 16px/1.45 "Mukta", sans-serif; }
  .ln-when b { font-weight: 600; color: var(--c-accent); }
  .ln-kick { position: absolute; left: 0; right: 0; top: 32%; z-index: 1; margin: 0; padding: 0 28px; text-align: center; font: 700 30px/1.2 "Amita", serif; transition: opacity 0.4s; }
  .ln-kick small { display: block; margin-top: 10px; font: 400 15px "Mukta", sans-serif; opacity: 0.8; }
  .open .ln-kick { opacity: 0; }
  .ln-lit .ln-text, .ln-lit .ln-paper, .ln-lit .ln-fire { transition: none; }
  `,
};
