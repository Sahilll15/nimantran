const mark = (d, k) => `<svg class="pc-pm" viewBox="0 0 220 120" aria-hidden="true">
  <defs><path id="pcr${k}" d="M60 60 m-41 0 a41 41 0 1 1 82 0 a41 41 0 1 1 -82 0"/></defs>
  <circle cx="60" cy="60" r="52"/><circle cx="60" cy="60" r="33"/>
  <text class="pc-pm-ring"><textPath href="#pcr${k}" startOffset="0">${d.e(d.city).toUpperCase().slice(0, 16)} * SHAADI P.O. *</textPath></text>
  <text x="60" y="56" class="pc-pm-mid">${d.day} ${d.monthShort.toUpperCase()}</text><text x="60" y="72" class="pc-pm-mid">${d.year}</text>
  <path d="M116 34 q 13 -8 26 0 t 26 0 t 26 0 t 26 0 M116 52 q 13 -8 26 0 t 26 0 t 26 0 t 26 0 M116 70 q 13 -8 26 0 t 26 0 t 26 0 t 26 0 M116 88 q 13 -8 26 0 t 26 0 t 26 0 t 26 0"/>
</svg>`;
const stamps = (d) => `
  <div class="pc-stamps">
    <div class="pc-stamp pc-s1"><div>${d.art.center()}<b>Rs 5</b><small>Shaadi Dak</small></div></div>
    <div class="pc-stamp pc-s2"><div><em>${d.e(d.gi)}<i>&amp;</i>${d.e(d.bi)}</em><b>Rs 2</b><small>India</small></div></div>
  </div>`;
const pin = (d) => `${String(d.day).padStart(2, "0")}${d.mm}${String(d.year).slice(-2)}`.split("").map((c) => `<span>${c}</span>`).join("");
const address = (d, k) => `
  <div class="pc-face pc-addr"><div class="pc-air"><div class="pc-paper">
    <div class="pc-head"><b>Post card</b><span lang="hi">पोस्ट कार्ड</span></div>
    <span class="pc-label">Air mail<i lang="hi">हवाई डाक</i></span>
    ${stamps(d)}${mark(d, k)}
    <p class="pc-corr"><small>Correspondence</small>Message on the other side.<br>Yes, it's that kind of news.</p>
    <div class="pc-to"><small>To</small><p class="pc-name">${d.e(d.guest || "Our favourite person")}</p><p class="pc-line">Wherever the party is,</p><p class="pc-line">close to the dance floor</p><div class="pc-pin"><small>PIN</small>${pin(d)}</div></div>
  </div></div></div>`;
const greet = (d) => {
  const city = d.e(d.city || "the wedding"), n = Math.max(4, (d.city || "the wedding").length);
  return `<div class="pc-greet"><div class="pc-rays"></div><div class="pc-g-art">${d.art.center()}</div><p class="pc-from">Greetings from</p><p class="pc-big" style="font-size:${Math.min(76, Math.floor(282 / (n * 0.6)))}px">${city}</p></div>`;
};
const message = (d) => `
  <div class="pc-face pc-msg"><div class="pc-paper pc-paper2">
    ${greet(d)}
    <div class="pc-write">
      <p>Dear ${d.e(d.guest || "you")},</p>
      <p>Wish you were here. Actually, we insist. ${d.e(d.groom)} and ${d.e(d.bride)} are getting married on ${d.weekday}, ${d.day} ${d.month} ${d.year} at ${d.e(d.venue || d.city)}.</p>
      <p>Pack your dancing shoes and your appetite.</p>
      <p class="pc-sign">Love, ${d.e(d.gi)} &amp; ${d.e(d.bi)}</p>
    </div>
  </div></div>`;

export default {
  id: "postcard",
  fonts: ["Passion One:wght@700", "Alfa Slab One", "Yellowtail", "Special Elite", "Nothing You Could Do"],
  openLabel: "Turn it over",
  openMs: 2300,
  cover: (d) => `<div class="pc-wrap"><span class="pc-shadow"></span><div class="pc-card">${address(d, "a")}${message(d)}</div></div>`,
  hero: (d) => `<div class="pc-hero"><div class="pc-card pc-card-hero">${message(d)}</div></div>`,
  css: `
  .fmt-postcard.cover, .fmt-postcard.hero2 { color: var(--c-ink); background: var(--art-tile), radial-gradient(ellipse at 50% 40%, color-mix(in srgb, var(--c-surface) 50%, #fff), color-mix(in srgb, var(--c-surface) 85%, var(--c-ink)) 140%); }
  .pc-wrap { position: relative; width: 322px; height: 444px; margin-top: -80px; perspective: 1300px; }
  .pc-shadow { position: absolute; inset: 14px 10px -6px; border-radius: 6px; background: color-mix(in srgb, var(--c-ink) 40%, transparent); filter: blur(16px); transform: rotate(-3deg); }
  .pc-card { position: absolute; inset: 0; transform-style: preserve-3d; transform: rotate(-3deg); }
  .pc-face { position: absolute; inset: 0; backface-visibility: hidden; border-radius: 5px; overflow: hidden; }
  .pc-msg { transform: rotateY(180deg); }
  .pc-card-hero .pc-msg { transform: none; position: relative; }
  .open .pc-card { animation: pc-flip 1.5s cubic-bezier(.55,0,.25,1) 0.1s forwards; }
  .open .pc-shadow { animation: pc-sh 1.5s cubic-bezier(.55,0,.25,1) 0.1s forwards; }
  @keyframes pc-flip { 0% { transform: rotate(-3deg); } 30% { transform: translateZ(90px) rotate(-6deg) rotateY(40deg); } 100% { transform: translate(0, 46px) translateZ(70px) rotate(1.5deg) rotateY(180deg); } }
  @keyframes pc-sh { 40% { transform: scale(0.85) translateY(30px); opacity: 0.5; } 100% { transform: rotate(1.5deg) translateY(50px) scale(1.12); opacity: 0.6; } }
  .pc-paper { position: absolute; inset: 0; background: radial-gradient(circle at 18% 82%, rgba(150,100,40,0.13) 0 3px, transparent 4px), radial-gradient(circle at 74% 30%, rgba(150,100,40,0.1) 0 5px, transparent 7px), radial-gradient(circle at 60% 90%, rgba(150,100,40,0.08) 0 9px, transparent 14px), radial-gradient(ellipse at 50% 45%, #f6eedb, #ecdfc2 75%, #dcc9a2);
    box-shadow: inset 0 0 22px rgba(120,80,30,0.28), inset 0 0 2px rgba(80,50,20,0.4); color: #3b2f24; }
  .pc-air { position: absolute; inset: 0; background: repeating-linear-gradient(-45deg, var(--c-accent) 0 12px, #f3ead6 12px 18px, var(--c-accent2) 18px 30px, #f3ead6 30px 36px); }
  .pc-air > .pc-paper { inset: 9px; }
  .pc-head { position: absolute; left: 14px; top: 12px; display: flex; flex-direction: column; }
  .pc-head b { font: 400 20px "Alfa Slab One", serif; letter-spacing: 0.02em; color: #3b2f24; text-transform: uppercase; }
  .pc-head span { font: 400 15px "Rozha One", serif; color: #6b5a47; margin-top: -2px; }
  .pc-label { position: absolute; left: 14px; top: 70px; padding: 4px 9px; background: var(--c-accent); color: #fff; font: 400 11px "Special Elite", monospace; letter-spacing: 0.08em; text-transform: uppercase; border-radius: 2px; transform: rotate(-2deg); box-shadow: 0 1px 2px rgba(0,0,0,0.2); }
  .pc-label i { font: 400 11px "Rozha One", serif; font-style: normal; margin-left: 6px; letter-spacing: 0; }
  .pc-stamps { position: absolute; right: 10px; top: 10px; display: flex; gap: 6px; align-items: flex-start; }
  .pc-stamp { padding: 5px; background: #fbf7ee; filter: drop-shadow(0 1px 1px rgba(0,0,0,0.25));
    -webkit-mask: radial-gradient(circle 3px at 3px 3px, transparent 98%, #000) -3px -3px / 8px 8px; mask: radial-gradient(circle 3px at 3px 3px, transparent 98%, #000) -3px -3px / 8px 8px; }
  .pc-stamp > div { position: relative; width: 54px; height: 66px; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; color: #fff; text-align: center; }
  .pc-s1 > div { background: radial-gradient(circle at 50% 35%, color-mix(in srgb, var(--c-accent) 55%, #fff), var(--c-accent)); }
  .pc-s1 svg { position: absolute; top: 2px; left: 2px; width: 50px; }
  .pc-s2 { margin-top: 14px; transform: rotate(4deg); } .pc-s2 > div { width: 48px; height: 58px; background: linear-gradient(160deg, color-mix(in srgb, var(--c-accent2) 70%, #fff), var(--c-accent2)); justify-content: space-between; padding: 6px 0 4px; }
  .pc-stamp b { position: relative; font: 400 11px "Alfa Slab One", serif; line-height: 1; }
  .pc-stamp small { position: relative; font: 400 7px "Special Elite", monospace; text-transform: uppercase; letter-spacing: 0.08em; padding-bottom: 3px; }
  .pc-stamp em { font: 400 20px/0.9 "Yellowtail", cursive; font-style: normal; } .pc-stamp em i { display: block; font-size: 12px; font-style: normal; }
  .pc-pm { position: absolute; left: 122px; top: 16px; width: 200px; transform: rotate(-11deg); fill: none; stroke: color-mix(in srgb, #1d2a4a 70%, var(--c-ink)); stroke-width: 2.2; opacity: 0.62; mix-blend-mode: multiply; }
  .pc-pm text { fill: color-mix(in srgb, #1d2a4a 70%, var(--c-ink)); stroke: none; font: 400 10.5px "Special Elite", monospace; letter-spacing: 1.1px; }
  .pc-pm .pc-pm-mid { text-anchor: middle; font-size: 13px; }
  .pc-corr { position: absolute; left: 16px; right: 16px; top: 140px; margin: 0; padding-bottom: 12px; border-bottom: 1.5px solid rgba(59,47,36,0.5); font: 400 18px/1.3 "Nothing You Could Do", cursive; color: color-mix(in srgb, var(--c-accent) 55%, #1d2a4a); }
  .pc-corr small, .pc-to small { display: block; font: 400 10px "Special Elite", monospace; letter-spacing: 0.14em; text-transform: uppercase; color: #6b5a47; margin-bottom: 4px; }
  .pc-to { position: absolute; left: 16px; right: 16px; top: 236px; }
  .pc-to p { margin: 0; border-bottom: 1px solid rgba(59,47,36,0.35); font: 400 17px/1.75 "Nothing You Could Do", cursive; color: color-mix(in srgb, var(--c-accent) 55%, #1d2a4a); }
  .pc-to .pc-name { font-size: 30px; line-height: 1.3; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  .pc-pin { display: flex; align-items: center; gap: 3px; margin-top: 14px; }
  .pc-pin small { margin: 0 6px 0 0 !important; }
  .pc-pin span { width: 22px; height: 26px; border: 1px solid rgba(59,47,36,0.5); display: grid; place-items: center; font: 400 15px "Nothing You Could Do", cursive; color: color-mix(in srgb, var(--c-accent) 55%, #1d2a4a); }
  .pc-paper2 { inset: 0; display: flex; flex-direction: column; }
  .pc-greet { position: relative; height: 178px; margin: 10px 10px 0; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; border-radius: 3px;
    background: linear-gradient(color-mix(in srgb, var(--c-accent) 35%, #f6eedb), color-mix(in srgb, var(--c-accent2) 30%, #f6eedb)); box-shadow: inset 0 0 0 3px #f6eedb, inset 0 0 0 4px rgba(59,47,36,0.4); }
  .pc-rays { position: absolute; left: 50%; top: 100%; width: 700px; height: 700px; margin: -350px; background: repeating-conic-gradient(rgba(255,255,255,0.32) 0 6deg, transparent 6deg 12deg); }
  .pc-g-art { position: absolute; left: 50%; top: 50%; width: 260px; transform: translate(-50%, -50%); opacity: 0.25; }
  .pc-from { position: relative; margin: 0 0 -4px; font: 400 32px "Yellowtail", cursive; color: var(--c-accent2); text-shadow: 2px 2px 0 #f6eedb; transform: rotate(-4deg); }
  .pc-big { position: relative; margin: 0; max-width: 100%; font-family: "Passion One", sans-serif; font-weight: 700; line-height: 0.95; text-transform: uppercase; letter-spacing: 0.01em; white-space: nowrap;
    background: var(--art-tile), var(--art-tile), var(--art-tile), linear-gradient(var(--c-accent), color-mix(in srgb, var(--c-accent) 60%, var(--c-accent2))); -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-stroke: 1.5px #fff8ea;
    filter: drop-shadow(1px 1px 0 color-mix(in srgb, var(--c-accent2) 60%, #000)) drop-shadow(1px 1px 0 color-mix(in srgb, var(--c-accent2) 60%, #000)) drop-shadow(1px 1px 0 color-mix(in srgb, var(--c-accent2) 60%, #000)) drop-shadow(1px 1px 0 color-mix(in srgb, var(--c-accent2) 60%, #000)) drop-shadow(2px 3px 2px rgba(0,0,0,0.3)); }
  .pc-write { flex: 1; padding: 12px 20px 14px; background: repeating-linear-gradient(transparent 0 25px, rgba(59,47,36,0.22) 25px 26px); background-position: 0 11px; text-align: left; }
  .pc-write p { margin: 0 0 1px; font: 400 16.5px/26px "Nothing You Could Do", cursive; color: color-mix(in srgb, var(--c-accent) 50%, #1d2a4a); }
  .pc-sign { text-align: right; font-size: 20px !important; }
  .pc-hero { position: relative; width: 324px; }
  .pc-card-hero { position: relative; transform: rotate(-1.5deg); filter: drop-shadow(0 18px 24px color-mix(in srgb, var(--c-ink) 30%, transparent)); }
  .pc-card-hero .pc-paper2 { position: relative; min-height: 470px; }
  .pc-card-hero .pc-greet { height: 190px; }
  `,
};
