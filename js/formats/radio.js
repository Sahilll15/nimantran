const stations = (d) => {
  const names = (d.events.length ? d.events.map((e) => e.name) : ["Haldi", "Mehendi", "Sangeet", "Wedding", "Reception"]).slice(0, 5);
  let lock = names.findIndex((n) => /wed|shaadi|vivah|phere|शादी|विवाह/i.test(n));
  if (lock < 0) lock = Math.min(3, names.length - 1);
  const pos = (i) => (names.length === 1 ? 50 : 11 + (78 * i) / (names.length - 1));
  return { names, lock, pos, at: pos(lock) };
};

const radio = (d, live) => {
  const s = stations(d);
  return `
  <div class="rd-radio" style="--lock:${s.at}%">
    <div class="rd-strap"><i></i><i></i></div>
    <div class="rd-bezel"><div class="rd-body">
      <div class="rd-dial">
        <div class="rd-names">${s.names.map((n, i) => `<span class="${i === s.lock ? "on" : ""}" style="left:${s.pos(i)}%">${d.e(n)}</span>`).join("")}</div>
        <div class="rd-ruler"></div>
        <div class="rd-nums"><span>88</span><span>92</span><span>96</span><span>100</span><span>104</span><span>108</span></div>
        <i class="rd-needle"></i>
        <i class="rd-glass"></i>
      </div>
      <div class="rd-low">
        <div class="rd-grille"><div class="rd-cone"></div><span class="rd-badge">${d.e(d.groom)}${d.groom.length + d.bride.length > 13 ? "<br>" : " "}&amp; ${d.e(d.bride)}</span></div>
        <div class="rd-ctrl">
          <div class="rd-knob big"><i></i></div>
          <div class="rd-eye"><i></i><small>Tuned</small></div>
          <div class="rd-knob small"><i></i></div>
          <p class="rd-band">Shaadi FM<b>${String(d.day).padStart(2, "0")}.${d.mm} MHz</b></p>
        </div>
      </div>
    </div></div>
    ${live ? `<div class="rd-waves"><i></i><i></i><i></i></div><div class="rd-notes"><b>&#9834;</b><b>&#9835;</b><b>&#9834;</b></div>` : ""}
  </div>`;
};

export default {
  id: "radio",
  fonts: ["Yellowtail", "Josefin Sans:wght@400;600;700"],
  openLabel: "Tune in",
  openMs: 2500,
  cover: (d) => `
    <div class="rd-room"></div>
    <div class="rd-wrap">
      <p class="rd-kick">${d.e(d.guest || "Dost")}, stay tuned</p>
      ${radio(d, true)}
      <div class="rd-shelf"></div>
      <p class="rd-live"><span class="rd-dot"></span>Live tonight: the ${d.e(d.groom)} and ${d.e(d.bride)} show</p>
    </div>`,
  hero: (d) => `
    <div class="rd-room"></div>
    <div class="rd-wrap">
      ${radio(d, false)}
      <div class="rd-shelf"></div>
      <div class="rd-guide">
        <p class="rd-gh">Programme guide</p>
        ${d.events.slice(0, 5).map((e) => `<p class="rd-row"><span>${d.e(e.short)}</span><b>${d.e(e.name)}</b><em>Live</em></p>`).join("")}
        <p class="rd-foot">Broadcasting live from ${d.e(d.venue || d.city)}. ${d.weekday}, ${d.day} ${d.month}, ${d.e(d.time)}. No ads, only dhol.</p>
      </div>
    </div>`,
  css: `
  .fmt-radio { --rd-body: color-mix(in srgb, var(--c-accent2) 50%, #2a140a); }
  .fmt-radio.cover, .fmt-radio.hero2 { color: var(--c-ink); background: radial-gradient(ellipse 70% 45% at 50% 32%, color-mix(in srgb, var(--c-accent) 22%, transparent), transparent 70%), var(--art-tile), var(--c-page); }
  .fmt-radio.hero2 { padding-top: 84px; justify-content: flex-start; }
  .rd-wrap { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; }
  .fmt-radio.cover .rd-wrap { margin-top: -70px; }
  .rd-kick { margin: 0 0 6px; font: 32px "Yellowtail", cursive; color: var(--c-accent); text-shadow: 0 0 18px color-mix(in srgb, var(--c-accent) 50%, transparent); }
  .rd-radio { position: relative; width: 344px; padding-top: 44px; }
  .rd-strap { position: absolute; left: 44px; right: 44px; top: 0; height: 64px; border: 9px solid #3b2414; border-bottom: 0; border-radius: 40px 40px 0 0; box-shadow: inset 0 2px 0 rgba(255,255,255,0.12), 0 2px 0 rgba(0,0,0,0.5); }
  .rd-strap::before { content: ""; position: absolute; inset: -9px; border: 1.5px dashed rgba(255,230,190,0.35); border-bottom: 0; border-radius: 40px 40px 0 0; }
  .rd-strap i { position: absolute; bottom: -10px; width: 16px; height: 16px; border-radius: 50%; border: 4px solid #c9cdd2; background: transparent; }
  .rd-strap i:first-child { left: -21px; } .rd-strap i:last-child { right: -21px; }
  .rd-bezel { position: relative; padding: 4px; border-radius: 26px; background: var(--foil); box-shadow: 0 30px 50px rgba(0,0,0,0.6), 0 8px 14px rgba(0,0,0,0.5); }
  .rd-body { position: relative; padding: 14px; border-radius: 22px; overflow: hidden;
    background: radial-gradient(ellipse at 30% 0%, rgba(255,255,255,0.18), transparent 50%), radial-gradient(circle, rgba(0,0,0,0.18) 0.8px, transparent 1.2px) 0 0 / 4px 4px, radial-gradient(circle, rgba(255,255,255,0.06) 0.8px, transparent 1.2px) 2px 2px / 4px 4px, var(--rd-body);
    box-shadow: inset 0 2px 2px rgba(255,255,255,0.25), inset 0 -6px 12px rgba(0,0,0,0.45); }
  .rd-dial { position: relative; height: 70px; border-radius: 10px; overflow: hidden; background: radial-gradient(ellipse at 50% 120%, color-mix(in srgb, var(--c-accent) 35%, #3a2508), #120b04 80%); box-shadow: 0 0 0 3px #15100a, 0 0 0 5px #b9bec4, inset 0 3px 8px rgba(0,0,0,0.8); transition: filter 0.3s; }
  .rd-names { position: absolute; left: 0; right: 0; top: 7px; height: 16px; }
  .rd-names span { position: absolute; transform: translateX(-50%); font: 600 9.5px/16px "Josefin Sans", sans-serif; letter-spacing: 0.02em; text-transform: uppercase; color: color-mix(in srgb, #ffe3ad 75%, transparent); white-space: nowrap; }
  .rd-names span.on { color: #fff6d8; text-shadow: 0 0 6px var(--c-accent), 0 0 12px var(--c-accent); }
  .rd-ruler { position: absolute; left: 6%; right: 6%; top: 28px; height: 14px; background: repeating-linear-gradient(90deg, #ffe3ad 0 1px, transparent 1px 7px) 0 6px / 100% 8px no-repeat, repeating-linear-gradient(90deg, #ffe3ad 0 1.5px, transparent 1.5px 35px) 0 0 / 100% 14px no-repeat; opacity: 0.7; }
  .rd-nums { position: absolute; left: 6%; right: 6%; bottom: 6px; display: flex; justify-content: space-between; font: 700 11px "Josefin Sans", sans-serif; color: #ffe3ad; opacity: 0.75; }
  .rd-needle { position: absolute; top: 25px; bottom: 3px; left: var(--lock); width: 2.5px; margin-left: -1px; border-radius: 2px; background: #ff3b2a; box-shadow: 0 0 8px #ff3b2a; }
  .rd-glass { position: absolute; inset: 0; background: linear-gradient(170deg, rgba(255,255,255,0.18), transparent 40%); pointer-events: none; }
  .rd-low { display: flex; gap: 14px; margin-top: 16px; }
  .rd-grille { position: relative; flex: 1; height: 128px; border-radius: 14px; overflow: hidden; display: grid; place-items: center;
    background: radial-gradient(circle, #0c0806 1.7px, transparent 2.2px) 0 0 / 7px 7px, var(--foil); box-shadow: 0 0 0 2px #15100a, inset 0 0 0 3px rgba(255,255,255,0.35), inset 0 -10px 20px rgba(0,0,0,0.4); }
  .rd-cone { position: absolute; inset: 0; background: radial-gradient(circle at 50% 50%, transparent 30%, rgba(0,0,0,0.25) 70%); }
  .rd-badge { position: relative; padding: 3px 14px 5px; max-width: 94%; overflow: hidden; text-align: center; font: 24px/1 "Yellowtail", cursive; white-space: nowrap; color: #ffe9c4; text-shadow: 0 1px 0 #000; border-radius: 18px; background: linear-gradient(#2a1a10, #120a05); box-shadow: 0 0 0 2px #15100a, 0 0 0 4px #c9cdd2, 0 4px 8px rgba(0,0,0,0.6); transform: rotate(-5deg); }
  .rd-ctrl { position: relative; width: 116px; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: auto auto 1fr; gap: 8px 6px; align-items: center; justify-items: center; }
  .rd-knob { position: relative; border-radius: 50%; background: repeating-conic-gradient(#d7dbe0 0 4deg, #8d939a 4deg 8deg); box-shadow: 0 4px 6px rgba(0,0,0,0.6), inset 0 0 0 2px rgba(0,0,0,0.25); }
  .rd-knob i { position: absolute; inset: 18%; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #fff, #c7ccd2 40%, #8a9097); box-shadow: inset 0 -2px 3px rgba(0,0,0,0.3); }
  .rd-knob i::after { content: ""; position: absolute; left: 50%; top: 6%; width: 3px; height: 32%; margin-left: -1.5px; border-radius: 2px; background: var(--c-accent2); }
  .rd-knob.big { width: 64px; height: 64px; grid-column: 1 / 3; }
  .rd-knob.small { width: 38px; height: 38px; }
  .rd-eye { display: flex; flex-direction: column; align-items: center; gap: 3px; }
  .rd-eye i { width: 22px; height: 22px; border-radius: 50%; background: radial-gradient(circle, color-mix(in srgb, var(--c-accent) 40%, #111) 30%, #111 70%); box-shadow: 0 0 0 2px #b9bec4, inset 0 2px 4px #000; }
  .rd-eye small { font: 700 8px "Josefin Sans", sans-serif; letter-spacing: 0.14em; text-transform: uppercase; color: #ffe3ad; opacity: 0.7; }
  .rd-band { grid-column: 1 / 3; margin: 0; text-align: center; font: 22px/1 "Yellowtail", cursive; color: #ffe9c4; text-shadow: 0 1px 0 #000; }
  .rd-band b { display: block; font: 700 10px "Josefin Sans", sans-serif; letter-spacing: 0.14em; margin-top: 3px; color: color-mix(in srgb, var(--c-accent) 70%, #fff); }
  .rd-shelf { width: 390px; height: 22px; margin-top: -8px; background: linear-gradient(#5a371d, #3b2312 60%, #22140a); box-shadow: 0 10px 20px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.15); position: relative; z-index: -1; }
  .rd-live { margin: 22px 0 0; max-width: 320px; font: 600 15px/1.3 "Josefin Sans", sans-serif; letter-spacing: 0.04em; text-align: center; }
  .rd-dot { display: inline-block; width: 8px; height: 8px; margin: 0 8px 1px 0; border-radius: 50%; background: #ff3b2a; box-shadow: 0 0 8px #ff3b2a; animation: rd-blink 1.1s steps(2) infinite; }
  @keyframes rd-blink { 50% { opacity: 0.25; } }
  .fmt-radio.cover .rd-needle { left: 4%; }
  .fmt-radio.cover .rd-names span.on { color: color-mix(in srgb, #ffe3ad 75%, transparent); text-shadow: none; }
  .fmt-radio.cover .rd-dial { filter: brightness(0.6) saturate(0.7); }
  .fmt-radio.open .rd-dial { animation: rd-power 0.35s steps(1) forwards; }
  @keyframes rd-power { 0% { filter: brightness(0.6); } 30% { filter: brightness(1.3); } 50% { filter: brightness(0.7); } 70%, 100% { filter: none; } }
  .fmt-radio.open .rd-needle { animation: rd-sweep 1.6s cubic-bezier(.45,0,.3,1) 0.25s forwards; }
  @keyframes rd-sweep { 0% { left: 4%; } 45% { left: 96%; } 62% { left: calc(var(--lock) - 9%); } 76% { left: calc(var(--lock) + 4%); } 88% { left: calc(var(--lock) - 1.5%); } 100% { left: var(--lock); } }
  .fmt-radio.open .rd-knob.big { animation: rd-turn 1.6s cubic-bezier(.45,0,.3,1) 0.25s forwards; }
  @keyframes rd-turn { 45% { transform: rotate(300deg); } 62% { transform: rotate(200deg); } 100% { transform: rotate(250deg); } }
  .fmt-radio.open .rd-names span.on { transition: color 0.2s 1.8s, text-shadow 0.2s 1.8s; color: #fff6d8; text-shadow: 0 0 6px var(--c-accent), 0 0 12px var(--c-accent); }
  .fmt-radio.hero2 .rd-eye i, .fmt-radio.open .rd-eye i { background: radial-gradient(circle, #fffbe0 10%, var(--c-accent) 40%, color-mix(in srgb, var(--c-accent) 40%, #111) 75%); box-shadow: 0 0 0 2px #b9bec4, 0 0 12px var(--c-accent); }
  .fmt-radio.open .rd-eye i { transition: background 0.2s 1.8s, box-shadow 0.2s 1.8s; }
  .fmt-radio.open .rd-grille { animation: rd-buzz 0.08s linear 0.3s 18 alternate; }
  @keyframes rd-buzz { to { transform: translate(0.6px, -0.4px); } }
  .rd-waves { position: absolute; left: 30%; top: 66%; pointer-events: none; }
  .rd-waves i { position: absolute; left: -40px; top: -40px; width: 80px; height: 80px; border-radius: 50%; border: 2px solid color-mix(in srgb, var(--c-accent) 70%, transparent); opacity: 0; }
  .fmt-radio.open .rd-waves i { animation: rd-wave 1.1s ease-out 1.75s infinite; }
  .fmt-radio.open .rd-waves i:nth-child(2) { animation-delay: 2.05s; } .fmt-radio.open .rd-waves i:nth-child(3) { animation-delay: 2.35s; }
  @keyframes rd-wave { from { opacity: 0.9; transform: scale(0.6); } to { opacity: 0; transform: scale(3.4); } }
  .rd-notes b { position: absolute; left: 28%; top: 50%; font: 30px serif; color: var(--c-accent); opacity: 0; text-shadow: 0 0 10px var(--c-accent); }
  .rd-notes b:nth-child(2) { left: 46%; font-size: 24px; } .rd-notes b:nth-child(3) { left: 14%; font-size: 22px; }
  .fmt-radio.open .rd-notes b { animation: rd-note 1.2s ease-out 1.8s forwards; }
  .fmt-radio.open .rd-notes b:nth-child(2) { animation-delay: 2s; } .fmt-radio.open .rd-notes b:nth-child(3) { animation-delay: 2.15s; }
  @keyframes rd-note { 0% { opacity: 0; transform: translateY(0) rotate(0); } 25% { opacity: 1; } 100% { opacity: 0; transform: translateY(-150px) rotate(-20deg); } }
  .rd-guide { width: 330px; margin-top: 26px; text-align: left; }
  .rd-gh { margin: 0 0 6px; font: 26px "Yellowtail", cursive; color: var(--c-accent); }
  .rd-row { display: flex; align-items: baseline; gap: 12px; margin: 0; padding: 7px 0; border-bottom: 1px dashed color-mix(in srgb, var(--c-ink) 22%, transparent); font: 400 15px "Josefin Sans", sans-serif; }
  .rd-row span { width: 54px; font-weight: 700; color: var(--c-accent); } .rd-row b { font-weight: 600; flex: 1; }
  .rd-row em { font: 700 10px "Josefin Sans", sans-serif; font-style: normal; letter-spacing: 0.14em; text-transform: uppercase; padding: 3px 6px 2px; border-radius: 3px; background: #c62a1d; color: #fff; }
  .rd-foot { margin: 14px 0 0; font: 400 15px/1.4 "Josefin Sans", sans-serif; opacity: 0.85; }
  `,
};
