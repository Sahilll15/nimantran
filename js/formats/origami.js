const tiles = (n) => Array(n).fill("var(--art-tile)").join(", ");
const flaps = (lvl, rot) => rot.map((t, i) => `<div class="og-fr" style="--t:${t}deg"><div class="og-flap og-${lvl}" style="--i:${i}"><i class="og-in"></i><i class="og-out og-pat"></i></div></div>`).join("");
const print = (d, extra = "") => `
  <div class="og-print">
    <div class="og-p-art">${d.art.center()}</div>
    <p class="og-p-pre">With their families</p>
    <p class="og-p-names">${d.e(d.groom)}<i>&amp;</i>${d.e(d.bride)}</p>
    <p class="og-p-date">${d.weekday}, ${d.day} ${d.month} ${d.year}</p>
    <p class="og-p-city">${d.e(d.city)}</p>
    <span class="og-corner og-c1">Unfold</span><span class="og-corner og-c2">with</span><span class="og-corner og-c3">great</span><span class="og-corner og-c4">joy</span>
    ${extra}
  </div>`;

export default {
  id: "origami",
  fonts: ["Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400;1,9..144,600", "Outfit:wght@300;500"],
  openLabel: "Unfold it",
  openMs: 2700,
  cover: (d) => `
    <p class="og-kick"><small>Hand-folded for ${d.e(d.guest || "you")}</small>Eight folds stand between you<br>and some very good news.</p>
    <div class="og-scene"><span class="og-shadow"></span>
      <div class="og-sheet">
        <div class="og-base">${print(d)}</div>
        <div class="og-l1grp">${flaps("L1", [-45, 45, 135, 225])}</div>
        <div class="og-l2grp">${flaps("L2", [0, 90, 180, 270])}</div>
        <div class="og-crease"></div><div class="og-seal"><span>${d.e(d.gi)}${d.e(d.bi)}</span></div>
      </div>
    </div>`,
  hero: (d) => `
    <div class="og-hero"><div class="og-base og-flat">${print(d)}</div></div>
    <p class="og-foot">${d.e(d.venue || d.city)}, ${d.e(d.time)}</p>
    <p class="og-sub">Please don't fold it back. It took eight tries.</p>`,
  css: `
  .fmt-origami.cover, .fmt-origami.hero2 { color: var(--c-ink); background: linear-gradient(160deg, color-mix(in srgb, var(--c-page) 70%, #fff), var(--c-page) 50%, color-mix(in srgb, var(--c-surface) 80%, var(--c-page))); }
  .og-kick { position: absolute; top: 7%; left: 0; right: 0; margin: 0; text-align: center; font: italic 400 21px/1.2 "Fraunces", serif; color: var(--c-ink); transition: opacity 0.4s; }
  .og-kick small { display: block; margin-bottom: 8px; font: 500 11px "Outfit", sans-serif; letter-spacing: 0.24em; text-transform: uppercase; font-style: normal; color: var(--c-accent2); }
  .open .og-kick { opacity: 0; }
  .og-scene { position: relative; width: 340px; height: 340px; margin-top: 70px; perspective: 1100px; }
  .og-shadow { position: absolute; left: 50%; top: 50%; width: 200px; height: 200px; margin: -100px; background: color-mix(in srgb, var(--c-ink) 45%, transparent); filter: blur(22px); transform: translateY(30px) scale(1, 0.75); transition: all 1.8s cubic-bezier(.5,0,.3,1) 0.6s; }
  .open .og-shadow { width: 340px; height: 340px; margin: -170px; transform: translateY(14px); opacity: 0.55; }
  .og-sheet { position: absolute; inset: 0; transform-style: preserve-3d; transform: rotateX(24deg) rotateZ(-6deg) scale(1.3); }
  .open .og-sheet { animation: og-cam 2.5s cubic-bezier(.45,0,.25,1) forwards; }
  @keyframes og-cam { 40% { transform: rotateX(30deg) rotateZ(-4deg) scale(1.08); } 100% { transform: translateY(-58px) rotateX(0) rotateZ(-2deg) scale(1); } }
  .og-base { position: absolute; inset: 0; overflow: hidden; background: radial-gradient(circle at 30% 20%, #fffdf7, #f6efe0 70%, #ede3cf);
    clip-path: polygon(25.6% 25.6%, 50% 25.6%, 74.4% 25.6%, 74.4% 50%, 74.4% 74.4%, 50% 74.4%, 25.6% 74.4%, 25.6% 50%); }
  .og-base::after { content: ""; position: absolute; inset: 0; pointer-events: none;
    background: linear-gradient(45deg, transparent calc(25% - 0.6px), rgba(80,60,30,0.16) 25%, transparent calc(25% + 0.6px) calc(50% - 0.6px), rgba(80,60,30,0.12) 50%, transparent calc(50% + 0.6px) calc(75% - 0.6px), rgba(80,60,30,0.16) 75%, transparent calc(75% + 0.6px)),
      linear-gradient(-45deg, transparent calc(25% - 0.6px), rgba(80,60,30,0.16) 25%, transparent calc(25% + 0.6px) calc(50% - 0.6px), rgba(80,60,30,0.12) 50%, transparent calc(50% + 0.6px) calc(75% - 0.6px), rgba(80,60,30,0.16) 75%, transparent calc(75% + 0.6px)),
      conic-gradient(from 45deg, rgba(0,0,0,0.035) 0 90deg, rgba(255,255,255,0.12) 90deg 180deg, rgba(0,0,0,0.05) 180deg 270deg, rgba(255,255,255,0.08) 270deg); }
  .open .og-base { animation: og-b1 0s 1.2s forwards, og-b2 0s 2.3s forwards; }
  @keyframes og-b1 { to { clip-path: polygon(25% 25%, 50% 0, 75% 25%, 100% 50%, 75% 75%, 50% 100%, 25% 75%, 0 50%); } }
  @keyframes og-b2 { to { clip-path: none; } }
  .og-l1grp, .og-l2grp { position: absolute; inset: 0; transform-style: preserve-3d; }
  .og-l1grp { transform: translateZ(1px); clip-path: polygon(25.6% 25.6%, 74.4% 25.6%, 74.4% 74.4%, 25.6% 74.4%); }
  .open .og-l1grp { animation: og-b2 0s 1.2s forwards; }
  .og-l2grp { transform: translateZ(2px); }
  .open .og-l2grp { opacity: 0; transition: opacity 0.12s 1.2s; }
  .og-fr { position: absolute; left: 50%; top: 50%; width: 0; height: 0; transform: rotate(var(--t)); transform-style: preserve-3d; }
  .og-flap { position: absolute; width: var(--hw); height: var(--hh); left: calc(var(--hw) / -2); top: calc(var(--hh) * -2); transform-origin: 50% 100%; transform-style: preserve-3d; transform: translateZ(calc(var(--i) * 0.4px)) rotateX(-180deg); }
  .og-L1 { --hw: 240.4px; --hh: 120.2px; } .og-L2 { --hw: 170px; --hh: 85px; }
  .og-in, .og-out { position: absolute; inset: 0; backface-visibility: hidden; }
  .og-in { clip-path: polygon(50% 0, 100% 100%, 0 100%); background: linear-gradient(#f2e9d6, #fbf7ee 85%, #fffdf8); transition: opacity 0.4s 2.3s; }
  .og-out { transform: rotateX(180deg); clip-path: polygon(50% 100%, 100% 0, 0 0); }
  .og-pat { background: color-mix(in srgb, var(--c-accent) 84%, #000); }
  .og-pat::before { content: ""; position: absolute; inset: 0; background: color-mix(in srgb, var(--c-page) 80%, var(--gold-2)); -webkit-mask: ${tiles(5)}; mask: ${tiles(5)}; }
  .og-out::after { content: ""; position: absolute; inset: 0; background: linear-gradient(rgba(255,255,255,0.32), transparent 5%, transparent 30%, rgba(0,0,0,0.32)); }
  .og-crease { position: absolute; inset: 25%; transform: translateZ(5px); pointer-events: none; transition: opacity 0.2s 0.2s;
    background: linear-gradient(45deg, transparent calc(50% - 1px), rgba(0,0,0,0.35) 50%, rgba(255,255,255,0.25) calc(50% + 1px), transparent calc(50% + 2px)), linear-gradient(-45deg, transparent calc(50% - 1px), rgba(0,0,0,0.35) 50%, rgba(255,255,255,0.25) calc(50% + 1px), transparent calc(50% + 2px)); box-shadow: inset 0 0 0 1px rgba(255,255,255,0.25); }
  .open .og-crease { opacity: 0; }
  .og-L2 .og-in { background: color-mix(in srgb, var(--c-accent) 84%, #000); }
  .og-L2 .og-in::before { content: ""; position: absolute; inset: 0; background: color-mix(in srgb, var(--c-page) 80%, var(--gold-2)); -webkit-mask: ${tiles(5)}; mask: ${tiles(5)}; }
  .open .og-L2 { animation: og-un 0.6s cubic-bezier(.5,0,.25,1) calc(0.22s + var(--i) * 0.15s) both; }
  .open .og-L1 { animation: og-un 0.62s cubic-bezier(.5,0,.25,1) calc(1.24s + var(--i) * 0.16s) both; }
  .open .og-L1 .og-in { opacity: 0; }
  @keyframes og-un { from { transform: translateZ(calc(var(--i) * 0.4px)) rotateX(-180deg); } 55% { transform: translateZ(calc(var(--i) * 0.4px)) rotateX(-70deg); } to { transform: translateZ(calc(var(--i) * 0.4px)) rotateX(0); } }
  .og-seal { position: absolute; left: 50%; top: 50%; width: 58px; height: 58px; margin: -29px; display: grid; place-items: center; transform: translateZ(8px); border-radius: 50%;
    background: var(--foil); box-shadow: 0 3px 6px rgba(0,0,0,0.35), inset 0 0 0 3px rgba(255,255,255,0.35), inset 0 0 0 5px rgba(0,0,0,0.15); transition: transform 0.45s cubic-bezier(.5,0,.7,.4), opacity 0.3s 0.15s; }
  .og-seal::before { content: ""; position: absolute; inset: -6px; border-radius: 50%; background: repeating-conic-gradient(var(--c-accent2) 0 10deg, color-mix(in srgb, var(--c-accent2) 50%, #fff) 10deg 20deg); z-index: -1; -webkit-mask: radial-gradient(circle, transparent 55%, #000 56%); mask: radial-gradient(circle, transparent 55%, #000 56%); }
  .og-seal span { font: italic 600 22px "Fraunces", serif; color: #3a2a10; }
  .open .og-seal { transform: translateZ(80px) translateY(-60px) rotate(40deg) scale(0.6); opacity: 0; }
  .og-print { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; color: var(--c-ink); }
  .og-print p { position: relative; margin: 0; }
  .og-p-art { position: absolute; left: 50%; top: 50%; width: 330px; transform: translate(-50%, -50%); opacity: 0.16; }
  .og-p-pre { font: 500 10px "Outfit", sans-serif; letter-spacing: 0.26em; text-transform: uppercase; color: var(--c-accent2); }
  .og-p-names { font: italic 400 46px/0.92 "Fraunces", serif; margin: 8px 0 10px !important; letter-spacing: -0.01em; }
  .og-p-names i { display: block; font: 300 15px "Outfit", sans-serif; font-style: normal; letter-spacing: 0.3em; color: var(--c-accent); margin: 4px 0; }
  .og-p-date { font: 600 13px "Fraunces", serif; letter-spacing: 0.02em; }
  .og-p-city { font: 300 12px "Outfit", sans-serif; letter-spacing: 0.22em; text-transform: uppercase; margin-top: 4px !important; }
  .og-corner { position: absolute; font: italic 400 13px "Fraunces", serif; color: var(--c-accent2); opacity: 0.85; }
  .og-c1 { left: 14px; top: 28px; transform: rotate(-45deg); } .og-c2 { right: 18px; top: 26px; transform: rotate(45deg); }
  .og-c3 { right: 14px; bottom: 30px; transform: rotate(-45deg); } .og-c4 { left: 22px; bottom: 26px; transform: rotate(45deg); }
  .og-hero { position: relative; width: 340px; height: 340px; margin-top: -20px; transform: rotate(-2deg); filter: drop-shadow(0 16px 22px color-mix(in srgb, var(--c-ink) 28%, transparent)); }
  .og-flat { clip-path: none; }
  .og-foot { position: relative; margin: 34px 0 0; font: italic 400 19px "Fraunces", serif; color: var(--c-ink); max-width: 320px; }
  .og-sub { position: relative; margin: 8px 0 0; font: 300 13px "Outfit", sans-serif; letter-spacing: 0.04em; color: var(--c-accent2); }
  `,
};
