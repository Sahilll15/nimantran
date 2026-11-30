// Folded letterpress card: cotton stock, blind deboss, gilded edges and foil that follows the tilt.
const grain = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .38  0 0 0 0 .3  0 0 0 .22 0"/></filter><rect width="160" height="160" filter="url(#n)"/></svg>`)}")`;
const where = (d) => (!d.venue ? d.city : !d.city || d.venue.toLowerCase().includes(d.city.toLowerCase()) ? d.venue : `${d.venue}, ${d.city}`);
// The art centrepiece becomes a mask, so the foil gradient shows through its shapes.
const foilArt = (d, cls) => {
  const svg = d.art.center().replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ');
  return `<span class="ftc-foilart ${cls}" style="--m: url(&quot;data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, "%27")}&quot;)"></span>`;
};

const inside = (d) => `
  <div class="ftc-in">
    ${foilArt(d, "ftc-in-art")}
    <p class="ftc-tog">Together with their families</p>
    <p class="ftc-names">${d.e(d.groom)}<i>and</i>${d.e(d.bride)}</p>
    <p class="ftc-req">request the pleasure of ${d.guest ? `${d.e(d.guest)}'s` : "your"} company<br>as they marry</p>
    <p class="ftc-rule"></p>
    <p class="ftc-date">${d.weekday}, ${d.day} ${d.month} ${d.year}</p>
    <p class="ftc-place">${d.e(d.time)}, ${d.e(where(d))}</p>
    <p class="ftc-after">Dinner, dancing and one emotional uncle to follow</p>
  </div>`;

export default {
  id: "foilcard",
  fonts: ["Italianno", "Cormorant Upright:wght@500;600;700", "Marcellus"],
  openLabel: "Open the card",
  openMs: 2100,
  cover: (d) => `
    <div class="ftc-desk"></div>
    <p class="ftc-kick">Pressed by hand for ${d.e(d.you)}<small>Tilt it. The gold moves.</small></p>
    <div class="ftc-scene">
      <div class="ftc-card">
        <div class="ftc-panel ftc-back">${inside(d)}</div>
        <div class="ftc-front">
          <div class="ftc-panel ftc-face">
            <p class="ftc-sv">Shubh vivah</p>
            <div class="ftc-mono">${foilArt(d, "ftc-wreath")}<b class="ftc-ini">${d.e(d.gi)}<i>&amp;</i>${d.e(d.bi)}</b></div>
            <p class="ftc-blind">${d.e(d.groom)} and ${d.e(d.bride)}</p>
            <p class="ftc-blind ftc-small">${d.day} . ${d.mm} . ${d.year}</p>
          </div>
          <div class="ftc-panel ftc-ifl"><p>Open slowly.<br>It took us years<br>to get here.</p></div>
        </div>
        <div class="ftc-glare"></div>
      </div>
    </div>`,
  hero: (d) => `
    <div class="ftc-desk"></div>
    <div class="ftc-scene ftc-hero"><div class="ftc-card"><div class="ftc-panel ftc-back">${inside(d)}</div><div class="ftc-glare"></div></div></div>`,
  mount(root) {
    const card = root.querySelector(".ftc-card");
    if (!card) return;
    const set = (x, y) => { card.classList.add("ftc-live"); card.style.setProperty("--tx", Math.max(-1, Math.min(1, x)).toFixed(3)); card.style.setProperty("--ty", Math.max(-1, Math.min(1, y)).toFixed(3)); };
    root.addEventListener("pointermove", (e) => { const r = root.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1); });
    const tilt = (e) => { if (e.gamma == null || root.classList.contains("gone")) return; set(e.gamma / 25, (e.beta - 45) / 25); };
    window.addEventListener("deviceorientation", tilt);
  },
  css: `
  @property --tx { syntax: "<number>"; inherits: true; initial-value: 0; }
  @property --ty { syntax: "<number>"; inherits: true; initial-value: 0; }
  .fmt-foilcard.cover, .fmt-foilcard.hero2 { background: var(--c-page); color: var(--c-ink); }
  .ftc-desk { position: absolute; inset: 0; z-index: 0; pointer-events: none;
    background: radial-gradient(ellipse 80% 60% at 50% 42%, color-mix(in srgb, var(--c-page) 60%, #fff), transparent 75%),
      repeating-linear-gradient(0deg, color-mix(in srgb, var(--c-ink) 4%, transparent) 0 1px, transparent 1px 3px),
      repeating-linear-gradient(90deg, color-mix(in srgb, var(--c-ink) 3%, transparent) 0 1px, transparent 1px 4px),
      linear-gradient(color-mix(in srgb, var(--c-surface) 55%, var(--c-page)), color-mix(in srgb, var(--c-surface) 80%, var(--c-ink) 6%)); }
  .ftc-kick { position: absolute; top: 6.5%; left: 0; right: 0; z-index: 1; margin: 0; text-align: center; font: 600 20px "Cormorant Upright", serif; transition: opacity 0.4s; }
  .ftc-kick small { display: block; margin-top: 2px; font: 400 11px "Marcellus", serif; letter-spacing: 0.2em; text-transform: uppercase; color: var(--c-accent); }
  .open .ftc-kick { opacity: 0; }
  .ftc-scene { position: relative; z-index: 1; margin-top: -56px; perspective: 1100px; }
  .ftc-card { position: relative; width: 268px; height: 384px; transform-style: preserve-3d; animation: ftc-idle 7s ease-in-out infinite;
    transform: rotateY(calc(var(--tx) * 9deg)) rotateX(calc(var(--ty) * -7deg)); transition: transform 0.9s cubic-bezier(.4,0,.2,1); }
  .ftc-card.ftc-live { animation: none; transition: transform 0.12s linear; }
  @keyframes ftc-idle { 0%, 100% { --tx: -0.7; --ty: -0.35; } 50% { --tx: 0.8; --ty: 0.4; } }
  .ftc-panel { position: absolute; inset: 0; border-radius: 3px; overflow: hidden; backface-visibility: hidden; -webkit-backface-visibility: hidden;
    background: ${grain}, radial-gradient(ellipse at 30% 20%, #fffefb, #f7f2e8 70%), #f6f0e4; color: var(--c-ink); }
  .ftc-back { box-shadow: 1px 1px 0 var(--gold-2), 2px 2px 0 var(--gold-1), 3px 3px 0 var(--gold-1), 4px 4px 0 color-mix(in srgb, var(--gold-1) 70%, #000), 0 28px 40px -8px color-mix(in srgb, var(--c-ink) 40%, transparent), 0 6px 12px color-mix(in srgb, var(--c-ink) 20%, transparent); overflow: visible; }
  .ftc-front { position: absolute; inset: 0; transform-style: preserve-3d; transform-origin: 0 50%; transition: transform 1.35s cubic-bezier(.55,0,.2,1) 0.15s; }
  .ftc-face { display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
    box-shadow: 2px 2px 0 var(--gold-2), 3px 3px 0 var(--gold-1), inset 3px 0 6px -3px rgba(0,0,0,.25); }
  .ftc-face::before, .ftc-in::before, .ftc-in::after { content: ""; position: absolute; inset: 14px; pointer-events: none; border: 1px solid color-mix(in srgb, var(--c-ink) 16%, transparent); box-shadow: 0 1px 0 rgba(255,255,255,.9), inset 0 1px 0 rgba(255,255,255,.9); }
  .ftc-ifl { transform: rotateY(180deg); display: grid; place-items: center; text-align: center; background: ${grain}, repeating-linear-gradient(45deg, transparent 0 9px, color-mix(in srgb, var(--c-accent) 9%, transparent) 9px 10px), #f6f0e4; }
  .ftc-ifl p { margin: 0 0 0 80px; font: italic 600 15px/1.4 "Cormorant Upright", serif; color: color-mix(in srgb, var(--c-ink) 70%, transparent); }
  .ftc-sv { margin: 0 0 6px; font: 400 12px "Marcellus", serif; letter-spacing: 0.42em; text-transform: uppercase; color: color-mix(in srgb, #f6f0e4 74%, var(--c-ink)); text-shadow: 0 1px 0 #fff, 0 -1px 0 rgba(60,40,20,.28); }
  .ftc-mono { position: relative; display: flex; flex-direction: column; align-items: center; }
  .ftc-mono .ftc-wreath { position: relative; inset: auto; width: 136px; height: 136px; margin: 10px 0 4px; }
  .ftc-foilart { position: absolute; inset: 0; background: var(--foil); background-size: 260% 260%; background-position: calc(50% + var(--tx) * 45%) calc(50% + var(--ty) * 45%);
    -webkit-mask: var(--m) center / contain no-repeat; mask: var(--m) center / contain no-repeat; filter: drop-shadow(0 1px 0 rgba(255,255,255,.9)) drop-shadow(0 -0.6px 0.3px rgba(60,40,10,.55)); }
  .ftc-ini { position: relative; padding: 8px 14px; font: 400 66px/0.9 "Italianno", cursive; background: var(--foil); background-size: 260% 260%; background-position: calc(50% - var(--tx) * 50%) calc(50% + var(--ty) * 40%); -webkit-background-clip: text; background-clip: text; color: transparent;
    filter: drop-shadow(0 1px 0 rgba(255,255,255,.95)) drop-shadow(0 -1px 0 rgba(60,40,10,.45)); }
  .ftc-ini i { font-size: 38px; margin: 0 2px; }

  .ftc-blind { margin: 8px 0 0; font: 600 13px "Marcellus", serif; letter-spacing: 0.26em; text-transform: uppercase; color: color-mix(in srgb, #f6f0e4 78%, var(--c-ink)); text-shadow: 0 1px 0 #fff, 0 -1px 0 rgba(60,40,20,.3); }
  .ftc-small { margin-top: 6px; font-size: 12px; letter-spacing: 0.4em; }
  .ftc-glare { position: absolute; inset: 0; pointer-events: none; border-radius: 3px; mix-blend-mode: soft-light; transform: translateZ(1px);
    background: radial-gradient(circle at calc(50% + var(--tx) * 60%) calc(40% + var(--ty) * 50%), rgba(255,255,255,.9), transparent 55%); }
  .ftc-in { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 18px 20px; text-align: center;
}
  .ftc-in::before { inset: 11px; border-color: color-mix(in srgb, var(--c-accent) 50%, transparent); }
  .ftc-in::after { inset: 15px; border-color: color-mix(in srgb, var(--c-accent) 25%, transparent); }
  .ftc-in p { margin: 0; position: relative; }
  .ftc-in-art { position: relative; inset: auto; width: 54px; height: 54px; margin-bottom: 6px; }
  .ftc-tog { font: italic 600 14px "Cormorant Upright", serif; }
  .ftc-names { font: 400 50px/0.9 "Italianno", cursive; color: var(--c-accent); margin: 4px 0 !important; text-shadow: 0 1px 0 rgba(255,255,255,.9), 0 -1px 0 rgba(0,0,0,.15); }
  .ftc-names i { display: block; font: 600 13px "Marcellus", serif; font-style: normal; letter-spacing: 0.3em; text-transform: uppercase; color: var(--c-ink); margin: 2px 0 4px; }
  .ftc-req { font: 500 14px/1.3 "Cormorant Upright", serif; }
  .ftc-rule { width: 70px; height: 2px; margin: 10px 0 !important; background: var(--foil); }
  .ftc-date { font: 400 12px "Marcellus", serif; letter-spacing: 0.16em; text-transform: uppercase; text-shadow: 0 1px 0 #fff; }
  .ftc-place { margin-top: 4px !important; font: 600 14px "Cormorant Upright", serif; }
  .ftc-after { margin-top: 10px !important; font: italic 500 12.5px "Cormorant Upright", serif; opacity: 0.75; }
  .open .ftc-front { transform: rotateY(-180deg); }
  .open .ftc-card { animation: none; --tx: 0; --ty: 0; transform: translateX(12px) scale(1.04); transition: transform 1.2s cubic-bezier(.4,0,.2,1) 0.3s; }
  .ftc-hero { margin-top: 0; }
  .ftc-hero .ftc-card { width: 300px; height: 440px; }
  .ftc-hero .ftc-names { font-size: 60px; } .ftc-hero .ftc-in-art { width: 64px; height: 64px; }
  .ftc-hero .ftc-req, .ftc-hero .ftc-place { font-size: 16px; } .ftc-hero .ftc-date { font-size: 13px; }
  `,
};
