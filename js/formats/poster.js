const poster = (d, leader) => `
  <div class="pst">
    <div class="pst-beams"><i></i><i></i></div>
    <div class="pst-art">${d.art.center()}</div>
    <p class="pst-pre">The ${d.e(d.surnames[0])} and ${d.e(d.surnames[1])} families present</p>
    <h1 class="pst-title"><span>${d.e(d.groom)}</span><em>weds</em><span>${d.e(d.bride)}</span></h1>
    <p class="pst-tag">Two families. One shaadi. No interval.</p>
    <p class="pst-date"><small>In cinemas</small>${d.day} ${d.month} ${d.year}</p>
    <div class="pst-credits">
      <p>Starring <b>${d.e(d.groom)}</b> and <b>${d.e(d.bride)}</b></p>
      <p>With <b>${d.e(d.guest || "you")}</b> in a special appearance</p>
      <p>Choreography by the baraat  Catering by every aunty's opinion  Shot on location in ${d.e(d.city)}</p>
    </div>
    ${leader ? `<div class="pst-leader"><div class="pst-sweep"></div><span class="pst-num">3</span></div>` : ""}
    <div class="pst-grain"></div>
  </div>`;

export default {
  id: "poster",
  fonts: ["Anton", "Playfair Display:ital,wght@1,700"],
  openLabel: "Play the trailer",
  openMs: 2500,
  cover: (d) => poster(d, true),
  hero: (d) => poster(d, false),
  onOpen(root) {
    const n = root.querySelector(".pst-num");
    [["2", 650], ["1", 1300]].forEach(([v, t]) => setTimeout(() => { if (n) n.textContent = v; }, t));
  },
  css: `
  .fmt-poster .pst { position: relative; width: 100%; height: 100%; min-height: 86svh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 40px 22px 120px; overflow: hidden; text-align: center;
    background: radial-gradient(ellipse at 50% 30%, color-mix(in srgb, var(--c-surface) 90%, var(--c-accent) 10%), var(--c-page) 70%); color: var(--c-ink); }
  .fmt-poster.hero2 { padding: 0; }
  .pst-beams i { position: absolute; bottom: -10%; width: 70%; height: 130%; background: conic-gradient(from 160deg at 50% 100%, transparent 0deg, color-mix(in srgb, var(--c-accent2) 28%, transparent) 14deg, transparent 32deg); filter: blur(6px); transform-origin: 50% 100%; animation: pst-sway 7s ease-in-out infinite alternate; }
  .pst-beams i:first-child { left: -25%; } .pst-beams i:last-child { right: -25%; animation-delay: -3.5s; transform: scaleX(-1); }
  @keyframes pst-sway { from { rotate: -8deg; } to { rotate: 8deg; } }
  .pst-art { position: absolute; top: 6%; left: 50%; width: 120%; transform: translateX(-50%); opacity: 0.22; }
  .pst > p, .pst > h1, .pst > div:not(.pst-beams):not(.pst-art):not(.pst-grain):not(.pst-leader) { position: relative; }
  .pst-pre { font: 500 13px "Mukta", sans-serif; letter-spacing: 0.04em; margin: 0 0 14px; opacity: 0.85; }
  .pst-title { margin: 0; font: 400 clamp(74px, 23vw, 112px)/0.86 "Anton", sans-serif; text-transform: uppercase; }
  .pst-title span { display: block; background: var(--foil); background-size: 200% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 4px 0 rgba(0,0,0,0.5)); }
  .pst-title em { display: block; font: italic 700 34px "Playfair Display", serif; color: var(--c-accent); margin: 6px 0; }
  .pst-tag { font: italic 700 19px "Playfair Display", serif; margin: 18px 0 8px; }
  .pst-date { margin: 8px 0 0; font: 400 34px "Anton", sans-serif; letter-spacing: 0.03em; color: var(--c-accent); }
  .pst-date small { display: block; font: 600 12px "Mukta", sans-serif; letter-spacing: 0.12em; text-transform: uppercase; color: var(--c-ink); opacity: 0.8; }
  .pst-credits { position: absolute !important; left: 16px; right: 16px; bottom: 26px; font: 400 15px/1.05 "Anton", sans-serif; text-transform: uppercase; letter-spacing: 0.02em; opacity: 0.8; transform: scaleY(1.25); }
  .pst-credits p { margin: 0 0 2px; } .pst-credits b { font-weight: 400; color: var(--c-accent); }
  .cover .pst-credits { display: none; }
  .cover .pst { padding-bottom: 150px; }
  .cover .pst-title { font-size: clamp(64px, 19vw, 92px); }
  .pst-grain { position: absolute; inset: 0; pointer-events: none; opacity: 0.12; background: repeating-radial-gradient(circle at 30% 40%, #fff 0 0.6px, transparent 0.8px 3px); mix-blend-mode: overlay; }
  .pst-leader { position: absolute; inset: 0; z-index: 5; display: grid; place-items: center; background: #d9d4c4; opacity: 0; pointer-events: none; }
  .pst-sweep { position: absolute; width: 520px; height: 520px; border-radius: 50%; background: conic-gradient(#8b8576 var(--sw), transparent var(--sw)); }
  .pst-leader::before { content: ""; position: absolute; width: 300px; height: 300px; border-radius: 50%; box-shadow: 0 0 0 4px #1a1a1a, 0 0 0 26px #d9d4c4, 0 0 0 30px #1a1a1a; z-index: 1; }
  .pst-leader::after { content: ""; position: absolute; inset: 0; background: linear-gradient(#1a1a1a, #1a1a1a) center / 3px 100% no-repeat, linear-gradient(#1a1a1a, #1a1a1a) center / 100% 3px no-repeat; }
  .pst-num { position: relative; z-index: 2; font: 400 190px/1 "Anton", sans-serif; color: #1a1a1a; }
  .open .pst-leader { opacity: 1; transition: opacity 0.15s; }
  .open .pst-sweep { animation: pst-sweep 0.65s linear 3; }
  @keyframes pst-sweep { from { --sw: 0deg; } to { --sw: 360deg; } }
  @property --sw { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
  `,
};
