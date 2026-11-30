const bird = `<svg class="pr-bird" viewBox="0 0 80 124" aria-hidden="true">
  <defs><linearGradient id="pr-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ed957"/><stop offset="1" stop-color="#2f9a3e"/></linearGradient></defs>
  <path d="M30 76 C 22 92 12 108 6 122 C 14 116 26 102 38 84 Z" fill="#2c7f6a"/>
  <path d="M33 80 C 28 96 22 110 18 122 C 24 114 32 100 40 84 Z" fill="#3e9c55"/>
  <ellipse cx="40" cy="60" rx="17" ry="27" transform="rotate(-16 40 60)" fill="url(#pr-g)"/>
  <path d="M30 46 C 22 60 24 78 34 86 C 38 72 40 58 38 46 Z" fill="#2b8a3c"/>
  <path d="M28 60 Q 32 64 30 70 M30 52 Q 34 56 32 62 M32 68 Q 35 72 33 78" stroke="#1f6a2c" stroke-width="1.2" fill="none"/>
  <circle cx="52" cy="28" r="15" fill="#6fd04f"/>
  <path d="M40 38 Q 52 46 64 36" stroke="#1b1b1b" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M41 41 Q 52 49 63 39" stroke="#f08aa8" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <path class="pr-beak" d="M62 20 C 72 20 76 28 72 36 C 70 32 66 30 62 31 Z" fill="#d8262b"/>
  <path d="M62 31 C 66 31 69 33 70 36 C 66 37 63 35 62 33 Z" fill="#3a1a1a"/>
  <circle cx="57" cy="25" r="4" fill="#fff4c8"/><circle cx="58" cy="25" r="2.2" fill="#111"/>
  <path d="M36 86 L34 94 M40 87 L42 95 M31 94 H38 M39 95 H46" stroke="#8a8a8a" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`;

const cage = `<div class="pr-cage">
  <svg class="pr-back" viewBox="0 0 180 230" aria-hidden="true"><path d="M14 90 Q 14 18 90 14 Q 166 18 166 90 V210 H14 Z" fill="color-mix(in srgb, var(--c-surface) 70%, #fff)" opacity=".55"/>
    <path d="M40 140 H140" stroke="#8a6a3a" stroke-width="5" stroke-linecap="round"/></svg>
  ${bird.replace('class="pr-bird"', 'class="pr-bird pr-in"')}
  <svg class="pr-front" viewBox="0 0 180 230" aria-hidden="true">
    <g fill="none" stroke="var(--c-detail)" stroke-width="2.6">
      ${[22, 38, 54, 70, 110, 126, 142, 158].map((x) => `<path d="M${x} ${x < 90 ? 90 - (90 - x) * 0.2 : 90 - (x - 90) * 0.2} Q ${x} ${40} 90 14 M${x} 92 V208"/>`).join("")}
      <path d="M90 14 V170 M14 92 V208 M166 92 V208" />
      <path d="M14 92 Q 14 18 90 14 Q 166 18 166 92" stroke-width="4"/>
      <path d="M14 92 H166 M14 150 H72 M108 150 H166" stroke-width="3.4"/>
    </g>
    <path d="M90 2 a8 8 0 1 1 0.1 0" fill="none" stroke="var(--c-detail)" stroke-width="3"/>
    <rect x="6" y="204" width="168" height="14" rx="4" fill="#8a5a30"/><rect x="2" y="214" width="176" height="10" rx="3" fill="#6b421f"/>
  </svg>
  <svg class="pr-door" viewBox="0 0 36 58" aria-hidden="true"><g fill="none" stroke="var(--c-detail)" stroke-width="2.6"><rect x="2" y="2" width="32" height="54"/><path d="M12 2 V56 M24 2 V56"/></g></svg>
  </div>`;

const front = (d) => `
  <div class="pr-face pr-front-face">
    <p class="pr-says">Mitthu says</p>
    <div class="pr-art">${d.art.center()}</div>
    <p class="pr-n">${d.e(d.groom)}</p><p class="pr-weds">weds</p><p class="pr-n">${d.e(d.bride)}</p>
    <p class="pr-fate">Your future: one wedding, too much food and some very brave dancing.</p>
    <p class="pr-when">${d.weekday.slice(0, 3)}, ${d.day} ${d.month} ${d.year}, ${d.e(d.time)}<br>${d.e(d.venue || d.city)}</p>
  </div>`;
const back = `<div class="pr-face pr-back-face"><span>?</span></div>`;

export default {
  id: "parrot",
  fonts: ["Rozha One", "Laila:wght@500;600;700"],
  openLabel: "Ask Mitthu",
  openMs: 2900,
  cover: (d) => `
    <div class="pr-mat"></div>
    <div class="pr-stage">
      <div class="pr-sign"><b>Mitthu's fortunes</b><span>Free today for ${d.e(d.you)}</span></div>
      ${cage}
      <div class="pr-row">${Array.from({ length: 7 }, (_, i) => `<div class="pr-env" style="--k:${i - 3}">${back}</div>`).join("")}</div>
      ${bird.replace('class="pr-bird"', 'class="pr-bird pr-out"')}
      <div class="pr-pick"><div class="pr-flip">${back}${front(d)}</div></div>
    </div>`,
  hero: (d) => `
    <div class="pr-mat"></div>
    <div class="pr-hero">
      <p class="pr-kick">Mitthu has spoken</p>
      <div class="pr-big"><div class="pr-flip">${front(d)}</div>${bird.replace('class="pr-bird"', 'class="pr-bird pr-perch"')}</div>
    </div>`,
  css: `
  .fmt-parrot.cover, .fmt-parrot.hero2 { color: var(--c-ink); background: var(--art-tile), linear-gradient(180deg, color-mix(in srgb, var(--c-surface) 60%, #fff), var(--c-page) 50%); }
  .fmt-parrot.hero2 { padding: 64px 0 40px; }
  .pr-mat { position: absolute; left: -10%; right: -10%; bottom: -6%; height: 46%; pointer-events: none; transform: perspective(500px) rotateX(28deg); transform-origin: 50% 100%;
    background: linear-gradient(transparent 0 14px, color-mix(in srgb, var(--c-accent) 85%, #000) 14px 20px, var(--c-accent2) 20px 34px, color-mix(in srgb, var(--c-accent) 85%, #000) 34px 40px, transparent 40px),
      repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0 3px, transparent 3px 6px), var(--art-tile), radial-gradient(ellipse at 50% 0, color-mix(in srgb, var(--c-accent2) 85%, #fff), color-mix(in srgb, var(--c-accent2) 75%, #2a0505)); box-shadow: 0 -10px 30px rgba(0,0,0,0.12); }
  .fmt-parrot.hero2 .pr-mat { height: 40%; }
  .pr-stage { position: relative; width: 390px; height: 600px; flex: none; margin-top: -40px; }
  .pr-sign { position: absolute; left: 50%; top: 14px; transform: translateX(-50%) rotate(-2deg); padding: 8px 20px 6px; text-align: center; white-space: nowrap; border-radius: 4px;
    background: repeating-linear-gradient(180deg, transparent 0 13px, rgba(0,0,0,0.06) 13px 14px), color-mix(in srgb, #e8c98f 70%, var(--c-surface)); box-shadow: 0 0 0 3px #7a4f25, 0 8px 14px rgba(0,0,0,0.2); }
  .pr-sign b { display: block; font: 400 26px/1 "Rozha One", serif; color: var(--c-accent2); }
  .pr-sign span { font: 600 13px "Laila", serif; letter-spacing: 0.04em; }
  .pr-cage { position: absolute; left: 105px; top: 92px; width: 180px; height: 230px; filter: drop-shadow(0 14px 12px rgba(0,0,0,0.25)); }
  .pr-cage > svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  .pr-door { position: absolute !important; left: 72px !important; top: 150px !important; right: auto !important; bottom: auto !important; width: 36px !important; height: 58px !important; transform-origin: 0 50%; }
  .pr-bird { position: absolute; width: 62px; }
  .pr-in { left: 66px; top: 70px; width: 54px; }
  .pr-out { left: 171px; top: 162px; width: 54px; opacity: 0; }
  .pr-row { position: absolute; left: 0; right: 0; top: 400px; height: 120px; }
  .pr-env { position: absolute; left: 172px; top: 0; width: 46px; height: 66px; transform: translate(calc(var(--k) * 42px), calc(var(--k) * var(--k) * 2.5px)) rotate(calc(var(--k) * 7deg)); transform-origin: 50% 120%; filter: drop-shadow(0 3px 3px rgba(0,0,0,0.3)); }
  .pr-face { position: absolute; inset: 0; border-radius: 4px; backface-visibility: hidden; overflow: hidden; }
  .pr-back-face { display: grid; place-items: center; background: var(--art-tile), radial-gradient(circle, color-mix(in srgb, var(--c-accent) 30%, #fff8e8), #fff1d2); box-shadow: inset 0 0 0 3px var(--c-accent2), inset 0 0 0 5px #fff8e8, inset 0 0 0 6px var(--c-accent2); }
  .pr-back-face span { font: 400 30px/1 "Rozha One", serif; color: var(--c-accent2); }
  .pr-pick { position: absolute; left: 75px; top: 140px; width: 240px; height: 340px; transform: translate(0, 123px) scale(0.192); perspective: 900px; z-index: 3; }
  .pr-pick .pr-back-face span { font-size: 150px; }
  .pr-pick .pr-back-face { box-shadow: inset 0 0 0 14px var(--c-accent2), inset 0 0 0 24px #fff8e8, inset 0 0 0 28px var(--c-accent2); }
  .pr-flip { position: absolute; inset: 0; transform-style: preserve-3d; }
  .pr-front-face { transform: rotateY(180deg); padding: 18px 16px 14px; text-align: center; color: #2a1d12; display: flex; flex-direction: column; align-items: center;
    background: radial-gradient(ellipse at 50% 30%, #fffdf6, #f8ecd2); box-shadow: inset 0 0 0 5px var(--c-accent2), inset 0 0 0 9px #fffaf0, inset 0 0 0 10px var(--c-accent); }
  .pr-front-face p { margin: 0; position: relative; }
  .pr-says { font: 700 12px "Laila", serif; letter-spacing: 0.22em; text-transform: uppercase; color: var(--c-accent2); margin-top: 4px !important; }
  .pr-art { width: 64px; height: 64px; margin: 4px 0 2px; }
  .pr-art svg { width: 100%; height: 100%; }
  .pr-n { font: 400 clamp(30px, 10vw, 40px)/1 "Rozha One", serif; color: #2a1d12; }
  .pr-weds { font: 600 14px/1.4 "Laila", serif; font-style: italic; color: var(--c-accent2); }
  .pr-fate { font: 500 13px/1.3 "Laila", serif; margin: 8px 0 6px !important; max-width: 190px; }
  .pr-when { font: 700 12px/1.35 "Laila", serif; padding-top: 6px; border-top: 1px solid color-mix(in srgb, var(--c-accent2) 50%, transparent); }
  .fmt-parrot.open .pr-door { animation: pr-door 0.35s ease-out forwards; }
  @keyframes pr-door { to { transform: perspective(200px) rotateY(-80deg); } }
  .fmt-parrot.open .pr-in { animation: pr-hop-in 0.38s ease-in 0.25s forwards; }
  @keyframes pr-hop-in { 40% { transform: translate(4px, -12px); } 99% { opacity: 1; transform: translate(10px, 80px); } 100% { opacity: 0; transform: translate(10px, 80px); } }
  .fmt-parrot.open .pr-out { animation: pr-hop 1.4s linear 0.62s forwards; }
  @keyframes pr-hop {
    0% { opacity: 1; transform: translate(10px, 80px); } 20% { transform: translate(-22px, 140px) rotate(-6deg); } 32% { transform: translate(-40px, 184px); }
    44% { transform: translate(-34px, 194px) rotate(30deg); } 56% { transform: translate(-40px, 182px) rotate(-4deg); } 76% { transform: translate(40px, 136px) rotate(6deg); }
    100% { opacity: 1; transform: translate(112px, 186px); } }
  .fmt-parrot.open .pr-pick { animation: pr-pick 1.3s cubic-bezier(.5,0,.25,1) 1.3s forwards; }
  @keyframes pr-pick { 0% { transform: translate(0, 123px) scale(0.192); } 22% { transform: translate(6px, 96px) scale(0.2) rotate(10deg); } 100% { transform: translate(0, -20px) scale(1); } }
  .fmt-parrot.open .pr-pick .pr-flip { animation: pr-turn 0.8s cubic-bezier(.5,0,.3,1) 1.75s forwards; }
  @keyframes pr-turn { to { transform: rotateY(180deg); } }
  .fmt-parrot.open .pr-env[style*="--k:0"] { opacity: 0; }
  .fmt-parrot.open .pr-sign, .fmt-parrot.open .pr-cage { transition: opacity 0.5s 1.6s; opacity: 0.35; }
  .pr-hero { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; }
  .pr-kick { margin: 0 0 84px; font: 400 26px "Rozha One", serif; color: var(--c-accent2); }
  .pr-big { position: relative; width: 260px; height: 372px; transform: rotate(-2deg); filter: drop-shadow(0 18px 22px rgba(0,0,0,0.25)); }
  .pr-big .pr-flip { transform: none; } .pr-big .pr-front-face { transform: none; padding: 22px 18px 16px; }
  .pr-big .pr-fate { font-size: 14px; max-width: 210px; } .pr-big .pr-when { font-size: 13px; }
  .pr-perch { position: absolute; right: 22px; top: -80px; width: 66px; transform: rotate(4deg); }
  `,
};
