const phoneIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>`;

export default {
  id: "call",
  fonts: ["Mukta:wght@300;400;600"],
  openMs: 1300,
  cover: (d) => `
    <div class="cl-bg"><i></i><i></i><i></i></div>
    <div class="cl-top">
      <p class="cl-small">Wedding invite</p>
      <h1 class="cl-name">${d.e(d.groom)} &amp; ${d.e(d.bride)}</h1>
      <p class="cl-small cl-calling">calling ${d.e(d.guest || "you")}</p>
    </div>
    <div class="cl-avatar"><div class="cl-ring">${d.art.center()}</div><span>${d.e(d.gi)}${d.e(d.bi)}</span></div>
    <p class="cl-note" aria-live="polite"></p>
    <div class="cl-btns">
      <button type="button" class="cl-btn cl-no" aria-label="Decline"><span>${phoneIcon}</span>Decline</button>
      <button type="button" class="cl-btn cl-yes" id="openBtn" aria-label="Accept"><span>${phoneIcon}</span>Accept</button>
    </div>
    <div class="cl-wipe"></div>`,
  hero: (d) => `
    <div class="cl-bg"><i></i><i></i><i></i></div>
    <div class="cl-avatar cl-hero-av"><div class="cl-ring">${d.art.center()}</div><span>${d.e(d.gi)}${d.e(d.bi)}</span></div>
    <p class="cl-small">Call connected</p>
    <h1 class="cl-name">${d.e(d.groom)} &amp; ${d.e(d.bride)}</h1>
    <p class="cl-msg">"${d.e(d.guest || "Hey")}, we're getting married on ${d.weekday}, ${d.day} ${d.month} in ${d.e(d.city)}. You have to be there."</p>`,
  mount(root) {
    const no = root.querySelector(".cl-no"), note = root.querySelector(".cl-note");
    if (no) no.onclick = () => { note.textContent = "This call can't be declined. Pick up."; root.classList.remove("cl-shake"); void root.offsetWidth; root.classList.add("cl-shake"); navigator.vibrate?.([30, 40, 30]); };
  },
  css: `
  .fmt-call.cover, .fmt-call.hero2 { background: var(--c-page); color: var(--c-ink); }
  .cl-bg { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
  .cl-bg i { position: absolute; width: 380px; height: 380px; border-radius: 50%; filter: blur(70px); opacity: 0.55; animation: cl-float 9s ease-in-out infinite alternate; }
  .cl-bg i:nth-child(1) { background: var(--c-accent); top: -80px; left: -120px; }
  .cl-bg i:nth-child(2) { background: var(--c-accent2); bottom: -120px; right: -140px; animation-delay: -4s; }
  .cl-bg i:nth-child(3) { background: var(--c-surface); top: 40%; left: 30%; width: 260px; height: 260px; }
  @keyframes cl-float { to { transform: translate(40px, 30px) scale(1.15); } }
  .cl-top { position: absolute; top: 13%; left: 0; right: 0; text-align: center; }
  .cl-small { font: 400 17px "Mukta", sans-serif; opacity: 0.78; margin: 0; position: relative; }
  .cl-name { position: relative; margin: 6px 0; font: 300 40px/1.1 "Mukta", sans-serif; letter-spacing: -0.01em; }
  .cl-calling::after { content: "..."; display: inline-block; width: 1.2em; text-align: left; animation: cl-dots 1.4s steps(4) infinite; clip-path: inset(0 100% 0 0); }
  @keyframes cl-dots { to { clip-path: inset(0 -10% 0 0); } }
  .cl-avatar { position: relative; width: 168px; height: 168px; display: grid; place-items: center; margin-top: -10px; }
  .cl-avatar::before, .cl-avatar::after { content: ""; position: absolute; inset: -14px; border-radius: 50%; border: 2px solid color-mix(in srgb, var(--c-ink) 40%, transparent); animation: cl-pulse 2s ease-out infinite; }
  .cl-avatar::after { animation-delay: 1s; }
  @keyframes cl-pulse { from { transform: scale(0.9); opacity: 1; } to { transform: scale(1.5); opacity: 0; } }
  .cl-ring { position: absolute; inset: 0; border-radius: 50%; overflow: hidden; background: color-mix(in srgb, var(--c-surface) 80%, #000); box-shadow: 0 0 0 3px var(--gold-1); }
  .cl-ring svg { width: 140%; margin: -20%; }
  .cl-avatar span { position: relative; font: 600 48px "Mukta", sans-serif; color: var(--c-ink); text-shadow: 0 2px 12px rgba(0,0,0,0.5); }
  .cl-note { position: absolute; top: 64%; left: 0; right: 0; text-align: center; font: 600 16px "Mukta", sans-serif; color: var(--c-accent); min-height: 1.4em; }
  .cl-btns { position: absolute; bottom: 9%; left: 0; right: 0; display: flex; justify-content: space-around; padding: 0 40px; }
  .cl-btn { display: flex; flex-direction: column; align-items: center; gap: 8px; background: none; border: 0; color: var(--c-ink); font: 400 15px "Mukta", sans-serif; cursor: pointer; }
  .cl-btn span { width: 76px; height: 76px; border-radius: 50%; display: grid; place-items: center; color: #fff; }
  .cl-btn svg { width: 34px; }
  .cl-no span { background: #ff3b30; } .cl-no svg { transform: rotate(135deg); }
  .cl-yes span { background: #34c759; animation: cl-ring 1.2s ease-in-out infinite; }
  @keyframes cl-ring { 0%, 100% { transform: rotate(0); } 10%, 30% { transform: rotate(-14deg); } 20%, 40% { transform: rotate(14deg); } 50% { transform: rotate(0); } }
  .cl-shake .cover-inner { animation: cl-shake 0.4s; }
  @keyframes cl-shake { 25% { transform: translateX(-10px); } 75% { transform: translateX(10px); } }
  .cl-wipe { position: absolute; right: calc(40px + 38px); bottom: calc(9% + 60px); width: 10px; height: 10px; border-radius: 50%; background: var(--c-accent); transform: scale(0); z-index: 6; }
  .open .cl-wipe { transform: scale(260); transition: transform 1s cubic-bezier(.6,0,.4,1); }
  .fmt-call.hero2 .cl-hero-av { margin: 0 0 26px; }
  .cl-msg { position: relative; max-width: 330px; margin: 18px auto 0; padding: 14px 18px; border-radius: 20px 20px 20px 6px; background: color-mix(in srgb, var(--c-surface) 85%, transparent); font: 400 18px/1.4 "Mukta", sans-serif; text-align: left; backdrop-filter: blur(8px); }
  `,
};
