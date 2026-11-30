const DRUM = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:.&+";
const graphemes = (s) => (typeof Intl !== "undefined" && Intl.Segmenter ? [...new Intl.Segmenter().segment(s)].map((x) => x.segment) : Array.from(s));
const up = (s) => String(s || "").toUpperCase();
const time24 = (t) => {
  const m = String(t).match(/(\d{1,2})[:.](\d{2})\s*([ap])?/i);
  if (!m) return String(t).trim().slice(0, 5);
  let h = +m[1];
  if (m[3] && /p/i.test(m[3]) && h < 12) h += 12;
  if (m[3] && /a/i.test(m[3]) && h === 12) h = 0;
  return `${String(h).padStart(2, "0")}:${m[2]}`;
};

// A row of flaps. live = start blank on the cover and flip to the text on open.
const flaps = (d, text, { n, w, live = false, cls = "" }) => {
  const g = graphemes(text).slice(0, n);
  while (g.length < n) g.push(" ");
  return `<span class="tr-flaps ${cls}" style="--w:${w}px">${g.map((c) => {
    const show = live ? " " : c, e = d.e(show);
    return `<span class="sf"${live ? ` data-t="${d.e(c)}"` : ""}><b class="u"><i>${e}</i></b><b class="l"><i>${e}</i></b><b class="fu"><i></i></b><b class="fl"><i></i></b></span>`;
  }).join("")}</span>`;
};
const fit = (n, total, max, gap = 3) => Math.min(max, Math.floor((total - gap * (n - 1)) / n));

const clock = (d) => {
  const [h, m] = time24(d.time).split(":").map(Number);
  const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
  return `<div class="tr-clock"><i class="tr-arm"></i><svg viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="47" fill="#f7f3e8" stroke="#1b1d20" stroke-width="5"/>
    ${Array.from({ length: 12 }, (_, i) => `<rect x="48.6" y="9" width="2.8" height="${i % 3 ? 6 : 11}" fill="#1b1d20" transform="rotate(${i * 30} 50 50)"/>`).join("")}
    <rect x="47.5" y="24" width="5" height="30" rx="2.5" fill="#1b1d20" transform="rotate(${ha} 50 50)"/>
    <rect x="48.5" y="13" width="3" height="41" rx="1.5" fill="#1b1d20" transform="rotate(${ma} 50 50)"/>
    <g class="tr-sec"><rect x="49.3" y="12" width="1.4" height="46" fill="var(--c-accent2)"/><circle cx="50" cy="18" r="3.2" fill="var(--c-accent2)"/></g>
    <circle cx="50" cy="50" r="3.5" fill="#1b1d20"/></svg></div>`;
};

const board = (d, live) => {
  const city = up(d.city || "Mandap"), gc = graphemes(up(d.groom)), bc = graphemes(up(d.bride));
  const nn = Math.max(gc.length, bc.length, 5), nw = fit(nn, 318, 42, 4);
  const cityN = Math.max(graphemes(city).length, 3), long = cityN > 9, toW = long ? fit(cityN, 318, 24) : fit(cityN + 7, 300, 24);
  const date = `${String(d.day).padStart(2, "0")}.${d.mm}${long ? "" : `.${d.year}`}`;
  const pf = (w) => `<div><small>Platform</small>${flaps(d, "MANDAP", { n: 6, w, live, cls: "tr-acc" })}</div>`;
  return `
  <div class="tr-board">
    <div class="tr-head"><span>Departures</span><span class="tr-hi">प्रस्थान</span></div>
    <div class="tr-row"><small>Train</small>${flaps(d, "SHAADI EXPRESS", { n: 14, w: fit(14, 318, 24) })}</div>
    <div class="tr-row tr-split">
      <div><small>To</small>${flaps(d, city, { n: cityN, w: toW })}</div>
      ${long ? "" : pf(toW)}
    </div>
    <div class="tr-names">
      <small>Passengers of honour</small>
      ${flaps(d, up(d.groom), { n: nn, w: nw, live, cls: "tr-big" })}
      <em>weds</em>
      ${flaps(d, up(d.bride), { n: nn, w: nw, live, cls: "tr-big" })}
    </div>
    <div class="tr-row tr-split">
      <div><small>Date</small>${flaps(d, date, { n: long ? 5 : 10, w: long ? 17 : 17, live })}</div>
      <div><small>Departs</small>${flaps(d, time24(d.time), { n: 5, w: long ? 17 : 20, live, cls: "tr-acc" })}</div>
      ${long ? pf(16) : ""}
    </div>
    <div class="tr-status"><span class="tr-dot"></span><span class="tr-tick"><span>Right on time. Passengers for the Shaadi Express, please carry your dancing shoes. Right on time. Passengers for the Shaadi Express, please carry your dancing shoes.</span></span></div>
  </div>`;
};

const hall = `<svg class="tr-roof" viewBox="0 0 390 220" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2">
  <path d="M-40 220 Q 195 -60 430 220"/><path d="M-10 220 Q 195 -20 400 220" stroke-width="1"/>
  ${Array.from({ length: 13 }, (_, i) => { const x = -10 + i * 34.2; return `<path d="M${x} 220 L195 ${18 + Math.abs(i - 6) * 2}" stroke-width=".7"/>`; }).join("")}</g></svg>
  <div class="tr-lamps"><i></i><i></i><i></i></div>`;

export default {
  id: "train",
  fonts: ["Oswald:wght@400;500;600", "Mukta:wght@500;700"],
  openLabel: "Check the board",
  openMs: 2700,
  cover: (d) => `${hall}<div class="tr-floor"></div><div class="tr-wrap"><p class="tr-kicker">Platform announcement for ${d.e(d.you)}</p>${clock(d)}${board(d, true)}</div><i class="tr-beam"></i>`,
  hero: (d) => `${hall}<div class="tr-wrap">${clock(d)}${board(d, false)}<p class="tr-note">Ticket confirmed for ${d.e(d.guest || "you")}. No waiting list, no TT, just ${d.e(d.groom)} and ${d.e(d.bride)} and a very long baraat at ${d.e(d.venue || d.city)}.</p></div>`,
  onOpen(root) {
    const cells = [...root.querySelectorAll(".sf[data-t]")];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const half = (b, c) => b.querySelector("i").textContent = c;
    cells.forEach((cell, idx) => {
      const target = cell.dataset.t, u = cell.querySelector(".u"), l = cell.querySelector(".l"), fu = cell.querySelector(".fu"), fl = cell.querySelector(".fl");
      if (still) { half(u, target); half(l, target); return; }
      const ti = DRUM.indexOf(target), steps = 7 + Math.floor(Math.random() * 14);
      const seq = [];
      for (let k = steps; k > 0; k--) seq.push(ti >= 0 ? DRUM[(ti - k + DRUM.length * 3) % DRUM.length] : DRUM[1 + Math.floor(Math.random() * 26)]);
      seq.push(target);
      let cur = " ", i = 0;
      const ms = 52 + Math.random() * 14;
      const step = () => {
        const next = seq[i++];
        if (next === undefined) return;
        half(u, next); half(fu, cur); half(fl, next);
        fu.animate([{ transform: "rotateX(0deg)" }, { transform: "rotateX(-90deg)" }], { duration: ms / 2, easing: "ease-in", fill: "forwards" });
        fl.animate([{ transform: "rotateX(90deg)" }, { transform: "rotateX(0deg)" }], { duration: ms / 2, delay: ms / 2, easing: "ease-out", fill: "both" });
        const was = next;
        setTimeout(() => half(l, was), ms);
        cur = next;
        setTimeout(step, ms);
      };
      setTimeout(step, 120 + (idx % 12) * 22 + Math.random() * 120);
    });
  },
  css: `
  .fmt-train.cover, .fmt-train.hero2 { background: radial-gradient(ellipse 90% 50% at 50% 0%, color-mix(in srgb, var(--c-surface) 85%, var(--c-accent) 15%), var(--c-page) 75%); color: var(--c-ink); }
  .fmt-train.hero2 { justify-content: flex-start; padding-top: 74px; }
  .fmt-train .tr-roof { position: absolute; left: 0; top: 0; width: 100%; height: 230px; color: color-mix(in srgb, var(--c-ink) 14%, transparent); pointer-events: none; }
  .tr-lamps { position: absolute; left: 0; right: 0; top: 0; height: 120px; display: flex; justify-content: space-around; pointer-events: none; }
  .tr-lamps i { position: relative; width: 2px; height: 46px; background: color-mix(in srgb, var(--c-ink) 25%, transparent); }
  .tr-lamps i::after { content: ""; position: absolute; left: -11px; bottom: -8px; width: 24px; height: 12px; border-radius: 12px 12px 3px 3px; background: #2a2a2a; box-shadow: 0 10px 40px 18px color-mix(in srgb, var(--c-accent) 30%, transparent), 0 6px 0 -3px #fff3c4; }
  .tr-lamps i:nth-child(2) { height: 22px; }
  .tr-floor { position: absolute; left: -40%; right: -40%; bottom: -14%; height: 36%; transform: perspective(300px) rotateX(58deg); transform-origin: 50% 100%; pointer-events: none;
    background: linear-gradient(transparent 0 6%, #f2c230 6% 9%, transparent 9%), repeating-linear-gradient(90deg, transparent 0 39px, color-mix(in srgb, var(--c-ink) 10%, transparent) 39px 40px), repeating-linear-gradient(0deg, transparent 0 39px, color-mix(in srgb, var(--c-ink) 10%, transparent) 39px 40px), color-mix(in srgb, var(--c-surface) 60%, #000); opacity: 0.85; }
  .tr-wrap { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; }
  .fmt-train.cover .tr-wrap { margin-top: -118px; }
  .tr-kicker { margin: 0 0 4px; font: 500 13px "Oswald", sans-serif; letter-spacing: 0.16em; text-transform: uppercase; opacity: 0.8; }
  .tr-clock { position: relative; width: 56px; height: 56px; margin-bottom: 8px; filter: drop-shadow(0 6px 10px rgba(0,0,0,0.5)); }
  .tr-clock svg { width: 100%; height: 100%; display: block; }
  .tr-sec { transform-origin: 50px 50px; animation: tr-sec 60s steps(60) infinite; }
  @keyframes tr-sec { to { transform: rotate(360deg); } }
  .tr-board { position: relative; width: 352px; padding: 0 0 10px; border-radius: 8px; text-align: left; font-family: "Oswald", sans-serif;
    background: linear-gradient(#17191c, #0c0d0f); box-shadow: 0 0 0 2px #2c3036, 0 0 0 6px #121417, 0 0 0 7px #3a3f46, 0 26px 50px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06); }
  .tr-head { display: flex; justify-content: space-between; align-items: center; padding: 7px 14px 6px; border-radius: 8px 8px 0 0; background: linear-gradient(var(--c-accent), color-mix(in srgb, var(--c-accent) 75%, #000)); color: #111; font: 600 20px/1 "Oswald", sans-serif; text-transform: uppercase; letter-spacing: 0.12em; box-shadow: inset 0 -2px 0 rgba(0,0,0,0.3); }
  .tr-hi { font: 700 19px/1 "Mukta", sans-serif; letter-spacing: 0; }
  .tr-row, .tr-names { padding: 7px 14px 0; }
  .tr-board small { display: block; font: 500 10px "Oswald", sans-serif; letter-spacing: 0.2em; text-transform: uppercase; color: color-mix(in srgb, var(--c-accent) 70%, #fff); opacity: 0.85; margin: 0 0 3px; }
  .tr-split { display: flex; justify-content: space-between; gap: 8px; }
  .tr-flaps { display: flex; gap: 3px; }
  .sf { position: relative; flex: none; width: var(--w); height: calc(var(--w) * 1.42); border-radius: 3px; perspective: 200px; color: #f3efe3; font: 500 calc(var(--w) * 1.02) / calc(var(--w) * 1.42) "Oswald", "Mukta", sans-serif; text-align: center; box-shadow: 0 2px 3px rgba(0,0,0,0.7); }
  .sf b { position: absolute; left: 0; right: 0; height: 50%; overflow: hidden; backface-visibility: hidden; }
  .sf .u, .sf .fu { top: 0; border-radius: 3px 3px 0 0; background: linear-gradient(#2d3036, #24272c); transform-origin: 50% 100%; }
  .sf .l, .sf .fl { top: 50%; border-radius: 0 0 3px 3px; background: linear-gradient(#202227, #191b1f); transform-origin: 50% 0; border-top: 1px solid #050506; }
  .sf .fu, .sf .fl { z-index: 2; transform: rotateX(90deg); }
  .sf i { position: absolute; left: 0; right: 0; top: 0; height: 200%; font-style: normal; }
  .sf .l i, .sf .fl i { top: -100%; }
  .sf::before, .sf::after { content: ""; position: absolute; top: calc(50% - 2px); width: 2px; height: 4px; background: #555a62; z-index: 3; }
  .sf::before { left: -1px; } .sf::after { right: -1px; }
  .tr-acc .sf { color: var(--c-accent); }
  .tr-names { text-align: center; padding-top: 10px; }
  .tr-names .tr-flaps { justify-content: center; gap: 4px; }
  .tr-names em { display: block; margin: 3px 0; font: 400 13px "Oswald", sans-serif; letter-spacing: 0.3em; text-transform: uppercase; font-style: normal; color: var(--c-accent); }
  .tr-big .sf { font-weight: 600; }
  .tr-status { display: flex; align-items: center; gap: 8px; margin: 10px 14px 0; padding: 6px 8px; border-radius: 4px; background: #050607; overflow: hidden; box-shadow: inset 0 0 0 1px #24282d; }
  .tr-dot { flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--c-accent); box-shadow: 0 0 8px var(--c-accent); animation: tr-blink 1s steps(2) infinite; }
  @keyframes tr-blink { 50% { opacity: 0.25; } }
  .tr-tick { flex: 1; overflow: hidden; white-space: nowrap; font: 500 13px "Oswald", sans-serif; letter-spacing: 0.08em; text-transform: uppercase; color: var(--c-accent); text-shadow: 0 0 6px color-mix(in srgb, var(--c-accent) 60%, transparent); }
  .tr-tick span { display: inline-block; animation: tr-tick 22s linear infinite; }
  @keyframes tr-tick { to { transform: translateX(-50%); } }
  .tr-beam { position: absolute; z-index: 3; bottom: 6%; right: -60%; width: 60%; height: 120px; border-radius: 50%; background: radial-gradient(ellipse, rgba(255,250,225,0.9), color-mix(in srgb, var(--c-accent) 40%, transparent) 35%, transparent 70%); filter: blur(8px); opacity: 0; pointer-events: none; }
  .fmt-train.open .tr-beam { animation: tr-beam 1s cubic-bezier(.5,0,.6,1) 1.75s both; }
  @keyframes tr-beam { 0% { opacity: 0; transform: translateX(0); } 30% { opacity: 1; } 100% { opacity: 0.6; transform: translateX(-260%); } }
  .tr-note { max-width: 330px; margin: 22px 0 0; font: 400 17px/1.4 "Mukta", sans-serif; opacity: 0.9; }
  `,
};
