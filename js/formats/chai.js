const filt = (id) => `<svg class="ch-defs" aria-hidden="true" width="0" height="0"><filter id="${id}" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -2.4 1.75" result="m"/>
  <feComposite in="SourceGraphic" in2="m" operator="in" result="t"/>
  <feDisplacementMap in="t" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`;

const glass = (cls) => `<div class="ch-glass ${cls}"><i class="ch-steam"><b></b><b></b><b></b></i><span class="ch-tea"></span></div>`;

const doodles = `
  <svg class="ch-doo ch-cup" viewBox="0 0 60 60" aria-hidden="true"><path d="M14 22 L18 52 L40 52 L44 22 Z M44 28 Q 54 30 50 40 Q 47 44 42 43 M22 16 Q 18 10 23 5 M30 16 Q 26 10 31 4 M38 16 Q 34 10 39 5"/></svg>
  <svg class="ch-doo ch-star" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4 L24 16 L37 16 L26 24 L30 37 L20 29 L10 37 L14 24 L3 16 L16 16 Z"/></svg>
  <svg class="ch-doo ch-heart" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 34 C 4 22 4 8 13 7 C 18 6 20 12 20 13 C 21 9 24 5 29 7 C 37 10 34 24 20 34"/></svg>`;

const special = (d, id) => `
  <div class="ch-b" style="filter:url(#${id})">
    <p class="ch-w ch-tag" style="--i:0">Today's special</p>
    <div class="ch-names">
      <svg class="ch-ring" viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true"><path d="M150 8 C 250 6 292 30 290 60 C 288 96 220 114 140 112 C 60 110 10 92 12 58 C 14 28 70 10 160 12 C 200 13 230 18 252 26"/></svg>
      <p class="ch-w ch-n" style="--i:1;--n:${d.groom.length + d.bride.length + 5}">${d.e(d.groom)} &amp; ${d.e(d.bride)}'s</p>
      <p class="ch-w ch-wed" style="--i:2">wedding</p>
    </div>
    <p class="ch-w ch-when" style="--i:3">${d.weekday}, ${d.day} ${d.month} ${d.year}, ${d.e(d.time)}</p>
    <p class="ch-w ch-where" style="--i:4">${d.e(d.venue || d.city)}</p>
    <p class="ch-w ch-price" style="--i:5">Price: your presence. Refills: free.</p>
  </div>`;

const board = (d, live, id) => `
  <div class="ch-board">
    <i class="ch-nail"></i><i class="ch-string"></i>
    <div class="ch-slate">
      ${doodles}
      ${live ? `<div class="ch-a" style="filter:url(#${id})">
        <p class="ch-title">Shaadi Tapri</p>
        <p class="ch-sub">est. today, open till the vidaai</p>
        <ul class="ch-menu">
          <li><span>Cutting chai</span><i></i><b>10</b></li>
          <li><span>Adrak elaichi</span><i></i><b>15</b></li>
          <li><span>Bun maska</span><i></i><b>20</b></li>
          <li><span>Fresh gossip</span><i></i><b>free</b></li>
        </ul>
        <p class="ch-hint">Today's special:<br><s>ask ${d.e(d.guest || "the chaiwala")}</s> wipe to see</p>
      </div><i class="ch-smear"></i>` : ""}
      ${special(d, id)}
      ${live ? `<div class="ch-duster"><i></i></div>` : ""}
    </div>
  </div>`;

const stall = (d, live) => {
  const id = live ? "chChalkC" : "chChalkH";
  return `${filt(id)}
  <div class="ch-awning"></div>
  <div class="ch-wrap">
    ${board(d, live, id)}
    <div class="ch-counter">${glass("g1")}${glass("g2")}${glass("g3")}</div>
  </div>`;
};

export default {
  id: "chai",
  fonts: ["Kalam:wght@300;400;700", "Caveat:wght@600;700"],
  openLabel: "Wipe the board",
  openMs: 2700,
  cover: (d) => stall(d, true),
  hero: (d) => `${stall(d, false)}<p class="ch-note">Two cutting chais are already poured, ${d.e(d.guest || "dost")}. One is for you. Come before it gets cold.</p>`,
  css: `
  .fmt-chai { --chalk: #f3efe6; --slate: color-mix(in srgb, var(--c-surface) 30%, #1f2b26); }
  .fmt-chai.cover, .fmt-chai.hero2 { color: var(--c-ink); background: radial-gradient(ellipse 80% 45% at 50% 8%, color-mix(in srgb, var(--c-accent) 26%, transparent), transparent 70%), linear-gradient(180deg, color-mix(in srgb, var(--c-page) 70%, #2a1a10), var(--c-page)); }
  .fmt-chai.hero2 { padding-top: 70px; }
  .ch-defs { position: absolute; width: 0; height: 0; }
  .ch-awning { position: absolute; left: -10px; right: -10px; top: 0; height: 46px; z-index: 3; pointer-events: none;
    background: radial-gradient(circle at 50% 0, transparent 13px, transparent 0) 0 100% / 30px 14px repeat-x, repeating-linear-gradient(90deg, var(--c-accent2) 0 30px, color-mix(in srgb, var(--c-accent2) 30%, #111) 30px 60px);
    -webkit-mask: radial-gradient(circle at 15px 100%, transparent 14px, #000 14.5px) 0 0 / 30px 100%; mask: radial-gradient(circle at 15px 100%, transparent 14px, #000 14.5px) 0 0 / 30px 100%; box-shadow: 0 6px 14px rgba(0,0,0,0.5); }
  .ch-awning::after { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(90deg, rgba(255,255,255,0.12) 0 2px, transparent 2px 10px), linear-gradient(rgba(255,255,255,0.15), rgba(0,0,0,0.3)); }
  .ch-wrap { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; }
  .fmt-chai.cover .ch-wrap { margin-top: -40px; }
  .ch-board { position: relative; width: 340px; padding: 12px; border-radius: 6px; transform: rotate(-1.2deg);
    background: linear-gradient(90deg, rgba(0,0,0,0.25), transparent 8% 92%, rgba(0,0,0,0.25)), repeating-linear-gradient(90deg, #7a4a24 0 3px, #6b3f1d 3px 7px, #83532b 7px 9px), #74461f;
    box-shadow: 0 2px 0 #4a2a10, 0 26px 40px rgba(0,0,0,0.6), inset 0 0 0 1px rgba(255,255,255,0.12), inset 0 2px 2px rgba(255,255,255,0.2); }
  .ch-nail { position: absolute; left: 50%; top: -58px; width: 10px; height: 10px; margin-left: -5px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #ddd, #555); }
  .ch-string { position: absolute; left: 22%; right: 22%; top: -54px; height: 58px; pointer-events: none; background: linear-gradient(to top right, transparent calc(50% - 1px), #c8b28a 50%, transparent calc(50% + 1px)) left / 50% 100% no-repeat, linear-gradient(to top left, transparent calc(50% - 1px), #c8b28a 50%, transparent calc(50% + 1px)) right / 50% 100% no-repeat; }
  .ch-slate { position: relative; min-height: 344px; display: grid; border-radius: 3px; overflow: hidden; color: var(--chalk); text-align: center; font-family: "Kalam", cursive;
    background: radial-gradient(ellipse 60% 30% at 30% 25%, rgba(255,255,255,0.07), transparent), radial-gradient(ellipse 50% 25% at 70% 70%, rgba(255,255,255,0.06), transparent), radial-gradient(ellipse 100% 80% at 50% 50%, transparent 60%, rgba(0,0,0,0.35)), var(--slate);
    box-shadow: inset 0 0 0 2px rgba(0,0,0,0.4), inset 0 3px 8px rgba(0,0,0,0.5); }
  .ch-slate::before { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: 0.35; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .5 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E"); mix-blend-mode: overlay; }
  .ch-slate p { margin: 0; }
  .ch-doo { position: absolute; fill: none; stroke: var(--chalk); stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; opacity: 0.7; }
  .ch-cup { left: 14px; bottom: 12px; width: 44px; stroke: var(--c-accent); }
  .ch-star { right: 16px; top: 14px; width: 26px; stroke: var(--c-accent); transform: rotate(12deg); }
  .ch-heart { right: 18px; bottom: 16px; width: 30px; stroke: var(--c-accent2); }
  .ch-a, .ch-b { position: absolute; inset: 0; padding: 10px 22px 44px; display: flex; flex-direction: column; align-items: center; justify-content: center; }
  .ch-b { position: relative; inset: auto; min-height: 344px; padding: 22px 18px 48px; }
  .ch-title { font: 700 38px/1 "Kalam", cursive; transform: rotate(-2deg); color: var(--c-accent); }
  .ch-sub { font: 300 15px "Kalam", cursive; opacity: 0.8; margin-top: 4px !important; }
  .ch-menu { list-style: none; margin: 14px 0 10px; padding: 0; width: 100%; }
  .ch-menu li { display: flex; align-items: baseline; gap: 6px; font: 400 21px/1.45 "Kalam", cursive; }
  .ch-menu i { flex: 1; border-bottom: 2px dotted color-mix(in srgb, var(--chalk) 50%, transparent); transform: translateY(-5px); }
  .ch-menu b { font-weight: 700; color: var(--c-accent); }
  .ch-hint { font: 600 23px/1.1 "Caveat", cursive; color: color-mix(in srgb, var(--c-accent2) 65%, var(--chalk)); }
  .ch-hint s { text-decoration-thickness: 2px; opacity: 0.8; }
  .ch-tag { font: 700 30px/1 "Caveat", cursive; color: var(--c-accent); text-decoration: underline wavy color-mix(in srgb, var(--c-accent) 60%, transparent); text-underline-offset: 6px; }
  .ch-names { position: relative; margin: 14px 0 8px; padding: 14px 10px 12px; }
  .ch-ring { position: absolute; inset: -2px -14px; width: calc(100% + 28px); height: calc(100% + 4px); fill: none; stroke: color-mix(in srgb, var(--c-accent2) 75%, var(--chalk)); stroke-width: 2.6; stroke-linecap: round; opacity: 0.85; }
  .ch-n { font: 700 min(34px, calc(560px / var(--n)))/1.1 "Kalam", cursive; white-space: nowrap; }
  .ch-wed { font: 400 30px/1 "Kalam", cursive; }
  .ch-when { font: 400 18px/1.3 "Kalam", cursive; margin-top: 6px !important; }
  .ch-where { font: 300 17px/1.3 "Kalam", cursive; opacity: 0.9; }
  .ch-price { margin-top: 10px !important; font: 700 22px/1.1 "Caveat", cursive; color: color-mix(in srgb, var(--c-accent2) 65%, var(--chalk)); white-space: nowrap; }
  .ch-smear { position: absolute; inset: 0; opacity: 0; pointer-events: none; background: repeating-linear-gradient(100deg, transparent 0 18px, rgba(255,255,255,0.05) 18px 40px, transparent 40px 60px), rgba(255,255,255,0.035); }
  .ch-duster { position: absolute; left: 0; top: 0; z-index: 4; opacity: 0; pointer-events: none; }
  .ch-duster i { display: block; width: 92px; height: 40px; border-radius: 6px; transform: rotate(-14deg); background: linear-gradient(#a86e3a, #7a4a20 60%, transparent 60%), linear-gradient(transparent 60%, #6d6a66 60%, #4e4b48); box-shadow: 0 12px 18px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.3); }
  .fmt-chai.cover .ch-b .ch-w { clip-path: inset(0 100% 0 0); }
  .fmt-chai.open .ch-a { -webkit-mask: linear-gradient(90deg, transparent 40%, #000 60%) 100% 0 / 260% 100% no-repeat; mask: linear-gradient(90deg, transparent 40%, #000 60%) 100% 0 / 260% 100% no-repeat; animation: ch-wipe 1.05s linear 0.15s forwards; }
  .fmt-chai.open .ch-smear { -webkit-mask: linear-gradient(90deg, #000 40%, transparent 60%) 100% 0 / 260% 100% no-repeat; mask: linear-gradient(90deg, #000 40%, transparent 60%) 100% 0 / 260% 100% no-repeat; opacity: 1; animation: ch-wipe 1.05s linear 0.15s forwards; }
  @keyframes ch-wipe { to { -webkit-mask-position: 0 0; mask-position: 0 0; } }
  .fmt-chai.open .ch-duster { animation: ch-dx 1.15s linear 0.1s both; }
  .fmt-chai.open .ch-duster i { animation: ch-dy 0.23s ease-in-out 0.1s 5 alternate both; }
  @keyframes ch-dx { 0% { opacity: 1; transform: translate(-90px, 40px); } 92% { opacity: 1; transform: translate(330px, 60px); } 100% { opacity: 0; transform: translate(380px, 60px); } }
  @keyframes ch-dy { from { translate: 0 10px; } to { translate: 0 250px; } }
  .fmt-chai.open .ch-b .ch-w { animation: ch-write 0.42s linear calc(1.15s + var(--i) * 0.2s) forwards; }
  @keyframes ch-write { to { clip-path: inset(0 -5% 0 0); } }
  .fmt-chai.cover .ch-ring { stroke-dasharray: 900; stroke-dashoffset: 900; }
  .fmt-chai.open .ch-ring { animation: ch-ring 0.6s ease-out 1.75s forwards; }
  @keyframes ch-ring { to { stroke-dashoffset: 0; } }
  .ch-counter { position: relative; width: 390px; height: 72px; margin-top: -26px; display: flex; justify-content: center; align-items: flex-end; gap: 22px; padding-bottom: 20px;
    background: linear-gradient(transparent 0 50px, #6b3f1d 50px 56px, #4a2a10 56px), linear-gradient(transparent 0 38px, #8a5a30 38px 50px, transparent 50px); padding-bottom: 20px; }
  .ch-glass { position: relative; width: 44px; height: 58px; }
  .ch-glass::before { content: ""; position: absolute; inset: 0; clip-path: polygon(0 0, 100% 0, 87% 100%, 13% 100%); z-index: 2;
    background: repeating-linear-gradient(90deg, rgba(255,255,255,0.0) 0 4px, rgba(255,255,255,0.28) 4px 5px, rgba(255,255,255,0.06) 5px 8px), linear-gradient(90deg, rgba(255,255,255,0.35), rgba(255,255,255,0.05) 30%, rgba(255,255,255,0.05) 70%, rgba(255,255,255,0.3)); box-shadow: inset 0 0 0 1px rgba(255,255,255,0.4); }
  .ch-tea { position: absolute; left: 0; right: 0; bottom: 0; height: 74%; clip-path: polygon(1% 0, 99% 0, 87% 100%, 13% 100%); background: linear-gradient(180deg, #e9c99a 0 7%, #b06a2c 9%, #7a3f14 100%); }
  .ch-glass::after { content: ""; position: absolute; left: 6px; right: 6px; bottom: -4px; height: 8px; border-radius: 50%; background: rgba(0,0,0,0.45); filter: blur(3px); z-index: -1; }
  .g2 { transform: translateY(-4px) scale(1.08); }
  .ch-steam { position: absolute; left: 50%; bottom: 100%; width: 40px; height: 90px; margin-left: -20px; pointer-events: none; }
  .ch-steam b { position: absolute; bottom: 0; left: 14px; width: 14px; height: 64px; border-radius: 50%; border-left: 5px solid rgba(255,255,255,0.55); filter: blur(3.5px); animation: ch-steam 3s ease-in-out infinite; opacity: 0; }
  .ch-steam b:nth-child(2) { left: 4px; animation-delay: 1s; } .ch-steam b:nth-child(3) { left: 22px; animation-delay: 2s; }
  @keyframes ch-steam { 0% { opacity: 0; transform: translateY(10px) scaleY(0.6) skewX(0); } 40% { opacity: 0.9; } 100% { opacity: 0; transform: translateY(-40px) scaleY(1.2) skewX(-20deg); } }
  .fmt-chai.open .ch-steam b { animation-duration: 1.2s; }
  .fmt-chai.open .ch-steam { animation: ch-billow 1.4s ease-in 1.4s forwards; }
  @keyframes ch-billow { to { transform: scale(4, 3) translateY(-30px); opacity: 0.8; } }
  .ch-note { position: relative; max-width: 320px; margin: 18px 0 0; font: 400 19px/1.35 "Kalam", cursive; color: var(--c-ink); }
  `,
};
