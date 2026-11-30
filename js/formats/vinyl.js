const deck = (d) => `
  <p class="vn-now">Now playing</p>
  <div class="vn-deck">
    <div class="vn-rec"><div class="vn-label">${d.art.center()}<span>${d.e(d.gi)} + ${d.e(d.bi)}<small>Side A</small></span></div></div>
    <div class="vn-arm"><i></i></div>
  </div>
  <h1 class="vn-title">The Wedding of ${d.e(d.groom)} and ${d.e(d.bride)}</h1>
  <ol class="vn-tracks">${d.events.slice(0, 5).map((e, i) => `<li><span>${String(i + 1).padStart(2, "0")}</span>${d.e(e.name)}<em>${d.e(e.short)}</em></li>`).join("")}</ol>`;

export default {
  id: "vinyl",
  fonts: ["Righteous", "Mukta:wght@400;600"],
  openLabel: "Drop the needle",
  openMs: 2100,
  cover: deck,
  hero: (d) => `${deck(d)}<p class="vn-foot">Recorded live in ${d.e(d.city)}. ${d.weekday}, ${d.day} ${d.month} ${d.year}.</p>`,
  css: `
  .fmt-vinyl.cover, .fmt-vinyl.hero2 { background: var(--art-tile), radial-gradient(circle at 50% 30%, var(--c-surface), var(--c-page) 70%); color: var(--c-ink); }
  .vn-now { font: 600 13px "Mukta", sans-serif; letter-spacing: 0.14em; text-transform: uppercase; color: var(--c-accent); margin: 0 0 14px; }
  .vn-deck { position: relative; width: 310px; height: 310px; }
  .vn-rec { position: absolute; inset: 0; border-radius: 50%; display: grid; place-items: center; animation: vn-spin 3.2s linear infinite;
    background: conic-gradient(from 30deg, rgba(255,255,255,0.14), transparent 12%, rgba(255,255,255,0.1) 26%, transparent 40%, rgba(255,255,255,0.14) 55%, transparent 70%, rgba(255,255,255,0.1) 85%, transparent),
      repeating-radial-gradient(circle, #121212 0 2px, #1c1c1c 2px 3px); box-shadow: 0 20px 40px rgba(0,0,0,0.55), inset 0 0 0 6px #0b0b0b; }
  @keyframes vn-spin { to { transform: rotate(360deg); } }
  .vn-label { position: relative; width: 118px; height: 118px; border-radius: 50%; overflow: hidden; display: grid; place-items: center; background: var(--c-accent); box-shadow: inset 0 0 0 4px color-mix(in srgb, var(--c-accent) 70%, #000); }
  .vn-label svg { position: absolute; width: 150%; opacity: 0.45; }
  .vn-label span { position: relative; font: 400 22px/1 "Righteous", sans-serif; color: #fff; text-align: center; }
  .vn-label small { display: block; font: 600 9px "Mukta", sans-serif; letter-spacing: 0.1em; text-transform: uppercase; margin-top: 4px; }
  .vn-label::after { content: ""; position: absolute; width: 10px; height: 10px; border-radius: 50%; background: #0b0b0b; }
  .vn-arm { position: absolute; right: -26px; top: -20px; width: 40px; height: 230px; transform-origin: 20px 20px; transform: rotate(-26deg); transition: transform 0.9s cubic-bezier(.5,0,.3,1); }
  .vn-arm::before { content: ""; position: absolute; left: 6px; top: 6px; width: 28px; height: 28px; border-radius: 50%; background: radial-gradient(circle, #d8d8d8, #7c7c7c); box-shadow: 0 4px 8px rgba(0,0,0,0.5); }
  .vn-arm i { position: absolute; left: 17px; top: 20px; width: 6px; height: 190px; border-radius: 3px; background: linear-gradient(90deg, #8a8a8a, #e6e6e6, #8a8a8a); }
  .vn-arm i::after { content: ""; position: absolute; left: -8px; bottom: -14px; width: 22px; height: 30px; border-radius: 4px; background: linear-gradient(#cfcfcf, #6f6f6f); transform: rotate(18deg); }
  .open .vn-arm { transform: rotate(4deg); }
  .open .vn-rec { animation-duration: 0.6s; }
  .vn-title { margin: 26px 0 10px; font: 400 30px/1.1 "Righteous", sans-serif; text-align: center; max-width: 340px; }
  .vn-tracks { list-style: none; padding: 0; margin: 0; width: 320px; }
  .vn-tracks li { display: flex; align-items: baseline; gap: 10px; padding: 5px 0; border-bottom: 1px solid color-mix(in srgb, var(--c-ink) 14%, transparent); font: 600 16px "Mukta", sans-serif; text-align: left; }
  .vn-tracks span { color: var(--c-accent); font-size: 13px; width: 20px; } .vn-tracks em { margin-left: auto; font: 400 13px "Mukta", sans-serif; opacity: 0.7; font-style: normal; }
  .cover .vn-tracks li:nth-child(n+4) { display: none; }
  .cover .vn-tracks { margin-bottom: 90px; }
  .cover .vn-deck { width: 280px; height: 280px; }
  .vn-foot { font: 400 15px "Mukta", sans-serif; opacity: 0.8; margin: 16px 0 0; }
  `,
};
