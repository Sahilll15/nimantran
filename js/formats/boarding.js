const plane = `<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="currentColor" d="M60 30.5c0-2-1.6-3.5-3.6-3.5H40.5L27 6h-6l7 21H15l-5-6H5l3.5 11L5 43h5l5-6h13l-7 21h6l13.5-21h15.9c2 0 3.6-1.5 3.6-3.5z"/></svg>`;
const pass = (d) => {
  const code = (d.city || "WED").replace(/[^a-z]/gi, "").slice(0, 3).toUpperCase().padEnd(3, "X");
  return `
  <div class="bp">
    <div class="bp-main">
      <div class="bp-art">${d.art.center()}</div>
      <div class="bp-head"><span class="bp-air">${plane}Shaadi Air</span><span>Boarding pass</span></div>
      <div class="bp-route">
        <div><b>HOME</b><small>Wherever you are</small></div>
        <span class="bp-line">${plane}</span>
        <div class="r"><b>${code}</b><small>${d.e(d.city)}</small></div>
      </div>
      <div class="bp-grid">
        <div><small>Passenger</small><b>${d.e((d.guest || "You").toUpperCase())}</b></div>
        <div><small>Flight</small><b>${d.e(d.gi)}${d.e(d.bi)} ${d.day}${d.mm}</b></div>
        <div><small>Date</small><b>${d.day} ${d.monthShort.toUpperCase()}</b></div>
        <div><small>Boarding</small><b>${d.e(d.time.toUpperCase())}</b></div>
        <div><small>Gate</small><b>MANDAP</b></div>
        <div><small>Seat</small><b>FRONT ROW</b></div>
      </div>
    </div>
    <div class="bp-stub">
      <div><small>Couple</small><b>${d.e(d.groom)} &amp; ${d.e(d.bride)}</b><small class="bp-class">Class: Family</small></div>
      <div class="bp-code"></div>
    </div>
  </div>`;
};

export default {
  id: "boarding",
  fonts: ["Barlow Condensed:wght@400;600;800"],
  openLabel: "Board now",
  openMs: 2200,
  cover: (d) => `<div class="bp-sky"><i></i><i></i><i></i><i></i></div>${pass(d)}<span class="bp-fly">${plane}</span>`,
  hero: (d) => `<div class="bp-sky"><i></i><i></i><i></i><i></i></div>${pass(d)}<p class="bp-note">Your invite to ${d.e(d.groom)} and ${d.e(d.bride)}'s wedding. Please be at the gate by ${d.e(d.time)}.</p>`,
  css: `
  .fmt-boarding.cover, .fmt-boarding.hero2 { background: linear-gradient(170deg, color-mix(in srgb, var(--c-accent) 30%, var(--c-surface)), var(--c-page) 70%); }
  .bp-sky { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
  .bp-sky i { position: absolute; width: 220px; height: 70px; border-radius: 50%; background: #fff; opacity: 0.75; filter: blur(14px); animation: bp-drift 22s linear infinite; }
  .bp-sky i:nth-child(1) { top: 8%; left: -30%; } .bp-sky i:nth-child(2) { top: 26%; left: 40%; animation-duration: 30s; }
  .bp-sky i:nth-child(3) { top: 74%; left: -10%; animation-duration: 26s; } .bp-sky i:nth-child(4) { top: 88%; left: 60%; animation-duration: 34s; }
  @keyframes bp-drift { to { transform: translateX(160vw); } }
  .bp { position: relative; width: 330px; font-family: "Barlow Condensed", sans-serif; color: #1c2230; filter: drop-shadow(0 24px 30px color-mix(in srgb, var(--c-ink) 28%, transparent)); transition: transform 0.9s cubic-bezier(.6,0,.3,1) 0.9s, opacity 0.6s 1.1s; }
  .bp-main, .bp-stub { position: relative; background: #fff; overflow: hidden; }
  .bp-main { border-radius: 18px 18px 0 0; padding: 18px 20px 16px; -webkit-mask: radial-gradient(circle 12px at 0 100%, transparent 98%, #000) , radial-gradient(circle 12px at 100% 100%, transparent 98%, #000); -webkit-mask-composite: source-in; mask-composite: intersect; }
  .bp-stub { border-radius: 0 0 18px 18px; padding: 14px 20px 18px; display: flex; justify-content: space-between; align-items: center; gap: 12px; border-top: 2px dashed #c9ced8; -webkit-mask: radial-gradient(circle 12px at 0 0, transparent 98%, #000), radial-gradient(circle 12px at 100% 0, transparent 98%, #000); -webkit-mask-composite: source-in; mask-composite: intersect; transition: transform 0.7s cubic-bezier(.5,0,.6,1) 0.15s, opacity 0.5s 0.3s; transform-origin: 0 0; }
  .bp-art { position: absolute; right: -60px; bottom: -70px; width: 260px; opacity: 0.13; }
  .bp-head { position: relative; display: flex; justify-content: space-between; align-items: center; font-size: 14px; font-weight: 600; text-transform: uppercase; color: #6b7384; letter-spacing: 0.06em; }
  .bp-air { display: inline-flex; align-items: center; gap: 6px; font-size: 20px; font-weight: 800; color: var(--c-accent); letter-spacing: 0.02em; text-transform: none; }
  .bp-air svg { width: 22px; transform: rotate(-45deg); }
  .bp-route { position: relative; display: flex; align-items: center; justify-content: space-between; margin: 14px 0 12px; }
  .bp-route b { display: block; font-size: 52px; font-weight: 800; line-height: 1; color: #121826; }
  .bp-route small { font-size: 13px; color: #6b7384; } .bp-route .r { text-align: right; }
  .bp-line { flex: 1; margin: 0 10px; height: 2px; background: repeating-linear-gradient(90deg, #c9ced8 0 6px, transparent 6px 11px); position: relative; color: var(--c-accent); }
  .bp-line svg { position: absolute; left: 50%; top: 50%; width: 30px; transform: translate(-50%, -50%); }
  .bp-grid { position: relative; display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px 8px; }
  .bp-grid small, .bp-stub small { display: block; font-size: 12px; font-weight: 600; text-transform: uppercase; color: #6b7384; letter-spacing: 0.06em; }
  .bp-grid b { font-size: 20px; font-weight: 800; line-height: 1.05; }
  .bp-stub b { display: block; font-size: 22px; font-weight: 800; }
  .bp-class { color: var(--c-accent) !important; }
  .bp-code { width: 110px; height: 44px; flex: none; background: repeating-linear-gradient(90deg, #121826 0 2px, transparent 2px 4px, #121826 4px 5px, transparent 5px 8px, #121826 8px 11px, transparent 11px 12px); }
  .bp-fly { position: absolute; left: -80px; top: 46%; width: 70px; color: var(--c-ink); opacity: 0; }
  .open .bp-stub { transform: translateY(70px) rotate(10deg); opacity: 0; }
  .open .bp { transform: translateY(-120vh); opacity: 0; }
  .open .bp-fly { animation: bp-fly 1.5s cubic-bezier(.5,0,.4,1) 0.5s forwards; }
  @keyframes bp-fly { 0% { opacity: 1; transform: translate(0, 0) rotate(-12deg); } 100% { opacity: 1; transform: translate(620px, -380px) rotate(-30deg) scale(1.6); } }
  .bp-note { position: relative; max-width: 320px; margin: 26px auto 0; font: 600 19px/1.3 "Barlow Condensed", sans-serif; color: var(--c-ink); }
  `,
};
