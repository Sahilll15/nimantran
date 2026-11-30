const arch = (x, y, w, h) => `M${x} ${y} v${-h + w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 v${h - w / 2}z`;
const palace = `<svg viewBox="0 0 300 196" class="pu-svg" aria-hidden="true">
  <g class="pu-pal">
    <path d="M10 196 V124 ${Array.from({ length: 14 }, (_, i) => `h8 v-7 h6 v7 h6`).join(" ")} V196Z"/>
    <path d="M96 196 V74 H204 V196Z"/><path d="M100 76 C 98 44 128 32 150 10 C 172 32 202 44 200 76Z"/>
    <path d="M147 10 V-2 h6 V10Z"/><circle cx="150" cy="-4" r="4"/>
    <path d="M36 196 V66 H84 V196Z"/><path d="M32 68 C 32 50 48 44 60 30 C 72 44 88 50 88 68Z"/>
    <path d="M216 196 V66 H264 V196Z"/><path d="M212 68 C 212 50 228 44 240 30 C 252 44 268 50 268 68Z"/>
  </g>
  <g class="pu-win">${[[122, 190, 56, 70], [112, 112, 18, 26], [170, 112, 18, 26], [50, 150, 20, 40], [230, 150, 20, 40], [50, 100, 20, 26], [230, 100, 20, 26], [18, 180, 12, 22], [270, 180, 12, 22]].map(([x, y, w, h]) => `<path d="${arch(x, y, w, h)}"/>`).join("")}</g>
  <g class="pu-trim"><path d="M10 124 H290 M96 74 H204 M36 66 H84 M216 66 H264" /></g>
</svg>`;
const mandap = `<svg viewBox="0 0 230 160" class="pu-svg" aria-hidden="true">
  <path class="pu-dome" d="M18 62 C 18 34 76 24 115 6 C 154 24 212 34 212 62Z"/>
  <path class="pu-gold" d="M113 6 V-6 h4 V6Z"/><circle class="pu-gold" cx="115" cy="-8" r="5"/>
  <g class="pu-gold">${Array.from({ length: 13 }, (_, i) => `<path d="M${18 + i * 15} 60 a7.5 7.5 0 0 0 15 0z"/>`).join("")}</g>
  <g class="pu-gold">${[26, 76, 142, 192].map((x) => `<rect x="${x}" y="66" width="12" height="82" rx="2"/><rect x="${x - 4}" y="140" width="20" height="8" rx="2"/><rect x="${x - 3}" y="66" width="18" height="6" rx="2"/>`).join("")}</g>
  <g class="pu-mari">${[[38, 76], [88, 142], [154, 192]].map(([a, b]) => Array.from({ length: 9 }, (_, i) => { const t = i / 8, x = a + 12 + (b - a - 12) * t, y = 74 + Math.sin(Math.PI * t) * 26; return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.2"/>`; }).join("")).join("")}</g>
  <path class="pu-dome" d="M6 148 H224 V160 H6Z"/>
</svg>`;
const bush = (flip) => `<g ${flip ? 'transform="translate(320 0) scale(-1 1)"' : ""}>
  <path class="pu-leaf" d="M0 96 C 0 60 14 40 34 36 C 40 18 64 14 76 28 C 92 20 112 34 108 54 C 124 58 130 80 126 96Z"/>
  <g class="pu-fl">${[[28, 50, 9], [56, 34, 10], [86, 46, 9], [46, 70, 8], [98, 72, 8], [16, 76, 7], [72, 64, 7]].map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" class="${i % 2 ? "b" : "a"}"/><circle cx="${x}" cy="${y}" r="${r * 0.38}" class="c"/>`).join("")}</g></g>`;
const bushes = `<svg viewBox="0 0 320 96" class="pu-svg" aria-hidden="true">${bush(false)}${bush(true)}</svg>`;

const fit = (txt, w, k, max) => Math.min(max, Math.floor(w / (Math.max(String(txt).length, 1) * k)));
const book = (d, cls) => `
  <div class="pu-scene ${cls}"><div class="pu-book"><div class="pu-frame">
    <div class="pu-floor"><p style="font-size:${fit(`Once upon a time in ${d.city}`, 296, 0.56, 20)}px">Once upon a time in ${d.e(d.city)}</p></div>
    <div class="pu-edge"></div><div class="pu-mark"></div>
    <div class="pu-lay pu-l1">${palace}</div>
    <div class="pu-lay pu-l2">${mandap}</div>
    <div class="pu-lay pu-l3">${bushes}</div>
    <div class="pu-lay pu-l4"><div class="pu-banner"><span style="font-size:${fit(`${d.groom} & ${d.bride}`, 224, 0.6, 27)}px">${d.e(d.groom)} <i>&amp;</i> ${d.e(d.bride)}</span></div></div>
    <div class="pu-cover">
      <div class="pu-out"><div class="pu-o-frame"><div class="pu-o-art">${d.art.center()}</div><small>The wedding of</small><b style="font-size:${fit(d.groom.length > d.bride.length ? d.groom : d.bride, 260, 0.62, 40)}px">${d.e(d.groom)}<i>&amp;</i>${d.e(d.bride)}</b><small>A pop-up story for ${d.e(d.guest || "you")}</small></div></div>
      <div class="pu-in"><div class="pu-sun">${d.art.center()}</div><i class="pu-stars"></i></div>
    </div>
  </div></div></div>`;

export default {
  id: "popup",
  fonts: ["Yeseva One", "Lora:ital,wght@0,500;1,500"],
  openLabel: "Open the book",
  openMs: 2500,
  cover: (d) => `<p class="pu-kick"><small>Chapter one</small>In which ${d.e(d.guest || "you")} gets invited</p>${book(d, "")}`,
  hero: (d) => `${book(d, "pu-static")}
    <p class="pu-date">${d.weekday}, ${d.day} ${d.month} ${d.year}<small>${d.e(d.venue || d.city)}, ${d.e(d.time)}</small></p>
    <p class="pu-end">And they all danced happily ever after. You're in this chapter.</p>`,
  css: `
  .fmt-popup.cover, .fmt-popup.hero2 { color: var(--c-ink); background: radial-gradient(ellipse at 50% 38%, color-mix(in srgb, var(--c-surface) 50%, #fff), var(--c-page) 55%, color-mix(in srgb, var(--c-surface) 80%, var(--c-ink))); }
  .pu-scene { position: relative; width: 390px; height: 440px; margin-top: -60px; perspective: 1000px; perspective-origin: 50% 20%; }
  .pu-book { position: absolute; left: 50%; top: 215px; width: 0; height: 0; transform-style: preserve-3d; transform: rotateX(24deg) scale(1.02); }
  .pu-frame { position: absolute; left: -160px; top: -120px; width: 320px; height: 240px; transform-style: preserve-3d; }
  .pu-floor { position: absolute; inset: 0; border-radius: 2px 2px 4px 4px; background: var(--art-tile), linear-gradient(color-mix(in srgb, var(--c-page) 50%, #fff), color-mix(in srgb, var(--c-surface) 60%, #fff)); box-shadow: inset 0 14px 18px -10px rgba(0,0,0,0.3), 0 0 0 4px color-mix(in srgb, var(--c-accent) 45%, var(--c-ink)); display: flex; align-items: flex-end; justify-content: center; }
  .pu-floor p { margin: 0 0 6px; white-space: nowrap; font: italic 500 20px "Lora", serif; color: var(--c-ink); transform: scaleY(1.7); transform-origin: 50% 100%; opacity: 0.8; }
  .pu-edge { position: absolute; left: 0; right: 0; top: 240px; height: 16px; transform-origin: 50% 0; transform: rotateX(-90deg); background: repeating-linear-gradient(#f4efe4 0 1.5px, #d9d0bf 1.5px 2.2px); box-shadow: 0 0 0 3px color-mix(in srgb, var(--c-accent) 45%, var(--c-ink)); }
  .pu-lay, .pu-cover { position: absolute; transform-origin: 50% 0; transform-style: preserve-3d; }
  .pu-lay > * { position: absolute; inset: 0; transform: rotateX(180deg); backface-visibility: hidden; filter: drop-shadow(0 3px 2px rgba(0,0,0,0.28)); }
  .pu-svg { width: 100%; height: 100%; overflow: visible; }
  .pu-l1 { left: 10px; top: 22px; width: 300px; height: 196px; transform: translateZ(1px) rotateX(0); }
  .pu-l2 { left: 45px; top: 70px; width: 230px; height: 160px; transform: translateZ(2px) rotateX(0); }
  .pu-l3 { left: 0; top: 118px; width: 320px; height: 96px; transform: translateZ(3px) rotateX(0); }
  .pu-l4 { left: 25px; top: 160px; width: 270px; height: 64px; transform: translateZ(4px) rotateX(0); }
  .pu-pal path, .pu-pal circle { fill: color-mix(in srgb, var(--c-surface) 45%, #fff); }
  .pu-win path { fill: color-mix(in srgb, var(--c-accent) 55%, var(--c-ink)); }
  .pu-trim { fill: none; stroke: var(--c-detail); stroke-width: 2; }
  .pu-dome { fill: var(--c-accent2); } .pu-gold { fill: var(--gold-1); } .pu-mari circle { fill: var(--c-accent); stroke: color-mix(in srgb, var(--c-accent) 60%, #000); stroke-width: 0.8; }
  .pu-leaf { fill: color-mix(in srgb, var(--c-accent) 25%, color-mix(in srgb, var(--c-ink) 70%, #2f5a2a)); }
  .pu-fl .a { fill: var(--c-accent); } .pu-fl .b { fill: var(--c-accent2); } .pu-fl .c { fill: var(--gold-2); }
  .pu-banner { display: grid; place-items: center; background: linear-gradient(color-mix(in srgb, var(--c-page) 40%, #fff), color-mix(in srgb, var(--c-surface) 70%, #fff)); clip-path: polygon(0 0, 100% 0, 92% 50%, 100% 100%, 0 100%, 8% 50%); box-shadow: inset 0 3px 0 var(--gold-1), inset 0 -3px 0 var(--gold-1); }
  .pu-banner span { font: 400 27px "Yeseva One", serif; color: var(--c-accent2); white-space: nowrap; }
  .pu-banner i { font: italic 500 20px "Lora", serif; color: var(--c-ink); }
  .pu-cover { left: -6px; top: 0; width: 332px; height: 248px; transform: translateZ(10px) rotateX(0); }
  .pu-out, .pu-in { position: absolute; inset: 0; backface-visibility: hidden; border-radius: 3px 3px 8px 8px; }
  .pu-out { padding: 14px; background: repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(0,0,0,0.07) 0 1px, transparent 1px 3px), linear-gradient(170deg, color-mix(in srgb, var(--c-accent) 62%, var(--c-ink)), color-mix(in srgb, var(--c-accent) 40%, var(--c-ink))); box-shadow: inset 0 10px 10px -6px rgba(0,0,0,0.35), inset 0 0 0 2px rgba(0,0,0,0.25); }
  .pu-o-frame { position: relative; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; overflow: hidden; border-radius: 4px; box-shadow: inset 0 0 0 2px var(--gold-2), inset 0 0 0 6px transparent, inset 0 0 0 7px var(--gold-1); }
  .pu-o-art { position: absolute; left: 50%; top: 50%; width: 300px; transform: translate(-50%, -50%); opacity: 0.35; mix-blend-mode: screen; }
  .pu-o-frame small { position: relative; font: italic 500 14px "Lora", serif; color: color-mix(in srgb, var(--gold-2) 80%, #fff); }
  .pu-o-frame b { position: relative; margin: 6px 0; font: 400 40px/1 "Yeseva One", serif; background: var(--foil); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 2px 1px rgba(0,0,0,0.4)); }
  .pu-o-frame b i { display: block; font: italic 500 20px "Lora", serif; margin: 2px 0; }
  .pu-in { transform: rotateX(180deg); overflow: hidden; background: radial-gradient(ellipse at 50% 100%, color-mix(in srgb, var(--c-accent) 35%, #fff), var(--c-accent) 50%, color-mix(in srgb, var(--c-accent) 45%, var(--c-ink))); }
  .pu-sun { position: absolute; left: 50%; top: 18px; width: 150px; height: 150px; margin-left: -75px; border-radius: 50%; background: color-mix(in srgb, var(--c-page) 70%, var(--gold-2)); box-shadow: 0 0 40px color-mix(in srgb, var(--gold-2) 60%, transparent); padding: 10px; }
  .pu-sun svg { width: 100%; height: 100%; }
  .pu-stars { position: absolute; inset: 0; background: radial-gradient(circle 1.4px, #fff 90%, transparent) 0 0 / 37px 29px, radial-gradient(circle 1px, #fff 90%, transparent) 14px 11px / 53px 41px; opacity: 0.7; -webkit-mask: linear-gradient(#000, transparent 60%); mask: linear-gradient(#000, transparent 60%); }
  .open .pu-book { transition: transform 1.3s cubic-bezier(.45,0,.25,1); }
  .open .pu-book, .pu-static .pu-book { transform: translateY(70px) rotateX(58deg) scale(1.02); }
  .open .pu-cover { transition: transform 1.2s cubic-bezier(.45,0,.25,1) 0.05s; }
  .open .pu-cover, .pu-static .pu-cover { transform: translateZ(10px) rotateX(96deg); }
  .open .pu-lay { transition: transform 0.95s cubic-bezier(.3,1.35,.5,1) calc(0.4s + var(--k) * 0.13s); }
  .pu-l1 { --k: 0; } .pu-l2 { --k: 1; } .pu-l3 { --k: 2; } .pu-l4 { --k: 3; }
  .open .pu-l1, .pu-static .pu-l1 { transform: translateZ(1px) rotateX(90deg); }
  .open .pu-l2, .pu-static .pu-l2 { transform: translateZ(2px) rotateX(90deg); }
  .open .pu-l3, .pu-static .pu-l3 { transform: translateZ(3px) rotateX(90deg); }
  .open .pu-l4, .pu-static .pu-l4 { transform: translateZ(4px) rotateX(90deg); }
  .fmt-popup.hero2 .pu-scene { margin-top: -70px; height: 420px; }
  .pu-kick { position: absolute; top: 9%; left: 0; right: 0; margin: 0; text-align: center; font: italic 500 19px "Lora", serif; color: var(--c-ink); transition: opacity 0.4s; }
  .pu-kick small { display: block; margin-bottom: 6px; font: 400 13px "Yeseva One", serif; letter-spacing: 0.2em; text-transform: uppercase; color: var(--c-accent2); }
  .open .pu-kick { opacity: 0; }
  .pu-mark { position: absolute; left: 236px; top: 236px; width: 18px; height: 70px; transform-origin: 50% 0; transform: translateZ(11px) rotateX(-70deg); background: linear-gradient(90deg, color-mix(in srgb, var(--c-accent) 70%, #000), var(--c-accent) 40%, color-mix(in srgb, var(--c-accent) 70%, #fff) 60%, color-mix(in srgb, var(--c-accent) 80%, #000)); clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 84%, 0 100%); transition: opacity 0.3s; }
  .open .pu-mark { opacity: 0; }
  .pu-static .pu-mark { display: none; }
  .pu-date { position: relative; margin: 18px 0 0; font: 400 22px "Yeseva One", serif; color: var(--c-ink); }
  .pu-date small { display: block; margin-top: 4px; font: italic 500 15px "Lora", serif; color: var(--c-accent2); }
  .pu-end { position: relative; max-width: 300px; margin: 14px auto 0; font: italic 500 14px/1.4 "Lora", serif; opacity: 0.85; }
  `,
};
