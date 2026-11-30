const label = (d) => `
  <div class="mb-label">
    <div class="mb-inner">
      <p class="mb-safety">Safety matches</p>
      <p class="mb-brand">Shaadi</p>
      <p class="mb-brand2">brand</p>
      <div class="mb-medal">
        <i class="mb-rays"></i>
        ${d.art.center("mb-art")}
        <span class="mb-ini">${d.e(d.gi)}<i>&amp;</i>${d.e(d.bi)}</span>
      </div>
      <div class="mb-foot">
        <p class="mb-who" style="--n:${d.groom.length + d.bride.length}">${d.e(d.groom)} &amp; ${d.e(d.bride)}</p>
        <p class="mb-strike">Strikes on ${String(d.day).padStart(2, "0")}.${d.mm}.${d.year}</p>
      </div>
      <p class="mb-made">Made in heaven. Packed in ${d.e(d.city)}.</p>
    </div>
    <i class="mb-tone"></i>
  </div>`;

const sticks = (n) => Array.from({ length: n }, (_, i) => `<i style="--i:${i}"></i>`).join("");

const tray = (d) => `
  <div class="mb-tray">
    <div class="mb-sticks">${sticks(15)}</div>
    <div class="mb-slip">
      <p class="mb-s1">You are invited, ${d.e(d.guest || "friend")}</p>
      <p class="mb-s2">${d.e(d.groom)}<br><i>&amp;</i><br>${d.e(d.bride)}</p>
      <p class="mb-s3">${d.weekday.slice(0, 3)}, ${d.day} ${d.monthShort} ${d.year}<br>${d.e(d.time)}<br>${d.e(d.venue || d.city)}</p>
      <p class="mb-s4">Come light up the night.</p>
    </div>
  </div>`;

const box = (d) => `<div class="mb-box">${tray(d)}<div class="mb-sleeve">${label(d)}</div><div class="mb-match"><i class="mb-flame"></i></div></div>`;
const loose = `<i class="mb-loose l1"></i><i class="mb-loose l2"></i><i class="mb-loose l3"></i>`;

export default {
  id: "matchbox",
  fonts: ["Alfa Slab One", "Sancreek", "Courier Prime:wght@400;700"],
  openLabel: "Slide it open",
  openMs: 2400,
  cover: (d) => `${loose}<p class="mb-kick">A small box for ${d.e(d.you)}.<br>Contents: one very bright idea.</p>${box(d)}`,
  hero: (d) => `${loose}${box(d)}`,
  css: `
  .fmt-matchbox { --paper: #f6ecd6; --mb-ink: color-mix(in srgb, var(--c-ink) 88%, #000); }
  .fmt-matchbox.cover, .fmt-matchbox.hero2 { color: var(--c-ink); background: var(--art-tile), radial-gradient(ellipse at 50% 40%, color-mix(in srgb, var(--c-surface) 50%, #fff), color-mix(in srgb, var(--c-surface) 90%, var(--c-ink)) 90%); }
  .fmt-matchbox.hero2 { padding-top: 80px; padding-bottom: 40px; }
  .mb-kick { position: relative; z-index: 2; margin: -60px 0 22px; font: 400 16px/1.35 "Courier Prime", monospace; text-align: center; }
  .mb-box { position: relative; width: 226px; height: 330px; transform: rotate(-4deg); }
  .fmt-matchbox.hero2 .mb-box { margin: 40px 0 170px; transform: rotate(-3deg); }
  .mb-sleeve { position: absolute; inset: 0; z-index: 2; border-radius: 3px; transition: transform 1.2s cubic-bezier(.6,0,.25,1) 0.15s;
    box-shadow: 1px 1px 0 #5a2e14, 2px 2px 0 #62351a, 3px 3px 0 #5a2e14, 4px 4px 0 #4f2810, 5px 5px 0 #5a2e14, 6px 6px 0 #4a250f, 7px 7px 0 #3f1f0c, 10px 14px 18px rgba(0,0,0,0.35), 20px 30px 40px rgba(0,0,0,0.18); }
  .mb-label { position: absolute; inset: 0; padding: 7px; border-radius: 3px; overflow: hidden; background: var(--paper); }
  .mb-inner { position: relative; height: 100%; padding: 12px 12px 8px; display: flex; flex-direction: column; align-items: center; text-align: center; color: var(--mb-ink);
    background: radial-gradient(circle, color-mix(in srgb, var(--c-accent) 32%, transparent) 1.1px, transparent 1.5px) 0 0 / 5px 5px, var(--paper);
    box-shadow: 0 0 0 9px var(--c-accent2), inset 0 0 0 0 transparent; outline: 2px solid var(--mb-ink); outline-offset: -2px; border: 9px solid var(--c-accent2); }
  .mb-inner::before { content: ""; position: absolute; inset: -6px; border: 2px dotted var(--paper); pointer-events: none; }
  .mb-inner p { margin: 0; position: relative; }
  .mb-safety { font: 700 10px "Courier Prime", monospace; letter-spacing: 0.3em; text-transform: uppercase; background: var(--mb-ink); color: var(--paper); padding: 3px 8px 2px; width: 100%; }
  .mb-brand { font: 46px/1 "Alfa Slab One", serif; color: var(--c-accent2); margin-top: 6px !important; text-shadow: 2px 1.5px 0 var(--c-accent), 3px 3px 0 var(--mb-ink); letter-spacing: 0.01em; }
  .mb-brand2 { font: 22px/0.9 "Sancreek", serif; color: var(--mb-ink); margin-top: -2px !important; }
  .mb-medal { position: relative; width: 120px; height: 120px; margin: 6px 0 6px; border-radius: 50%; overflow: hidden; display: grid; place-items: center; box-shadow: 0 0 0 3px var(--mb-ink), 0 0 0 6px var(--paper), 0 0 0 8px var(--c-accent2); }
  .mb-rays { position: absolute; inset: -20%; background: repeating-conic-gradient(var(--c-accent) 0 9deg, var(--paper) 9deg 18deg); }
  .mb-art { position: absolute; width: 112%; opacity: 0.55; mix-blend-mode: multiply; }
  .mb-ini { position: relative; width: 70px; height: 70px; border-radius: 50%; display: grid; place-items: center; background: var(--paper); box-shadow: 0 0 0 3px var(--mb-ink); font: 26px/1 "Alfa Slab One", serif; color: var(--mb-ink); grid-auto-flow: column; }
  .mb-ini i { font: 15px "Sancreek", serif; color: var(--c-accent2); margin: 0 1px; }
  .mb-foot { width: 100%; padding: 6px 4px 5px; background: var(--mb-ink); color: var(--paper); clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%); }
  .mb-who { font: min(17px, calc(230px / var(--n))) / 1.1 "Alfa Slab One", serif; letter-spacing: 0.02em; color: color-mix(in srgb, var(--c-accent) 55%, var(--paper)); white-space: nowrap; }
  .mb-strike { font: 700 10.5px "Courier Prime", monospace; letter-spacing: 0.12em; text-transform: uppercase; margin-top: 2px !important; }
  .mb-made { font: 400 9px/1.2 "Courier Prime", monospace; margin-top: 5px !important; }
  .mb-tone { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(ellipse at 20% 10%, rgba(255,255,255,0.35), transparent 50%), radial-gradient(ellipse at 90% 95%, rgba(120,80,30,0.25), transparent 50%), linear-gradient(115deg, transparent 40%, rgba(255,255,255,0.15) 46%, transparent 52%); mix-blend-mode: multiply; }
  .mb-tray { position: absolute; left: 8px; right: 8px; top: 6px; bottom: 6px; z-index: 1; border-radius: 2px; transition: transform 1.2s cubic-bezier(.6,0,.25,1) 0.15s;
    background: radial-gradient(circle at 30% 40%, rgba(255,255,255,0.12), transparent 60%), repeating-linear-gradient(90deg, rgba(0,0,0,0.03) 0 2px, transparent 2px 5px), #c89a5f; box-shadow: inset 0 0 0 7px #b5864c, inset 0 0 0 8px #8f6533, inset 0 4px 10px rgba(0,0,0,0.35), 6px 8px 14px rgba(0,0,0,0.3); overflow: hidden; }
  .mb-sticks { position: absolute; left: 14px; right: 14px; top: 62px; display: flex; justify-content: space-between; }
  .mb-sticks i { position: relative; width: 9px; height: 270px; border-radius: 2px; background: linear-gradient(90deg, #d9b57e, #f0d6a6 40%, #c79c5f); box-shadow: 1px 0 1px rgba(0,0,0,0.25); transform: translateY(calc(mod(var(--i) * 7, 11) * 1px)); }
  .mb-sticks i::before { content: ""; position: absolute; left: -2px; right: -2px; top: -2px; height: 18px; border-radius: 50% 50% 40% 40%; background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--c-accent2) 50%, #fff), var(--c-accent2) 45%, color-mix(in srgb, var(--c-accent2) 55%, #000)); }
  .mb-slip { position: absolute; left: 16px; right: 16px; top: 82px; padding: 12px 10px 10px; text-align: center; color: #2a2118; transform: rotate(2deg);
    background: linear-gradient(180deg, transparent 0 49.5%, rgba(0,0,0,0.06) 50%, transparent 51%), #fffaf0; box-shadow: 0 6px 12px rgba(0,0,0,0.3); }
  .mb-slip p { margin: 0; }
  .mb-s1 { font: 700 11px "Courier Prime", monospace; letter-spacing: 0.08em; text-transform: uppercase; color: var(--c-accent2); }
  .mb-s2 { font: 23px/1 "Alfa Slab One", serif; margin: 6px 0 !important; }
  .mb-s2 i { font: 16px "Sancreek", serif; color: var(--c-accent2); }
  .mb-s3 { font: 400 12.5px/1.3 "Courier Prime", monospace; }
  .mb-s4 { font: 700 12px "Courier Prime", monospace; margin-top: 6px !important; color: var(--c-accent2); }
  .mb-match { position: absolute; z-index: 3; right: -30px; top: 150px; width: 9px; height: 130px; border-radius: 2px; background: linear-gradient(90deg, #d9b57e, #f0d6a6 40%, #c79c5f); transform: rotate(16deg); box-shadow: 3px 5px 6px rgba(0,0,0,0.3); transition: transform 0.7s cubic-bezier(.3,.7,.3,1.2) 0.9s, opacity 0.3s 0.9s; }
  .fmt-matchbox.cover .mb-match { opacity: 0; transform: translate(30px, 90px) rotate(40deg); }
  .fmt-matchbox.open .mb-match { opacity: 1; transform: rotate(16deg); }
  .mb-match::before { content: ""; position: absolute; left: -2px; right: -2px; top: -2px; height: 18px; border-radius: 50% 50% 40% 40%; background: radial-gradient(circle at 35% 30%, #6a6a6a, #2a2a2a); }
  .mb-flame { position: absolute; left: 50%; top: -38px; width: 22px; height: 38px; margin-left: -11px; border-radius: 50% 50% 45% 45% / 65% 65% 35% 35%; background: radial-gradient(ellipse at 50% 80%, #fff 0 12%, #ffe27a 22%, #ff9a1f 50%, rgba(255,80,0,0.6) 70%, transparent 72%); filter: drop-shadow(0 0 10px #ffb02e) drop-shadow(0 0 24px rgba(255,150,40,0.6)); transform-origin: 50% 100%; animation: mb-flick 0.18s ease-in-out infinite alternate; }
  @keyframes mb-flick { from { transform: scale(1, 1) skewX(-3deg); } to { transform: scale(0.94, 1.06) skewX(3deg); } }
  .mb-loose { position: absolute; width: 8px; height: 110px; border-radius: 2px; background: linear-gradient(90deg, #d9b57e, #f0d6a6 40%, #c79c5f); box-shadow: 3px 5px 6px rgba(0,0,0,0.22); }
  .mb-loose::before { content: ""; position: absolute; left: -2px; right: -2px; top: -2px; height: 16px; border-radius: 50% 50% 40% 40%; background: var(--c-accent2); }
  .mb-loose.l1 { left: 30px; top: 16%; transform: rotate(-38deg); } .mb-loose.l2 { right: 28px; top: 58%; transform: rotate(64deg); }
  .mb-loose.l3 { right: 46px; top: 12%; transform: rotate(18deg); } .mb-loose.l3::before { background: radial-gradient(circle at 35% 30%, #6a6a6a, #222); }
  .fmt-matchbox.cover .mb-flame { opacity: 0; transform: scale(0.1); animation: none; }
  .fmt-matchbox.cover .mb-match::before { background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--c-accent2) 50%, #fff), var(--c-accent2) 45%, color-mix(in srgb, var(--c-accent2) 55%, #000)); }
  .fmt-matchbox.open .mb-sleeve, .fmt-matchbox.hero2 .mb-sleeve { transform: translateY(-90px); }
  .fmt-matchbox.open .mb-tray, .fmt-matchbox.hero2 .mb-tray { transform: translateY(170px); }
  .fmt-matchbox.cover .mb-box { transition: transform 1.2s cubic-bezier(.6,0,.25,1) 0.15s; }
  .fmt-matchbox.open .mb-box { transform: rotate(-3deg) translateY(-95px); }
  .fmt-matchbox.open .mb-flame { animation: mb-light 0.5s cubic-bezier(.2,.8,.3,1.4) 1.45s forwards, mb-flick 0.18s ease-in-out 1.95s infinite alternate; }
  .fmt-matchbox.open .mb-match::before { transition: background 0.2s 1.45s; background: radial-gradient(circle at 35% 30%, #6a6a6a, #2a2a2a); }
  @keyframes mb-light { 0% { opacity: 1; transform: scale(0.1); filter: brightness(3); } 100% { opacity: 1; transform: none; } }
  .fmt-matchbox.open .mb-kick { transition: opacity 0.4s; opacity: 0; }
  `,
};
