const tiles = (n) => Array(n).fill("var(--art-tile)").join(", ");
const cub = (cls, inner = "") => `<div class="gb-cub ${cls}">${["ft", "bk", "rt", "lt", "tp"].map((f) => `<i class="gb-f gb-${f}"><b class="gb-rb"></b></i>`).join("")}${inner}</div>`;
const bow = `<svg class="gb-bow" viewBox="0 0 200 130" aria-hidden="true">
  <g class="gb-tails"><path d="M92 70 C 80 96 66 112 50 126 L 66 128 L 72 118 C 86 106 96 90 100 74Z" class="sat"/><path d="M108 70 C 120 96 134 112 150 126 L 134 128 L 128 118 C 114 106 104 90 100 74Z" class="sat"/></g>
  <g class="gb-loop gb-l"><path d="M98 62 C 70 30 22 18 14 44 C 8 66 50 80 98 68Z" class="sat"/><path d="M96 64 C 70 44 38 36 28 46 C 40 42 70 50 96 64Z" class="shd"/><path d="M60 32 C 40 28 24 34 20 44 C 30 36 44 34 60 32Z" class="hil"/></g>
  <g class="gb-loop gb-r"><path d="M102 62 C 130 30 178 18 186 44 C 192 66 150 80 102 68Z" class="sat"/><path d="M104 64 C 130 44 162 36 172 46 C 160 42 130 50 104 64Z" class="shd"/><path d="M140 32 C 160 28 176 34 180 44 C 170 36 156 34 140 32Z" class="hil"/></g>
  <rect class="sat gb-knot" x="88" y="54" width="24" height="22" rx="8"/><path d="M92 58 Q 100 54 108 58" class="hil" fill="none"/>
</svg>`;
const card = (d, cls) => `
  <div class="gb-card ${cls}">
    <div class="gb-c-art">${d.art.center()}</div>
    <p class="gb-c-pre">Together with their families</p>
    <p class="gb-c-names">${d.e(d.groom)}<i>&amp;</i>${d.e(d.bride)}</p>
    <p class="gb-c-req">request the pleasure of your company</p>
    <p class="gb-c-date">${d.weekday}<b>${d.day} ${d.month} ${d.year}</b>${d.e(d.city)}</p>
  </div>`;
const tag = (d, cls) => `<div class="gb-tag ${cls}"><span class="gb-tag-str"></span><div class="gb-tag-body"><i class="gb-eye"></i><small>For</small><b style="font-size:${Math.min(30, Math.floor(150 / Math.max((d.guest || "you").length, 3)))}px">${d.e(d.guest || "you")}</b><small>Love, ${d.e(d.gi)} + ${d.e(d.bi)}</small></div></div>`;

export default {
  id: "giftbox",
  fonts: ["Allura", "Cinzel:wght@500;700"],
  openLabel: "Pull the ribbon",
  openMs: 2600,
  cover: (d) => `
    <p class="gb-kick"><small>Special delivery</small>Fragile. Contains one wedding.</p>
    <div class="gb-stage">
      <span class="gb-floor"></span>
      <div class="gb-rig">
        ${cub("gb-box", `<i class="gb-in gb-in-bk"></i><i class="gb-in gb-in-lt"></i><i class="gb-in gb-in-rt"></i><i class="gb-in gb-in-ft"></i><i class="gb-in gb-in-bt"></i>`)}
        <div class="gb-tissue"><i></i><i></i><i></i></div>
        <div class="gb-rise">${card(d, "gb-card-hero")}</div>
        <div class="gb-lidwrap">${cub("gb-lid")}<div class="gb-bowpos">${bow}</div></div>
      </div>
      ${tag(d, "gb-tag-cover")}
    </div>`,
  hero: (d) => `
    <div class="gb-hero">
      ${card(d, "gb-card-hero")}
      <svg class="gb-curl" viewBox="0 0 120 60" aria-hidden="true"><path d="M4 30 C 20 4 40 4 44 24 C 48 44 26 48 30 28 C 34 10 62 8 70 30 C 76 46 96 50 116 36" /></svg>
    </div>
    <div class="gb-foot">${tag(d, "gb-tag-hero")}<p class="gb-note">Unwrapped. No returns, no exchanges, attendance compulsory.</p></div>`,
  css: `
  .fmt-giftbox.cover, .fmt-giftbox.hero2 { background: radial-gradient(ellipse at 50% 42%, color-mix(in srgb, var(--c-surface) 55%, #fff), var(--c-page) 62%, color-mix(in srgb, var(--c-surface) 90%, var(--c-ink))); color: var(--c-ink); }
  .fmt-giftbox.cover::before, .fmt-giftbox.hero2::before { content: ""; position: absolute; inset: 0; background: var(--art-tile); opacity: 0.55; -webkit-mask: radial-gradient(ellipse at 50% 45%, transparent 30%, #000 80%); mask: radial-gradient(ellipse at 50% 45%, transparent 30%, #000 80%); pointer-events: none; }
  .gb-kick { position: absolute; top: 9%; left: 0; right: 0; margin: 0; text-align: center; font: 500 15px "Cinzel", serif; letter-spacing: 0.04em; color: var(--c-ink); transition: opacity 0.4s; }
  .gb-kick small { display: block; font: 700 11px "Cinzel", serif; letter-spacing: 0.32em; text-transform: uppercase; color: var(--c-accent); margin-bottom: 6px; }
  .open .gb-kick { opacity: 0; }
  .gb-stage { position: relative; width: 390px; height: 420px; margin-top: -40px; perspective: 1100px; perspective-origin: 50% 20%; }
  .gb-floor { position: absolute; left: 50%; top: 330px; width: 330px; height: 60px; transform: translateX(-50%); border-radius: 50%; background: radial-gradient(closest-side, color-mix(in srgb, var(--c-ink) 38%, transparent), transparent); filter: blur(6px); transition: opacity 0.8s 1.2s; }
  .gb-rig { position: absolute; left: 50%; top: 235px; width: 0; height: 0; transform-style: preserve-3d; transform: rotateX(-24deg) rotateY(-34deg); }
  .gb-cub { position: absolute; transform-style: preserve-3d; width: var(--w); height: var(--h); left: calc(var(--w) / -2); top: calc(var(--y) - var(--h) / 2); }
  .gb-box { --w: 200px; --d: 200px; --h: 150px; --y: 0px; }
  .gb-lid { --w: 214px; --d: 214px; --h: 44px; --y: -55px; }
  .gb-f { position: absolute; left: 0; top: 0; width: var(--w); height: var(--h); overflow: hidden; backface-visibility: hidden; background: color-mix(in srgb, var(--c-accent) 80%, #000); }
  .gb-f::before { content: ""; position: absolute; inset: 0; background: var(--foil); background-size: 300% 100%; -webkit-mask: ${tiles(6)}; mask: ${tiles(6)}; }
  .gb-f::after { content: ""; position: absolute; inset: 0; background: var(--shade); }
  .gb-ft { transform: translateZ(calc(var(--d) / 2)); --shade: linear-gradient(100deg, rgba(255,255,255,0.12), rgba(0,0,0,0.05) 70%, rgba(0,0,0,0.16)); }
  .gb-bk { transform: rotateY(180deg) translateZ(calc(var(--d) / 2)); }
  .gb-rt { width: var(--d); left: calc((var(--w) - var(--d)) / 2); transform: rotateY(90deg) translateZ(calc(var(--w) / 2)); --shade: linear-gradient(90deg, rgba(0,0,0,0.3), rgba(0,0,0,0.42)); }
  .gb-lt { width: var(--d); left: calc((var(--w) - var(--d)) / 2); transform: rotateY(-90deg) translateZ(calc(var(--w) / 2)); --shade: rgba(0,0,0,0.3); }
  .gb-tp { height: var(--d); top: calc((var(--h) - var(--d)) / 2); transform: rotateX(90deg) translateZ(calc(var(--h) / 2)); --shade: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.22), transparent 70%); }
  .gb-box .gb-tp { display: none; }
  .gb-rb { position: absolute; z-index: 1; top: 0; bottom: 0; left: 50%; width: 34px; margin-left: -17px; transition: transform 0.55s cubic-bezier(.6,0,.8,.4) 0.35s;
    background: linear-gradient(90deg, color-mix(in srgb, var(--c-accent2) 60%, #000) 0 2px, var(--gold-1) 2px 3px, color-mix(in srgb, var(--c-accent2) 85%, #000) 3px, color-mix(in srgb, var(--c-accent2) 70%, #fff) 30%, var(--c-accent2) 46%, color-mix(in srgb, var(--c-accent2) 80%, #000) 70%, color-mix(in srgb, var(--c-accent2) 85%, #fff) 88%, var(--gold-1) calc(100% - 3px) calc(100% - 2px), color-mix(in srgb, var(--c-accent2) 60%, #000) calc(100% - 2px)); box-shadow: 0 0 6px rgba(0,0,0,0.35); }
  .gb-lid .gb-tp .gb-rb::after { content: ""; position: absolute; left: 50%; top: 50%; width: var(--w); height: 34px; transform: translate(-50%, -50%); background: inherit; background: linear-gradient(0deg, color-mix(in srgb, var(--c-accent2) 60%, #000) 0 2px, var(--gold-1) 2px 3px, color-mix(in srgb, var(--c-accent2) 85%, #000) 3px, color-mix(in srgb, var(--c-accent2) 70%, #fff) 30%, var(--c-accent2) 46%, color-mix(in srgb, var(--c-accent2) 80%, #000) 70%, color-mix(in srgb, var(--c-accent2) 85%, #fff) 88%, var(--gold-1) calc(100% - 3px) calc(100% - 2px), color-mix(in srgb, var(--c-accent2) 60%, #000) calc(100% - 2px)); box-shadow: 0 0 6px rgba(0,0,0,0.35); }
  .gb-lid .gb-tp .gb-rb { top: -30%; bottom: -30%; }
  .gb-in { position: absolute; background: linear-gradient(color-mix(in srgb, var(--c-surface) 40%, #fff), color-mix(in srgb, var(--c-surface) 70%, #d8cbb6)); }
  .gb-in-bk { left: 2px; top: 2px; width: calc(var(--w) - 4px); height: calc(var(--h) - 4px); transform: translateZ(calc(var(--d) / -2 + 2px)); filter: brightness(0.85); }
  .gb-in-ft { left: 2px; top: 2px; width: calc(var(--w) - 4px); height: calc(var(--h) - 4px); transform: rotateY(180deg) translateZ(calc(var(--d) / -2 + 2px)); filter: brightness(0.75); }
  .gb-in-lt { top: 2px; width: calc(var(--d) - 4px); height: calc(var(--h) - 4px); left: calc((var(--w) - var(--d)) / 2 + 2px); transform: rotateY(90deg) translateZ(calc(var(--w) / -2 + 2px)); }
  .gb-in-rt { top: 2px; width: calc(var(--d) - 4px); height: calc(var(--h) - 4px); left: calc((var(--w) - var(--d)) / 2 + 2px); transform: rotateY(-90deg) translateZ(calc(var(--w) / -2 + 2px)); filter: brightness(0.7); }
  .gb-in-bt { width: var(--w); height: var(--d); top: calc((var(--h) - var(--d)) / 2); transform: rotateX(90deg) translateZ(calc(var(--h) / -2 + 2px)); filter: brightness(0.8); }
  .gb-in { backface-visibility: hidden; }
  .gb-lidwrap { position: absolute; transform-style: preserve-3d; transition: transform 0.9s cubic-bezier(.4,0,.2,1) 0.85s, opacity 0.4s 1.45s; }
  .gb-bowpos { position: absolute; left: -82px; top: -158px; width: 164px; transform: rotateY(34deg) rotateX(24deg); transform-origin: 50% 100%; }
  .gb-bow { width: 164px; display: block; overflow: visible; filter: drop-shadow(0 6px 5px rgba(0,0,0,0.3)); }
  .gb-bow .sat { fill: var(--c-accent2); stroke: color-mix(in srgb, var(--c-accent2) 60%, #000); stroke-width: 1.2; }
  .gb-bow .shd { fill: rgba(0,0,0,0.28); } .gb-bow .hil { fill: rgba(255,255,255,0.45); stroke: rgba(255,255,255,0.6); stroke-width: 1.5; }
  .gb-loop, .gb-tails, .gb-knot { transform-box: view-box; transform-origin: 100px 66px; transition: transform 0.5s cubic-bezier(.5,0,.7,.3), opacity 0.4s 0.15s; }
  .open .gb-l { transform: rotate(-35deg) scale(0.1, 0.5); opacity: 0; }
  .open .gb-r { transform: rotate(35deg) scale(0.1, 0.5); opacity: 0; }
  .open .gb-knot { transform: scale(0.2); opacity: 0; transition-delay: 0.2s; }
  .open .gb-tails { transform: translateY(70px) scaleY(0.4); opacity: 0; transition-delay: 0.15s; }
  .open .gb-rb { transform: translateY(105%); }
  .open .gb-lid .gb-tp .gb-rb { transform: scale(0, 1); transition-timing-function: cubic-bezier(.5,0,.5,1); }
  .open .gb-lid .gb-tp .gb-rb::after { transform: translate(-50%, -50%) scale(0, 1); transition: transform 0.5s cubic-bezier(.5,0,.5,1) 0.35s; }
  .open .gb-lidwrap { transform: translate3d(150px, -300px, 40px) rotateZ(28deg) rotateX(-20deg); opacity: 0; }
  .gb-tissue { position: absolute; left: -96px; top: -72px; width: 192px; height: 0; transform-style: preserve-3d; }
  .gb-tissue i { position: absolute; bottom: 0; width: 110px; height: 64px; transform-origin: 50% 100%; transform: scaleY(0); transition: transform 0.6s cubic-bezier(.3,1.5,.5,1) 1.15s;
    background: repeating-linear-gradient(100deg, rgba(255,255,255,0) 0 7px, rgba(0,0,0,0.05) 8px 9px, rgba(255,255,255,0.5) 10px 12px), linear-gradient(170deg, #fff, color-mix(in srgb, var(--c-surface) 60%, #fff)); clip-path: polygon(0 100%, 4% 60%, 14% 40%, 22% 48%, 34% 14%, 44% 26%, 52% 6%, 62% 22%, 72% 12%, 80% 38%, 90% 34%, 100% 100%); }
  .gb-tissue i:nth-child(1) { left: -4px; transform-origin: 80% 100%; } .gb-tissue i:nth-child(2) { left: 40px; height: 78px; transform: translateZ(-30px) scaleY(0); } .gb-tissue i:nth-child(3) { left: 86px; transform-origin: 20% 100%; }
  .open .gb-tissue i { transform: scaleY(1) rotate(var(--r, 0deg)); } .open .gb-tissue i:nth-child(1) { --r: -12deg; } .open .gb-tissue i:nth-child(3) { --r: 14deg; }
  .gb-rise { position: absolute; left: -156px; top: 0; width: 312px; transform: rotateY(0) rotateX(0) translate3d(0, 6px, -20px) translateY(-50%) scale(0.32); }
  .open .gb-rise { animation: gb-rise 1.35s cubic-bezier(.45,0,.2,1) 1.15s both; }
  @keyframes gb-rise { 0% { transform: rotateY(0) rotateX(0) rotateZ(0) translate3d(0, 6px, -20px) translateY(-50%) scale(0.32); } 45% { transform: rotateY(6deg) rotateX(4deg) rotateZ(0) translate3d(0, -190px, 0) translateY(-50%) scale(0.55); } 100% { transform: rotateY(34deg) rotateX(24deg) rotateZ(-1deg) translate3d(0, -4px, 160px) translateY(-50%) scale(0.855); } }
  .gb-f, .gb-in, .gb-tissue i { transition: opacity 0.5s 1.9s; } .open .gb-f, .open .gb-in { opacity: 0; } .open .gb-tissue i { opacity: 0; transition: transform 0.6s cubic-bezier(.3,1.5,.5,1) 1.15s, opacity 0.5s 1.9s; }
  .open .gb-floor { opacity: 0; }
  .gb-card { position: relative; background: #fffdf8; color: var(--c-ink); text-align: center; border-radius: 3px; overflow: hidden;
    box-shadow: inset 0 0 0 5px #fffdf8, inset 0 0 0 6px var(--c-detail), inset 0 0 0 9px #fffdf8, inset 0 0 0 10px color-mix(in srgb, var(--c-detail) 60%, transparent), 0 14px 30px rgba(0,0,0,0.22); }
  .gb-card p { position: relative; margin: 0; }
  .gb-c-art { position: absolute; left: 50%; top: 50%; width: 120%; transform: translate(-50%, -50%); opacity: 0.13; }
  .gb-c-pre, .gb-c-req { font: 500 10px "Cinzel", serif; letter-spacing: 0.14em; text-transform: uppercase; }
  .gb-c-names { font: 58px/0.9 "Allura", cursive; margin: 10px 0 8px !important; color: var(--c-ink); }
  .gb-c-names i { display: block; font: 500 20px "Cinzel", serif; color: var(--c-accent); margin: 2px 0; font-style: normal; }
  .gb-c-req { font-size: 9px; letter-spacing: 0.1em; }
  .gb-c-date { margin-top: 12px !important; font: 500 12px "Cinzel", serif; letter-spacing: 0.12em; text-transform: uppercase; }
  .gb-c-date b { display: block; font: 700 17px "Cinzel", serif; letter-spacing: 0.06em; margin: 4px 0; padding: 6px 0; border-top: 1px solid var(--c-detail); border-bottom: 1px solid var(--c-detail); color: var(--c-accent); }
  .gb-tag { position: absolute; transform-origin: 50% 0; }
  .gb-tag-str { position: absolute; left: 50%; bottom: 100%; width: 2px; height: var(--str, 60px); margin-left: -1px; background: repeating-linear-gradient(170deg, #b89a6a 0 3px, #8a6d45 3px 5px); }
  .gb-tag-body { position: relative; width: 104px; padding: 26px 10px 12px; text-align: center; color: #3b2a1a; background: linear-gradient(160deg, #f3e6cc, #e2cfa8); clip-path: polygon(22% 0, 78% 0, 100% 16%, 100% 100%, 0 100%, 0 16%); filter: drop-shadow(0 4px 4px rgba(0,0,0,0.2)); }
  .gb-tag-body::after { content: ""; position: absolute; inset: 5px; clip-path: inherit; border: 1px dashed rgba(90,60,30,0.35); pointer-events: none; }
  .gb-eye { position: absolute; left: 50%; top: 8px; width: 12px; height: 12px; margin-left: -6px; border-radius: 50%; background: var(--c-page); box-shadow: 0 0 0 3px var(--gold-1), inset 0 1px 2px rgba(0,0,0,0.4); }
  .gb-tag small { display: block; font: 700 8px "Cinzel", serif; letter-spacing: 0.16em; text-transform: uppercase; opacity: 0.75; }
  .gb-tag b { display: block; font: 400 30px/1 "Allura", cursive; margin: 2px 0 4px; color: color-mix(in srgb, var(--c-accent2) 70%, #3b2a1a); white-space: nowrap; }
  .gb-tag-cover { left: 254px; top: 214px; --str: 64px; animation: gb-swing 3.4s ease-in-out infinite; transition: opacity 0.4s 0.2s; }
  .open .gb-tag-cover { opacity: 0; }
  @keyframes gb-swing { 0%, 100% { transform: rotate(-6deg); } 50% { transform: rotate(5deg); } }
  .gb-hero { position: relative; z-index: 1; margin-top: 8px; }
  .gb-card-hero { width: 312px; padding: 40px 22px 34px; }
  .gb-hero .gb-card-hero { transform: rotate(-1deg); }
  .gb-card-hero .gb-c-names { font-size: 76px; }
  .gb-card-hero .gb-c-pre { font-size: 12px; } .gb-card-hero .gb-c-req { font-size: 11px; } .gb-card-hero .gb-c-date { font-size: 14px; } .gb-card-hero .gb-c-date b { font-size: 21px; }
  .gb-foot { position: relative; z-index: 0; display: flex; align-items: center; gap: 18px; width: 310px; margin-top: 6px; }
  .gb-tag-hero { position: relative; flex: none; --str: 34px; transform: rotate(-7deg); z-index: -1; }
  .gb-tag-hero .gb-tag-body { width: 92px; padding-top: 24px; }
  .gb-curl { position: absolute; left: -26px; bottom: -22px; width: 130px; fill: none; stroke: var(--c-accent2); stroke-width: 6; stroke-linecap: round; filter: drop-shadow(0 3px 2px rgba(0,0,0,0.2)); }
  .gb-note { position: relative; margin: 30px 0 0; text-align: left; font: 500 14px/1.5 "Cinzel", serif; letter-spacing: 0.03em; color: var(--c-ink); }
  `,
};
