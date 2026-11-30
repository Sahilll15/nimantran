// Velvet ring box on silk. The lid swings up on its hinge, the lining carries the invite, the ring pops up.
const V = "color-mix(in srgb, var(--c-accent) 38%, #0a0005)";
const noise = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".95" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0"/></filter><rect width="120" height="120" filter="url(#n)"/></svg>`)}")`;
const where = (d) => (!d.venue ? d.city : !d.city || d.venue.toLowerCase().includes(d.city.toLowerCase()) ? d.venue : `${d.venue}, ${d.city}`);

const ring = `<svg class="jb-ring" viewBox="0 0 140 170" aria-hidden="true"><defs>
  <linearGradient id="jbG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--gold-2)"/><stop offset=".35" style="stop-color:var(--gold-1)"/><stop offset=".55" style="stop-color:#fff8e0"/><stop offset=".75" style="stop-color:var(--gold-1)"/><stop offset="1" style="stop-color:var(--gold-2)"/></linearGradient>
  <linearGradient id="jbD" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#cfe3f2"/><stop offset=".6" stop-color="#ffffff"/><stop offset="1" stop-color="#9fb8cc"/></linearGradient></defs>
  <ellipse cx="70" cy="114" rx="46" ry="46" fill="none" stroke="url(#jbG)" stroke-width="10"/>
  <ellipse cx="70" cy="114" rx="40.5" ry="40.5" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.5"/>
  <path d="M52 70 L58 52 H82 L88 70" fill="url(#jbG)"/><path d="M56 64 L60 50 M84 64 L80 50 M70 66 V48" stroke="var(--gold-1)" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M42 34 L56 18 H84 L98 34 L70 64Z" fill="url(#jbD)" stroke="#e9f3fb" stroke-width=".8"/>
  <path d="M42 34 H98 M56 18 L62 34 L70 18 L78 34 L84 18 M62 34 L70 64 L78 34 M42 34 L70 64 L98 34" fill="none" stroke="#8aa6bd" stroke-width=".8" opacity=".9"/>
  <path d="M58 21 L64 31 L70 21Z" fill="#fff" opacity=".9"/><path d="M80 36 L72 56 L86 38Z" fill="#fff" opacity=".55"/>
</svg>`;
const petals = `<div class="jb-petals">${[[8, 62, 20, 1], [80, 56, -40, 0.8], [16, 84, 70, 0.9], [86, 80, 130, 1.1], [64, 92, 10, 0.7], [30, 30, -60, 0.6]].map(([x, y, r, s]) => `<i style="left:${x}%;top:${y}%;--r:${r}deg;--s:${s}"></i>`).join("")}</div>`;
const glint = (x, y, s, dl) => `<i class="jb-glint" style="left:${x}%;top:${y}%;--s:${s};--dl:${dl}s"></i>`;

const box = (d) => `
  <div class="jb-box">
    <div class="jb-cush"><span class="jb-slit"></span></div>
    <div class="jb-lid">
      <div class="jb-lidf"><span class="jb-clasp"></span></div>
      <div class="jb-lin">
        <div class="jb-lin-in">
          ${d.art.center("jb-lin-art")}
          <p class="jb-said">We said yes.</p>
          <p class="jb-names">${d.e(d.groom)} <span>&amp;</span> ${d.e(d.bride)}</p>
          <p class="jb-turn">Your turn, ${d.e(d.you)}</p>
          <p class="jb-when">${d.day} ${d.month} ${d.year}<br>${d.e(d.city)}</p>
        </div>
      </div>
    </div>
    <div class="jb-ringwrap">${ring}${glint(30, 6, 1, 1.5)}${glint(66, 18, 0.7, 1.8)}${glint(50, 0, 1.3, 2.1)}${glint(74, 0, 0.6, 2.4)}</div>
    <div class="jb-base"><span class="jb-mono">${d.e(d.gi)}${d.e(d.bi)}</span></div>
    <div class="jb-shadow"></div>
  </div>`;

export default {
  id: "jewelbox",
  fonts: ["Bodoni Moda:ital,wght@0,500;0,700;1,400", "Allura"],
  openLabel: "Open the box",
  openMs: 2400,
  cover: (d) => `
    <div class="jb-silk"></div>${petals}
    <p class="jb-kick"><small>For ${d.e(d.you)}</small>Small box. Big news.</p>
    ${box(d)}`,
  hero: (d) => `
    <div class="jb-silk"></div>${petals}
    <div class="jb-opened">${box(d)}</div>
    <p class="jb-h-pre">The ${d.e(d.surnames[0])} and ${d.e(d.surnames[1])} families request the pleasure of your company</p>
    <p class="jb-h-when">${d.weekday}, ${d.day} ${d.month} ${d.year}<br><em>${d.e(where(d))}</em></p>`,
  css: `
  .fmt-jewelbox.cover, .fmt-jewelbox.hero2 { background: var(--c-page); color: var(--c-ink); }
  .jb-silk { position: absolute; inset: 0; z-index: 0; pointer-events: none;
    background:
      linear-gradient(118deg, transparent 8%, rgba(255,255,255,.09) 17%, transparent 25%, transparent 40%, rgba(0,0,0,.32) 50%, transparent 58%, rgba(255,255,255,.07) 70%, transparent 78%, rgba(0,0,0,.25) 90%, transparent),
      linear-gradient(64deg, transparent 20%, rgba(255,255,255,.07) 33%, transparent 44%, rgba(0,0,0,.28) 60%, transparent 72%),
      linear-gradient(160deg, transparent 30%, rgba(255,255,255,.06) 48%, transparent 56%),
      radial-gradient(ellipse 90% 70% at 50% 56%, color-mix(in srgb, var(--c-surface) 85%, #fff 10%), color-mix(in srgb, var(--c-surface) 55%, #000) 80%); }
  .jb-silk::after { content: ""; position: absolute; inset: 0; background: radial-gradient(ellipse 60% 30% at 50% 68%, color-mix(in srgb, var(--gold-2) 14%, transparent), transparent 70%); }
  .jb-petals i { position: absolute; z-index: 0; width: 26px; height: 20px; border-radius: 70% 10% 70% 30%; transform: rotate(var(--r)) scale(var(--s));
    background: radial-gradient(circle at 30% 30%, color-mix(in srgb, var(--c-accent) 60%, #fff 25%), var(--c-accent) 55%, color-mix(in srgb, var(--c-accent) 60%, #000)); box-shadow: 0 6px 8px rgba(0,0,0,.45), inset -2px -2px 4px rgba(0,0,0,.3); }
  .jb-petals i::after { content: ""; position: absolute; left: 20%; top: 45%; width: 60%; height: 1px; background: rgba(0,0,0,.2); transform: rotate(-20deg); }
  .jb-kick { position: absolute; top: 12%; left: 0; right: 0; z-index: 1; margin: 0; text-align: center; font: italic 400 30px "Bodoni Moda", serif; transition: opacity 0.5s, transform 0.8s; }
  .jb-kick small { display: block; margin-bottom: 6px; font: 500 12px "Bodoni Moda", serif; font-style: normal; letter-spacing: 0.3em; text-transform: uppercase; color: var(--c-accent); }
  .open .jb-kick { opacity: 0; transform: translateY(-20px); }
  .jb-box { position: relative; z-index: 1; width: 272px; height: 170px; margin-top: 190px; perspective: 700px; perspective-origin: 50% -40%; }
  .jb-shadow { position: absolute; left: -12%; right: -12%; bottom: -26px; height: 40px; z-index: -1; border-radius: 50%; background: radial-gradient(closest-side, rgba(0,0,0,.65), transparent); }
  .jb-cush { position: absolute; left: 6px; right: 6px; top: 4px; height: 66px; border-radius: 22px 22px 0 0; overflow: hidden;
    background: radial-gradient(ellipse 52% 70% at 25% 70%, color-mix(in srgb, ${V} 80%, #fff 14%), transparent 70%), radial-gradient(ellipse 52% 70% at 75% 70%, color-mix(in srgb, ${V} 80%, #fff 14%), transparent 70%), linear-gradient(#000, color-mix(in srgb, ${V} 70%, #000) 40%, ${V}); }
  .jb-cush::after { content: ""; position: absolute; inset: 0; background: ${noise}; opacity: 0.18; mix-blend-mode: overlay; }
  .jb-slit { position: absolute; left: 50%; top: 46px; width: 2px; height: 22px; background: #000; box-shadow: -3px 0 6px rgba(0,0,0,.7), 3px 0 6px rgba(0,0,0,.7); }
  .jb-lid { position: absolute; left: 0; right: 0; top: 0; height: 70px; z-index: 2; transform-origin: 50% 0; transform-style: preserve-3d; transition: transform 1.25s cubic-bezier(.45,-0.05,.2,1) 0.15s; }
  .jb-lidf, .jb-lin { position: absolute; left: 0; right: 0; top: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; }
  .jb-lidf { height: 70px; border-radius: 30px 30px 4px 4px;
    background: ${noise}, radial-gradient(ellipse 70% 55% at 50% 18%, color-mix(in srgb, ${V} 60%, #fff 22%), transparent 70%), linear-gradient(${V}, color-mix(in srgb, ${V} 70%, #000));
    background-blend-mode: overlay, normal, normal;
    box-shadow: inset 0 2px 0 rgba(255,255,255,.18), inset 0 -10px 16px rgba(0,0,0,.45), inset 10px 0 14px rgba(255,255,255,.06), inset -10px 0 14px rgba(0,0,0,.3); }
  .jb-lidf::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 4px; background: var(--foil); border-radius: 0 0 3px 3px; }
  .jb-clasp { position: absolute; left: 50%; bottom: -6px; z-index: 2; width: 22px; height: 12px; transform: translateX(-50%); border-radius: 3px 3px 6px 6px; background: var(--foil); box-shadow: 0 2px 3px rgba(0,0,0,.5); }
  .jb-lin { height: 214px; transform: rotateX(180deg); border-radius: 4px 4px 30px 30px; padding: 9px;
    background: linear-gradient(${V}, color-mix(in srgb, ${V} 70%, #000)); box-shadow: inset 0 0 0 1px rgba(255,255,255,.1); }
  .jb-lin-in { position: relative; height: 100%; border-radius: 3px 3px 22px 22px; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; padding-top: 16px; text-align: center; color: #3b2a22;
    background: linear-gradient(125deg, transparent 20%, rgba(255,255,255,.75) 34%, transparent 46%, rgba(120,90,60,.12) 66%, transparent 80%), linear-gradient(55deg, transparent 50%, rgba(255,255,255,.5) 62%, transparent 72%), #f4ebdc;
    box-shadow: inset 0 0 0 4px #f4ebdc, inset 0 0 0 5px var(--gold-1), inset 0 4px 14px rgba(80,50,30,.3); }
  .jb-lin-art { position: absolute; width: 170%; left: 50%; top: 50%; transform: translate(-50%, -50%); opacity: 0.12; }
  .jb-lin-in p { position: relative; margin: 0; }
  .jb-said { font: italic 400 14px "Bodoni Moda", serif; }
  .jb-names { font: 400 40px/1.05 "Allura", cursive; color: color-mix(in srgb, var(--c-accent) 55%, #2a0a14); margin: 2px 0 !important; }
  .jb-names span { font-size: 28px; color: var(--gold-1); }
  .jb-turn { font: 700 11px "Bodoni Moda", serif; letter-spacing: 0.22em; text-transform: uppercase; }
  .jb-when { margin-top: 6px !important; font: 500 13px/1.3 "Bodoni Moda", serif; opacity: 0.8; }
  .jb-ringwrap { position: absolute; left: 50%; bottom: 100px; width: 112px; height: 136px; z-index: 3; transform: translateX(-50%); overflow: hidden; pointer-events: none; }
  .jb-ring { position: absolute; left: 0; bottom: 0; width: 112px; transform: translateY(105%); filter: drop-shadow(0 4px 6px rgba(0,0,0,.5)); transition: transform 0.75s cubic-bezier(.3,1.45,.5,1) 1.1s; }
  .jb-glint { position: absolute; width: 22px; height: 22px; margin: -11px; transform: scale(0); opacity: 0;
    background: radial-gradient(circle, #fff 0 2px, transparent 3px), linear-gradient(#fff, #fff) center / 2px 100% no-repeat, linear-gradient(#fff, #fff) center / 100% 2px no-repeat; filter: drop-shadow(0 0 4px #fff); }
  .open .jb-glint, .jb-opened .jb-glint { animation: jb-tw 1.6s ease-in-out var(--dl) infinite; }
  @keyframes jb-tw { 0%, 100% { transform: scale(0) rotate(0); opacity: 0; } 40% { transform: scale(var(--s)) rotate(45deg); opacity: 1; } }
  .jb-base { position: absolute; left: 0; right: 0; top: 70px; bottom: 0; z-index: 4; border-radius: 3px 3px 14px 14px;
    background: ${noise}, radial-gradient(ellipse 80% 70% at 50% 0, color-mix(in srgb, ${V} 70%, #fff 12%), transparent 70%), linear-gradient(${V}, color-mix(in srgb, ${V} 55%, #000));
    background-blend-mode: overlay, normal, normal;
    box-shadow: inset 0 3px 0 var(--gold-1), inset 0 5px 0 rgba(0,0,0,.4), inset 0 -12px 18px rgba(0,0,0,.5), inset 10px 0 14px rgba(255,255,255,.05), inset -10px 0 14px rgba(0,0,0,.3); display: grid; place-items: center; }
  .jb-mono { font: italic 400 30px "Bodoni Moda", serif; letter-spacing: 0.04em; background: var(--foil); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 1px 0 rgba(0,0,0,.6)); }
  .open .jb-lid, .jb-opened .jb-lid { transform: rotateX(177deg); }
  .open .jb-ring, .jb-opened .jb-ring { transform: none; }
  .jb-opened { position: relative; margin-top: 230px; }
  .jb-opened .jb-box { margin-top: 0; }
  .jb-opened .jb-lid, .jb-opened .jb-ring { transition: none; }
  .fmt-jewelbox.hero2 .jb-opened .jb-lid { transform: none; }
  .jb-opened .jb-lidf { display: none; }
  .jb-opened .jb-lin { transform: translateY(-100%); backface-visibility: visible; -webkit-backface-visibility: visible; }
  .fmt-jewelbox.hero2 .jb-petals i:nth-child(n+3) { display: none; }
  .jb-h-pre { position: relative; max-width: 300px; margin: 44px auto 10px; font: italic 400 17px/1.35 "Bodoni Moda", serif; }
  .jb-h-when { position: relative; margin: 0; font: 700 15px/1.5 "Bodoni Moda", serif; letter-spacing: 0.08em; text-transform: uppercase; color: var(--c-accent); }
  .jb-h-when em { font: italic 400 17px "Bodoni Moda", serif; letter-spacing: 0; text-transform: none; color: var(--c-ink); }
  `,
};
