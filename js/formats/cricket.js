const tower = (side) => `
  <div class="ck-tower ck-${side}">
    <svg viewBox="0 0 120 260" aria-hidden="true">
      <g stroke="currentColor" stroke-width="2" fill="none" opacity=".75">
        <path d="M52 70 L40 260 M68 70 L80 260"/>
        ${Array.from({ length: 9 }, (_, i) => { const y = 80 + i * 20, w = (y - 70) * 0.063; return `<path d="M${52 - w} ${y} L${68 + w} ${y + 20} M${68 + w} ${y} L${52 - w} ${y + 20}"/>`; }).join("")}
      </g>
      <rect x="10" y="6" width="100" height="62" rx="4" fill="#0d0f12" stroke="currentColor" stroke-width="2"/>
      <g class="ck-lamps">${Array.from({ length: 12 }, (_, i) => `<circle cx="${25 + (i % 4) * 23.3}" cy="${21 + Math.floor(i / 4) * 16}" r="7"/>`).join("")}</g>
    </svg>
    <i class="ck-cone"></i>
  </div>`;

const flip = (from, to) => `<span class="ck-flip"><i class="o">${from}</i><i class="n">${to}</i></span>`;

const board = (d, live) => {
  const n = Math.max(d.groom.length, d.bride.length, 5);
  return `
  <div class="ck-board" style="--n:${n}">
    <div class="ck-head"><span class="ck-led">Shaadi Premier League</span></div>
    <div class="ck-sub"><span class="ck-led">Grand final</span><span class="ck-live"><b></b><span class="ck-led">Live</span></span></div>
    <div class="ck-th"><span>Batting together</span><span>R</span></div>
    <div class="ck-bat ck-row" style="--i:0"><span class="ck-led ck-name">${d.e(d.groom)}</span>${flip(live ? "0" : "1", "1")}<span class="ck-led ck-star">*</span></div>
    <div class="ck-bat ck-row" style="--i:1"><span class="ck-led ck-name">${d.e(d.bride)}</span>${flip(live ? "0" : "1", "1")}<span class="ck-led ck-star">*</span></div>
    <div class="ck-part ck-row" style="--i:2"><small>Partnership</small><span class="ck-led">For life</span></div>
    <div class="ck-stats ck-row" style="--i:3">
      <div><small>Overs</small><b class="ck-led">7 pheras</b></div>
      <div><small>Target</small><b class="ck-led">Forever</b></div>
      <div><small>Req. rate</small><b class="ck-led">1 shaadi</b></div>
    </div>
    <div class="ck-when ck-row" style="--i:4"><span class="ck-led">${d.weekday.slice(0, 3)} ${d.day} ${d.monthShort} ${d.year}</span><span class="ck-led">${d.e(d.time)}</span></div>
    <div class="ck-venue ck-row" style="--i:5"><span class="ck-led">${d.e(d.venue || d.city)}</span></div>
  </div>`;
};

const stadium = (d, live) => `
  <div class="ck-sky"><i class="ck-haze"></i></div>
  ${tower("l")}${tower("r")}
  <div class="ck-stand"><i></i></div>
  <div class="ck-field"></div>
  <div class="ck-wrap">
    <p class="ck-kicker">${live ? `Tonight's fixture, reserved for ${d.e(d.you)}` : `Match day. Pavilion, front row`}</p>
    ${board(d, live)}
    <div class="ck-legs"><i></i><i></i></div>
  </div>
  ${live ? `<div class="ck-flash"></div>` : ""}`;

export default {
  id: "cricket",
  fonts: ["Teko:wght@400;500;600", "Rajdhani:wght@600;700"],
  openLabel: "Lights on",
  openMs: 2500,
  cover: (d) => stadium(d, true),
  hero: (d) => `${stadium(d, false)}<p class="ck-note">Match officials: the ${d.e(d.surnames[0])} and ${d.e(d.surnames[1])} families. Bring your loudest cheer, the umpires are aunties.</p>`,
  css: `
  .fmt-cricket.cover, .fmt-cricket.hero2 { background: radial-gradient(ellipse 120% 60% at 50% 0%, color-mix(in srgb, var(--c-surface) 70%, #0a1020), var(--c-page) 70%); color: var(--c-ink); }
  .fmt-cricket.hero2 { padding-top: 70px; padding-bottom: 40px; justify-content: flex-start; }
  .fmt-cricket .ck-sky { position: absolute; inset: 0; pointer-events: none;
    background: radial-gradient(1px 1px at 20% 12%, #fff9, transparent), radial-gradient(1px 1px at 70% 8%, #fff8, transparent), radial-gradient(1.5px 1.5px at 44% 18%, #fff7, transparent), radial-gradient(1px 1px at 86% 22%, #fff6, transparent), radial-gradient(1px 1px at 8% 30%, #fff5, transparent); }
  .ck-haze { position: absolute; left: -10%; right: -10%; top: 18%; height: 50%; background: radial-gradient(ellipse at 50% 40%, color-mix(in srgb, var(--c-accent) 22%, transparent), transparent 65%); filter: blur(20px); opacity: 0.5; transition: opacity 0.6s 0.4s; }
  .ck-tower { position: absolute; top: -6px; width: 96px; color: color-mix(in srgb, var(--c-ink) 45%, #333); z-index: 1; pointer-events: none; }
  .ck-tower svg { width: 100%; display: block; }
  .ck-l { left: -14px; transform: rotate(-8deg); } .ck-r { right: -14px; transform: rotate(8deg) scaleX(-1); }
  .ck-lamps circle { fill: color-mix(in srgb, var(--c-accent) 55%, #3a2a10); filter: drop-shadow(0 0 3px var(--c-accent)); }
  .ck-cone { position: absolute; left: 0; top: 30px; width: 420px; height: 760px; transform-origin: 48px 0; transform: rotate(-24deg); opacity: 0;
    background: linear-gradient(180deg, rgba(255,250,230,0.55), rgba(255,250,230,0.12) 45%, transparent 85%); clip-path: polygon(8% 0, 18% 0, 100% 100%, 0 100%); filter: blur(10px); mix-blend-mode: screen; }
  .ck-r .ck-cone { transform: rotate(-24deg); }
  .fmt-cricket.hero2 .ck-lamps circle, .fmt-cricket.open .ck-lamps circle { fill: #fffbea; filter: drop-shadow(0 0 6px #fff) drop-shadow(0 0 14px var(--c-accent)); }
  .fmt-cricket.hero2 .ck-cone { opacity: 0.85; }
  .fmt-cricket.hero2 .ck-haze { opacity: 1; }
  .fmt-cricket.open .ck-l .ck-lamps circle { animation: ck-flick 0.7s steps(1) both; }
  .fmt-cricket.open .ck-r .ck-lamps circle { animation: ck-flick 0.7s steps(1) 0.28s both; }
  .fmt-cricket.open .ck-l .ck-cone { animation: ck-cone 0.9s ease-out 0.15s both; }
  .fmt-cricket.open .ck-r .ck-cone { animation: ck-cone 0.9s ease-out 0.43s both; }
  .fmt-cricket.open .ck-haze { opacity: 1; }
  @keyframes ck-flick { 0% { opacity: 0.3; } 15% { opacity: 1; } 25% { opacity: 0.35; } 40% { opacity: 1; } 50% { opacity: 0.6; } 60%, 100% { opacity: 1; } }
  @keyframes ck-cone { 0% { opacity: 0; } 20% { opacity: 0.9; } 30% { opacity: 0.2; } 55%, 100% { opacity: 0.85; } }
  .ck-stand { position: absolute; left: -30%; right: -30%; bottom: 8%; height: 34%; pointer-events: none; border-radius: 50% 50% 0 0 / 40% 40% 0 0; overflow: hidden; filter: brightness(0.55); transition: filter 0.8s 0.5s;
    background: radial-gradient(circle, color-mix(in srgb, var(--c-accent) 55%, transparent) 1px, transparent 1.6px) 0 0 / 13px 9px, radial-gradient(circle, color-mix(in srgb, var(--c-accent2) 50%, transparent) 1.1px, transparent 1.7px) 5px 4px / 19px 9px, radial-gradient(circle, color-mix(in srgb, var(--c-ink) 40%, transparent) 1px, transparent 1.6px) 9px 2px / 29px 9px,
      repeating-linear-gradient(180deg, color-mix(in srgb, var(--c-surface) 55%, #000) 0 7px, #050608 7px 9px); box-shadow: inset 0 18px 30px #000; }
  .ck-stand::before { content: ""; position: absolute; inset: 0; background: linear-gradient(rgba(0,0,0,0.65), transparent 40%, rgba(0,0,0,0.2)); }
  .ck-stand i { position: absolute; inset: 0; background: radial-gradient(1.6px 1.6px at 12% 30%, #fff, transparent), radial-gradient(1.6px 1.6px at 31% 58%, #fff, transparent), radial-gradient(1.6px 1.6px at 57% 38%, #fff, transparent), radial-gradient(1.6px 1.6px at 78% 65%, #fff, transparent), radial-gradient(1.6px 1.6px at 91% 32%, #fff, transparent), radial-gradient(1.6px 1.6px at 44% 80%, #fff, transparent), radial-gradient(1.6px 1.6px at 66% 22%, #fff, transparent), radial-gradient(1.6px 1.6px at 20% 76%, #fff, transparent); animation: ck-twinkle 1.6s ease-in-out infinite alternate; }
  @keyframes ck-twinkle { from { opacity: 0.2; } to { opacity: 1; } }
  .ck-field { position: absolute; left: -25%; right: -25%; bottom: -4%; height: 15%; border-radius: 50% 50% 0 0 / 70% 70% 0 0; pointer-events: none; filter: brightness(0.5); transition: filter 0.8s 0.5s;
    background: linear-gradient(transparent 0 40%, rgba(0,0,0,0.35)), linear-gradient(90deg, transparent 47%, color-mix(in srgb, #c9b27a 60%, var(--c-page)) 47% 53%, transparent 53%), repeating-linear-gradient(90deg, #2e6b34 0 26px, #357a3b 26px 52px); box-shadow: 0 -2px 0 #fff3, 0 -20px 50px color-mix(in srgb, #6fd46f 20%, transparent); }
  .fmt-cricket.open .ck-stand, .fmt-cricket.hero2 .ck-stand { filter: none; }
  .fmt-cricket.open .ck-field, .fmt-cricket.hero2 .ck-field { filter: brightness(1.05); }
  .ck-wrap { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; }
  .fmt-cricket.cover .ck-wrap { margin-top: -96px; }
  .ck-kicker { margin: 0 0 12px; font: 600 15px "Rajdhani", sans-serif; letter-spacing: 0.08em; text-transform: uppercase; color: var(--c-ink); opacity: 0.85; text-shadow: 0 2px 10px #000; max-width: 300px; text-align: center; }
  .ck-board { --dot: 2.6px; position: relative; width: 334px; padding: 12px 14px 12px; border-radius: 6px; text-align: left; font-family: "Teko", sans-serif;
    background: radial-gradient(circle, rgba(255,255,255,0.07) 0.8px, transparent 1.15px) 0 0 / var(--dot) var(--dot), linear-gradient(#0b0d10, #050607);
    box-shadow: 0 0 0 3px #22262c, 0 0 0 7px #3a4048, 0 0 0 8px #15181c, 0 24px 50px rgba(0,0,0,0.75), inset 0 0 30px rgba(0,0,0,0.9); }
  .ck-led { color: var(--led, var(--c-ink)); -webkit-mask: radial-gradient(circle, #000 0.95px, transparent 1.2px) 0 0 / var(--dot) var(--dot); mask: radial-gradient(circle, #000 0.95px, transparent 1.2px) 0 0 / var(--dot) var(--dot); text-shadow: 0 0 6px var(--led, var(--c-ink)); }
  .ck-board > div { filter: drop-shadow(0 0 5px color-mix(in srgb, var(--led, var(--c-ink)) 60%, transparent)); }
  .ck-head { --led: var(--c-accent); text-align: center; font: 600 31px/1 "Teko", sans-serif; text-transform: uppercase; letter-spacing: 0.04em; padding: 2px 0 6px; border-bottom: 2px solid color-mix(in srgb, var(--c-accent) 35%, transparent); }
  .ck-sub { --led: var(--c-ink); display: flex; justify-content: space-between; align-items: center; font: 500 19px/1 "Teko", sans-serif; text-transform: uppercase; letter-spacing: 0.12em; padding: 7px 2px 2px; }
  .ck-live { display: inline-flex; align-items: center; gap: 6px; --led: #ff4b3e; }
  .ck-live b { width: 9px; height: 9px; border-radius: 50%; background: #ff4b3e; box-shadow: 0 0 8px #ff4b3e; animation: ck-blink 1.2s steps(2) infinite; }
  @keyframes ck-blink { 50% { opacity: 0.2; } }
  .ck-th { display: grid; grid-template-columns: 1fr 78px; font: 700 12px "Rajdhani", sans-serif; letter-spacing: 0.14em; text-transform: uppercase; color: color-mix(in srgb, var(--c-ink) 55%, transparent); padding: 8px 2px 2px; filter: none !important; }
  .ck-th span:last-child { text-align: center; }
  .ck-bat { --led: color-mix(in srgb, var(--c-ink) 85%, var(--c-accent2)); display: grid; grid-template-columns: 1fr 44px 28px; align-items: center; gap: 4px; padding: 3px 2px; }
  .ck-name { font: 600 min(40px, calc(300px / var(--n))) / 1 "Teko", sans-serif; text-transform: uppercase; letter-spacing: 0.06em; white-space: nowrap; overflow: hidden; }
  .ck-star { --led: var(--c-accent2); font: 700 38px/1 "Rajdhani", sans-serif; height: 30px; align-self: start; margin-top: 2px; }
  .ck-flip { position: relative; width: 40px; height: 46px; perspective: 160px; font: 600 40px/50px "Teko", sans-serif; text-align: center; color: #f4f1e8; }
  .ck-flip i { position: absolute; inset: 0; border-radius: 4px; font-style: normal; backface-visibility: hidden; background: linear-gradient(#24282e 0 49%, #0b0c0e 49% 51%, #1c1f24 51%); box-shadow: inset 0 1px 0 rgba(255,255,255,0.12), 0 2px 4px #000; transform-origin: 50% 50%; }
  .ck-flip .n { transform: rotateX(-180deg); }
  .fmt-cricket.hero2 .ck-flip .o { display: none; } .fmt-cricket.hero2 .ck-flip .n { transform: none; }
  .ck-part { --led: var(--c-accent); display: flex; align-items: baseline; justify-content: space-between; margin-top: 8px; padding: 6px 2px 4px; border-top: 1px solid rgba(255,255,255,0.1); font: 600 34px/1 "Teko", sans-serif; text-transform: uppercase; }
  .ck-part small, .ck-stats small { font: 700 12px "Rajdhani", sans-serif; letter-spacing: 0.14em; text-transform: uppercase; color: color-mix(in srgb, var(--c-ink) 55%, transparent); }
  .ck-stats { --led: var(--c-ink); display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; padding: 4px 2px 8px; border-bottom: 1px solid rgba(255,255,255,0.1); }
  .ck-stats small { display: block; }
  .ck-stats b { font: 500 23px/1 "Teko", sans-serif; text-transform: uppercase; display: block; }
  .ck-when { --led: color-mix(in srgb, var(--c-accent2) 70%, var(--c-ink)); display: flex; justify-content: space-between; font: 500 25px/1 "Teko", sans-serif; text-transform: uppercase; padding: 8px 2px 0; letter-spacing: 0.04em; }
  .ck-venue { --led: var(--c-ink); font: 500 20px/1.05 "Teko", sans-serif; text-transform: uppercase; letter-spacing: 0.06em; padding: 4px 2px 0; opacity: 0.9; }
  .ck-legs { display: flex; justify-content: space-between; width: 230px; height: 40px; }
  .ck-legs i { width: 12px; background: linear-gradient(90deg, #15181c, #4a515a, #15181c); }
  .fmt-cricket.cover .ck-row { opacity: 0.2; }
  .fmt-cricket.cover .ck-flip .n { opacity: 0; }
  .fmt-cricket.open .ck-row { animation: ck-row 0.5s steps(1) calc(0.55s + var(--i) * 0.13s) both; }
  @keyframes ck-row { 0% { opacity: 0.2; } 20% { opacity: 1; } 40% { opacity: 0.3; } 60%, 100% { opacity: 1; } }
  .fmt-cricket.open .ck-flip .o { animation: ck-fo 0.26s ease-in calc(1.1s + var(--i) * 0.22s) both; }
  .fmt-cricket.open .ck-flip .n { animation: ck-fn 0.34s cubic-bezier(.2,.8,.3,1.3) calc(1.36s + var(--i) * 0.22s) both; }
  @keyframes ck-fo { to { transform: rotateX(90deg); } }
  @keyframes ck-fn { from { opacity: 1; transform: rotateX(-90deg); } to { opacity: 1; transform: none; } }
  .ck-flash { position: absolute; inset: 0; z-index: 4; background: radial-gradient(circle at 50% 10%, #fffbe6, transparent 70%); opacity: 0; pointer-events: none; }
  .fmt-cricket.open .ck-flash { animation: ck-flash 0.9s ease-out 0.15s; }
  @keyframes ck-flash { 15% { opacity: 0.55; } 30% { opacity: 0.1; } 45% { opacity: 0.4; } 100% { opacity: 0; } }
  .fmt-cricket.open .ck-wrap { animation: ck-zoom 1s cubic-bezier(.6,0,.3,1) 1.9s both; }
  @keyframes ck-zoom { to { transform: scale(1.08); } }
  .ck-note { position: relative; z-index: 2; max-width: 320px; margin: 0; font: 600 17px/1.3 "Rajdhani", sans-serif; color: var(--c-ink); text-shadow: 0 2px 8px #000; }
  `,
};
