const peacock = (flip) => `
  <svg class="tk-pea" viewBox="0 0 60 150" aria-hidden="true" ${flip ? 'style="transform:scaleX(-1)"' : ""}>
    <path d="M24 78 C 6 100 2 128 14 148 C 26 140 34 118 34 82 Z" fill="var(--t3)" stroke="var(--tk-ink)" stroke-width="1.6"/>
    ${[[22, 96], [16, 114], [26, 112], [14, 132], [24, 132]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="var(--t1)" stroke="var(--tk-ink)" stroke-width="1"/><circle cx="${x}" cy="${y}" r="2.2" fill="var(--t4)"/>`).join("")}
    <ellipse cx="33" cy="66" rx="13" ry="18" fill="var(--t4)" stroke="var(--tk-ink)" stroke-width="1.6"/>
    <path d="M28 62 C 30 52 30 74 40 70" fill="none" stroke="#fff" stroke-width="1.2" opacity=".7"/>
    <path d="M36 52 C 40 42 36 34 43 24" fill="none" stroke="var(--tk-ink)" stroke-width="9.5" stroke-linecap="round"/>
    <path d="M36 52 C 40 42 36 34 43 24" fill="none" stroke="var(--t4)" stroke-width="6.5" stroke-linecap="round"/>
    <circle cx="44" cy="22" r="6" fill="var(--t4)" stroke="var(--tk-ink)" stroke-width="1.6"/>
    <path d="M49 20 L57 23 L49 25 Z" fill="var(--t1)" stroke="var(--tk-ink)" stroke-width="1"/>
    <circle cx="45.5" cy="21" r="1.6" fill="#fff"/>
    <g stroke="var(--tk-ink)" stroke-width="1.2">${[-18, 0, 18].map((a) => `<path d="M43 16 l${(Math.sin(a * Math.PI / 180) * 9).toFixed(1)} ${(-Math.cos(a * Math.PI / 180) * 9).toFixed(1)}"/>`).join("")}</g>
    ${[-18, 0, 18].map((a) => `<circle cx="${(43 + Math.sin(a * Math.PI / 180) * 10).toFixed(1)}" cy="${(16 - Math.cos(a * Math.PI / 180) * 10).toFixed(1)}" r="2.2" fill="var(--t1)"/>`).join("")}
    <path d="M30 83 L28 96 M36 83 L38 96" stroke="var(--tk-ink)" stroke-width="2"/>
  </svg>`;

const eye = `<svg viewBox="0 0 100 50" aria-hidden="true">
  <path d="M8 16 Q 50 -6 92 16" fill="none" stroke="var(--tk-ink)" stroke-width="5" stroke-linecap="round"/>
  <path d="M6 32 Q 50 4 94 32 Q 50 56 6 32 Z" fill="#fff" stroke="var(--tk-ink)" stroke-width="3.4"/>
  <circle cx="50" cy="31" r="13" fill="var(--t3)" stroke="var(--tk-ink)" stroke-width="2"/><circle cx="50" cy="31" r="6" fill="var(--tk-ink)"/><circle cx="54" cy="27" r="2.6" fill="#fff"/>
  <g stroke="var(--tk-ink)" stroke-width="2" stroke-linecap="round">${[14, 26, 38, 50, 62, 74, 86].map((x, i) => `<path d="M${x} ${23 - (i === 0 || i === 6 ? -3 : i === 3 ? 4 : 2)} l${(x - 50) / 9} -7"/>`).join("")}</g>
  </svg>`;

const flower = (cls) => `<svg class="tk-fl ${cls}" viewBox="0 0 40 40" aria-hidden="true">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="20" cy="9" rx="6" ry="9" fill="var(--t2)" stroke="var(--tk-ink)" stroke-width="1.2" transform="rotate(${a} 20 20)"/>`).join("")}<circle cx="20" cy="20" r="5.5" fill="var(--t1)" stroke="var(--tk-ink)" stroke-width="1.2"/></svg>`;

const gate = (d) => {
  const n = d.groom.length + d.bride.length;
  return `
  <div class="tk-paint">
    <div class="tk-in">
      ${flower("a")}${flower("b")}${flower("c")}${flower("d")}
      ${peacock(false)}
      <div class="tk-mid">
        <p class="tk-shaadi">Shaadi</p>
        <p class="tk-zaroor">Zaroor aana</p>
        <p class="tk-names" style="--n:${n}">${d.e(d.groom)} <i>weds</i> ${d.e(d.bride)}</p>
        <p class="tk-date">${d.weekday.slice(0, 3)}, ${d.day} ${d.monthShort} ${d.year}<b></b>${d.e(d.time)}</p>
      </div>
      ${peacock(true)}
    </div>
  </div>`;
};

const truck = (d, live) => `
  <div class="tk-truck">
    <div class="tk-crown">
      <svg viewBox="0 0 320 76" preserveAspectRatio="none" aria-hidden="true"><path d="M0 76 L0 50 Q 40 50 70 34 Q 110 14 160 0 Q 210 14 250 34 Q 280 50 320 50 L320 76 Z" fill="var(--t2)" stroke="var(--tk-ink)" stroke-width="3"/>
        <path d="M10 70 L10 56 Q 46 56 76 40 Q 114 22 160 9 Q 206 22 244 40 Q 274 56 310 56 L310 70 Z" fill="none" stroke="var(--t1)" stroke-width="5" stroke-dasharray="2 6" stroke-linecap="round"/></svg>
      <div class="tk-medal">${d.art.center()}<span>${d.e(d.gi)}<i>+</i>${d.e(d.bi)}</span></div>
      <i class="tk-mirror m1"></i><i class="tk-mirror m2"></i><i class="tk-mirror m3"></i><i class="tk-mirror m4"></i>
    </div>
    <div class="tk-eyes"><span class="tk-eye">${eye}</span><span class="tk-nazar">Nazar<br>na lage</span><span class="tk-eye">${eye}</span></div>
    <div class="tk-bed">
      ${live ? `<div class="tk-bay"><i class="tk-garland"></i><p class="tk-seat">Seat reserved<b>${d.e(d.guest || "for you")}</b></p><div class="tk-confetti">${Array.from({ length: 14 }, (_, i) => `<i style="--x:${(i * 37) % 100 - 50};--r:${i * 47}deg;--d:${(i % 5) * 0.06}s"></i>`).join("")}</div></div>` : ""}
      <div class="tk-gate">${gate(d)}<div class="tk-back"><span>Welcome<br>aboard</span></div></div>
    </div>
    <div class="tk-bumper"><i class="tk-lamp"></i><span>Dhol OK Please</span><i class="tk-lamp"></i></div>
    <div class="tk-flaps"><i></i><i></i></div>
  </div>`;

export default {
  id: "truck",
  fonts: ["Yatra One", "Baloo 2:wght@600;800"],
  openLabel: "Drop the gate",
  openMs: 2300,
  cover: (d) => `<div class="tk-road"></div>${truck(d, true)}`,
  hero: (d) => `${truck(d, false)}<p class="tk-note">Next stop ${d.e(d.venue || d.city)}. Dulhe ki gaadi is full, but there is always room for ${d.e(d.guest || "you")}.</p>`,
  css: `
  .fmt-truck { --tk-ink: color-mix(in srgb, var(--c-ink) 85%, #000); --t1: var(--c-accent); --t2: var(--c-accent2); --t3: #1f8a7a; --t4: #2a4fb0;
    --t3: hsl(from var(--c-accent) calc(h + 150) 62% 38%); --t4: hsl(from var(--c-accent2) calc(h + 200) 60% 42%); }
  .fmt-truck.cover, .fmt-truck.hero2 { color: var(--c-ink); background: linear-gradient(180deg, color-mix(in srgb, var(--c-surface) 80%, #fff) 0%, var(--c-page) 55%, color-mix(in srgb, var(--c-surface) 85%, var(--c-accent)) 100%); }
  .fmt-truck.hero2 { padding-top: 76px; }
  .tk-road { position: absolute; left: -30%; right: -30%; bottom: 0; height: 26%; clip-path: polygon(38% 0, 62% 0, 100% 100%, 0 100%); pointer-events: none;
    background: linear-gradient(90deg, transparent 49.3%, color-mix(in srgb, #fff 70%, transparent) 49.3% 50.7%, transparent 50.7%) 0 0 / 100% 36px, linear-gradient(color-mix(in srgb, #8a8378 0%, transparent), color-mix(in srgb, #7a7368 50%, transparent) 40%, color-mix(in srgb, #5d574e 60%, transparent)); }
  .tk-truck { position: relative; width: 344px; display: flex; flex-direction: column; align-items: center; }
  .fmt-truck.cover .tk-truck { margin-top: -50px; }
  .tk-crown { position: relative; width: 300px; height: 70px; margin-bottom: -2px; filter: drop-shadow(0 6px 6px rgba(0,0,0,0.18)); }
  .tk-crown svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  .tk-medal { position: absolute; left: 50%; top: 8px; width: 58px; height: 58px; transform: translateX(-50%); border-radius: 50%; background: #fff8e6; box-shadow: 0 0 0 3px var(--tk-ink), 0 0 0 7px var(--t1), 0 0 0 9px var(--tk-ink); display: grid; place-items: center; overflow: hidden; }
  .tk-medal svg { position: absolute; width: 150%; opacity: 0.5; }
  .tk-medal span { position: relative; font: 26px/1 "Yatra One", serif; color: var(--t2); text-shadow: 1px 1px 0 var(--tk-ink); }
  .tk-medal i { font-style: normal; font-size: 16px; color: var(--tk-ink); }
  .tk-mirror { position: absolute; width: 12px; height: 12px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #fff, #c9d3dc 45%, #7c8894); box-shadow: 0 0 0 2px var(--tk-ink); }
  .m1 { left: 46px; top: 44px; } .m2 { left: 92px; top: 26px; } .m3 { right: 92px; top: 26px; } .m4 { right: 46px; top: 44px; }
  .tk-eyes { position: relative; width: 336px; height: 66px; display: flex; align-items: center; justify-content: space-between; padding: 0 22px; border-radius: 6px 6px 0 0;
    background: radial-gradient(circle, color-mix(in srgb, #fff 70%, transparent) 1.6px, transparent 2.2px) 0 0 / 12px 12px, var(--t1); box-shadow: inset 0 0 0 3px var(--tk-ink), inset 0 0 0 7px var(--t4), inset 0 0 0 9px var(--tk-ink); }
  .tk-eye { width: 92px; } .tk-eye svg { display: block; width: 100%; }
  .tk-eye:last-child { transform: scaleX(-1); }
  .tk-nazar { font: 800 13px/1 "Baloo 2", sans-serif; color: #fff; text-align: center; text-transform: uppercase; letter-spacing: 0.04em; text-shadow: 1.5px 1.5px 0 var(--tk-ink), -1px -1px 0 var(--tk-ink), 1px -1px 0 var(--tk-ink), -1px 1px 0 var(--tk-ink); background: var(--t2); padding: 5px 8px 3px; border-radius: 30px; box-shadow: 0 0 0 2px var(--tk-ink); }
  .tk-bed { position: relative; z-index: 3; width: 344px; height: 262px; box-shadow: 0 24px 30px -8px color-mix(in srgb, var(--c-ink) 35%, transparent); perspective: 1100px; perspective-origin: 50% 100%; }
  .tk-gate { position: absolute; inset: 0; transform-origin: 50% 100%; transform-style: preserve-3d; }
  .tk-paint, .tk-back { position: absolute; inset: 0; border-radius: 3px; backface-visibility: hidden; }
  .tk-back { transform: rotateX(180deg); display: grid; place-items: center; background: repeating-linear-gradient(180deg, #8a5a32 0 30px, #6e4524 30px 32px), #7a4e2b; box-shadow: inset 0 0 0 6px #4a2e17, inset 0 0 0 12px var(--t1), inset 0 0 0 14px #4a2e17; }
  .tk-back span { font: 40px/1 "Yatra One", serif; color: #fff; text-align: center; -webkit-text-stroke: 1px var(--tk-ink); text-shadow: 3px 3px 0 var(--t2); }
  .tk-paint { padding: 11px; background:
      linear-gradient(135deg, var(--t2) 25%, transparent 25%) -9px 0 / 18px 18px, linear-gradient(225deg, var(--t2) 25%, transparent 25%) -9px 0 / 18px 18px,
      linear-gradient(315deg, var(--t2) 25%, transparent 25%) 0 0 / 18px 18px, linear-gradient(45deg, var(--t2) 25%, transparent 25%) 0 0 / 18px 18px, var(--t4);
    box-shadow: inset 0 0 0 3px var(--tk-ink), 0 2px 0 var(--tk-ink); }
  .tk-paint::after { content: ""; position: absolute; inset: 0; pointer-events: none; border-radius: 3px; background: repeating-linear-gradient(180deg, transparent 0 51px, rgba(0,0,0,0.22) 51px 53px), radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.25), transparent 60%); mix-blend-mode: multiply; }
  .tk-in { position: relative; height: 100%; display: flex; align-items: center; justify-content: space-between; padding: 0 6px; border-radius: 2px;
    background: radial-gradient(ellipse at 50% 45%, #fffaf0, color-mix(in srgb, var(--c-surface) 75%, #fff) 70%); box-shadow: 0 0 0 3px var(--tk-ink), inset 0 0 0 5px var(--t1), inset 0 0 0 7px var(--tk-ink); }
  .tk-pea { width: 52px; height: 150px; flex: none; }
  .tk-fl { position: absolute; width: 24px; height: 24px; }
  .tk-fl.a { left: 10px; top: 10px; } .tk-fl.b { right: 10px; top: 10px; } .tk-fl.c { left: 10px; bottom: 10px; } .tk-fl.d { right: 10px; bottom: 10px; }
  .tk-mid { flex: 1; text-align: center; min-width: 0; }
  .tk-mid p { margin: 0; }
  .tk-shaadi { font: 54px/0.9 "Yatra One", serif; color: var(--t2); -webkit-text-stroke: 1.5px var(--tk-ink); text-shadow: 3px 3px 0 var(--t1), 5px 5px 0 var(--tk-ink); letter-spacing: 0.01em; }
  .tk-zaroor { font: 30px/1 "Yatra One", serif; color: var(--t4); -webkit-text-stroke: 1px var(--tk-ink); text-shadow: 2px 2px 0 var(--t1), 3px 3px 0 var(--tk-ink); margin-top: 4px !important; }
  .tk-names { display: inline-block; margin-top: 10px !important; padding: 4px 12px 2px; font: min(19px, calc(320px / (var(--n) + 6))) / 1.2 "Yatra One", serif; color: #fff; background: var(--t2); border-radius: 4px; box-shadow: 0 0 0 2px var(--tk-ink), 3px 3px 0 2px var(--tk-ink); white-space: nowrap; text-shadow: 1px 1px 0 var(--tk-ink); }
  .tk-names i { font-style: normal; color: var(--t1); font-size: 0.8em; }
  .tk-date { margin-top: 9px !important; font: 800 13px/1.2 "Baloo 2", sans-serif; color: var(--tk-ink); text-transform: uppercase; letter-spacing: 0.03em; }
  .tk-date b { display: inline-block; width: 6px; height: 6px; margin: 0 6px 2px; border-radius: 50%; background: var(--t2); vertical-align: middle; }
  .tk-bumper { position: relative; z-index: 2; width: 344px; height: 34px; margin-top: 4px; display: flex; align-items: center; justify-content: space-between; padding: 0 8px; border-radius: 4px;
    background: linear-gradient(transparent 0 7px, #1c1c1c 7px 27px, transparent 27px), repeating-linear-gradient(-45deg, #f2c230 0 9px, #1c1c1c 9px 18px); box-shadow: inset 0 0 0 2px #1c1c1c; }
  .tk-bumper span { font: 800 12px/1 "Baloo 2", sans-serif; letter-spacing: 0.14em; text-transform: uppercase; color: #fff; padding-top: 2px; }
  .tk-lamp { width: 26px; height: 26px; border-radius: 50%; background: radial-gradient(circle at 40% 35%, #ffb3a0, #e0281e 45%, #7a0d08); box-shadow: 0 0 0 3px #d9dde2, 0 0 0 4px #555, 0 0 12px #ff3b2a; }
  .tk-bumper::after { content: ""; position: absolute; left: 30px; right: 30px; top: 100%; height: 14px; background: radial-gradient(circle at 50% 80%, var(--t1) 3.5px, transparent 4px) 0 0 / 18px 14px, linear-gradient(90deg, var(--t2) 50%, var(--t4) 50%) 0 0 / 36px 6px repeat-x; -webkit-mask: linear-gradient(#000, #000); }
  .tk-flaps { width: 300px; display: flex; justify-content: space-between; margin-top: 14px; }
  .tk-flaps i { width: 54px; height: 62px; border-radius: 0 0 6px 6px; background: radial-gradient(circle, #e7e7e7 3px, transparent 3.5px) 50% 12px / 20px 100% no-repeat, linear-gradient(#262626, #111); box-shadow: inset 0 -6px 0 var(--t2), 0 10px 14px rgba(0,0,0,0.25); }
  .tk-bay { position: absolute; inset: 0; overflow: hidden; border-radius: 3px; background: radial-gradient(ellipse at 50% 30%, color-mix(in srgb, var(--c-accent) 35%, #3a2210), #1c1008 80%); box-shadow: inset 0 0 30px #000; display: grid; place-items: center; }
  .tk-garland { position: absolute; inset: 0 0 auto; height: 100%; background: radial-gradient(circle, var(--c-accent) 5px, transparent 5.5px) 0 0 / 28px 11px, radial-gradient(circle, #fff6c8 2px, transparent 3px) 14px 40px / 28px 60px; -webkit-mask: linear-gradient(#000 0 40%, transparent 70%); mask: linear-gradient(#000 0 40%, transparent 70%); opacity: 0.9; }
  .tk-seat { position: relative; margin: 60px 0 0; padding: 10px 18px; background: #fffaf0; border-radius: 4px; box-shadow: 0 0 0 3px var(--t2), 0 8px 20px #000; font: 800 12px "Baloo 2", sans-serif; letter-spacing: 0.12em; text-transform: uppercase; color: var(--tk-ink); text-align: center; }
  .tk-seat b { display: block; font: 30px/1.1 "Yatra One", serif; letter-spacing: 0; text-transform: none; color: var(--t2); }
  .tk-confetti i { position: absolute; left: 50%; top: 70%; width: 8px; height: 12px; background: var(--t1); opacity: 0; }
  .tk-confetti i:nth-child(3n) { background: var(--t2); } .tk-confetti i:nth-child(3n+1) { background: var(--t3); border-radius: 50%; width: 9px; height: 9px; }
  .fmt-truck.open .tk-confetti i { animation: tk-pop 1.1s cubic-bezier(.2,.7,.3,1) calc(0.75s + var(--d)) both; }
  @keyframes tk-pop { 0% { opacity: 1; transform: translate(0, 0) rotate(0); } 100% { opacity: 0; transform: translate(calc(var(--x) * 4px), -200px) rotate(var(--r)); } }
  .fmt-truck.open .tk-gate { animation: tk-drop 1.15s cubic-bezier(.55,0,.75,.4) 0.15s forwards; }
  @keyframes tk-drop { 0% { transform: rotateX(0); } 12% { transform: rotateX(5deg); } 70% { transform: rotateX(-180deg); } 82% { transform: rotateX(-160deg); } 92% { transform: rotateX(-176deg); } 100% { transform: rotateX(-172deg); } }
  .fmt-truck.open .tk-truck { animation: tk-shake 0.3s ease-out 0.98s; }
  @keyframes tk-shake { 30% { transform: translateY(4px); } 60% { transform: translateY(-2px); } }
  .tk-note { position: relative; max-width: 330px; margin: 34px 0 0; font: 600 18px/1.35 "Baloo 2", sans-serif; color: var(--c-ink); }
  `,
};
