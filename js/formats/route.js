// Map is drawn once in a 390 x 560 space; the route follows the roads.
const ROUTE = "M204 380 H120 V300 H290 V156";
const rnd = (i) => ((Math.sin(i * 91.7) + 1) * 43758.5453) % 1;
const blocks = () => {
  const xs = [[-20, 112], [128, 196], [212, 282], [298, 410]], ys = [[-20, 132], [148, 214], [230, 292], [308, 372], [388, 462], [478, 600]];
  let out = "", k = 0;
  for (const [x0, x1] of xs) for (const [y0, y1] of ys) {
    k++;
    if ((x0 < 0 && y0 > 140 && y0 < 300) || (x0 > 290 && y0 > 300 && y0 < 470)) continue;
    const split = rnd(k) > 0.45, w = x1 - x0, h = y1 - y0;
    if (split && w > 60) out += `<rect x="${x0 + 4}" y="${y0 + 4}" width="${w / 2 - 6}" height="${h - 8}" rx="5"/><rect x="${x0 + w / 2 + 2}" y="${y0 + 4}" width="${w / 2 - 6}" height="${h - 8}" rx="5"/>`;
    else out += `<rect x="${x0 + 4}" y="${y0 + 4}" width="${w - 8}" height="${h - 8}" rx="5"/>`;
  }
  return out;
};
const trees = Array.from({ length: 16 }, (_, i) => `<circle cx="${(306 + rnd(i + 3) * 80).toFixed(1)}" cy="${(316 + rnd(i + 40) * 140).toFixed(1)}" r="${(5 + rnd(i + 9) * 5).toFixed(1)}"/>`).join("");
const pinBody = `<path class="rt-pin-b" d="M24 2C12.4 2 3 11.2 3 22.6 3 37.8 24 55 24 55s21-17.2 21-32.4C45 11.2 35.6 2 24 2z"/><circle cx="24" cy="22" r="11" fill="#fff"/><path class="rt-pin-h" d="M24 29l-6-5.6a3.8 3.8 0 0 1 5.5-5.3l.5.5.5-.5a3.8 3.8 0 0 1 5.5 5.3z"/>`;
const pinSvg = `<svg class="rt-pin" viewBox="0 0 48 60">${pinBody}</svg>`;
const map = (d, cls, vb = "0 0 390 560") => `
  <div class="rt-map ${cls}"><svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect class="rt-land" x="-40" y="-40" width="470" height="640"/>
    <path class="rt-water" d="M-20 146 C30 140 60 160 96 176 C120 190 112 236 100 262 C88 290 40 296 -20 290Z"/>
    <path class="rt-water" d="M300 -20 H410 V128 C380 136 350 124 330 104 C312 86 300 50 300 -20Z"/>
    <rect class="rt-park" x="298" y="308" width="120" height="154" rx="8"/><g class="rt-tree">${trees}</g>
    <g class="rt-blk">${blocks()}</g>
    <g class="rt-road-o"><path d="M-20 470 H410 M120 -20 V600 M290 -20 V600 M-20 300 H410 M-20 140 H410"/></g>
    <g class="rt-road"><path d="M-20 470 H410 M120 -20 V600 M290 -20 V600 M-20 300 H410 M-20 140 H410"/></g>
    <g class="rt-st"><path d="M-20 222 H410 M-20 380 H410 M204 -20 V600"/></g>
    <circle class="rt-road" cx="290" cy="300" r="15"/><circle class="rt-chowk" cx="290" cy="300" r="7"/>
    <g class="rt-lbl"><text x="168" y="466">Shehnai Road</text><text x="116" y="420" transform="rotate(-90 116 420)">Baraati Marg</text>
      <text x="150" y="296">Rishtedaar Lane</text><text x="300" y="250" transform="rotate(90 300 250)">Mehendi Gali</text><text x="20" y="136">Ladoo Street</text>
      <text class="rt-lk" x="18" y="226">Lake</text><text class="rt-pk" x="314" y="392">Kite Park</text></g>
    <g class="rt-poi"><circle cx="160" cy="352" r="4"/><text x="168" y="356">Aunty's house</text><circle cx="232" cy="190" r="4"/><text x="240" y="194">Halwai</text></g>
    <path class="rt-path-o" d="${ROUTE}" pathLength="1"/><path class="rt-path" d="${ROUTE}" pathLength="1"/>
    <g class="rt-you" transform="translate(204 380)"><circle class="rt-halo" r="20"/><circle r="9" fill="#fff"/><circle class="rt-dot" r="6"/></g>
    <g class="rt-dest" transform="translate(290 156)"><circle class="rt-ring" r="16"/><circle class="rt-ring2" r="5"/></g>
    <ellipse class="rt-pin-sh" cx="290" cy="157" rx="9" ry="3.5"/>
    <g class="rt-pin-g"><g transform="translate(-24 -55)">${pinBody}</g></g>
  </svg></div>`;
const arrow = (r) => `<svg viewBox="0 0 24 24"><path d="M7 20v-7a3 3 0 0 1 3-3h8M14 6l4 4-4 4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" transform="${r}"/></svg>`;
const RIGHT = arrow(""), LEFT = arrow("translate(24 0) scale(-1 1)");
const isWedding = (n) => /wedding|shaadi|vivah|phera|lagan/i.test(n);

export default {
  id: "route",
  fonts: ["Manrope:wght@400;500;600;700;800"],
  openMs: 2500,
  cover: (d) => `
    ${map(d, "rt-full", "0 20 390 440")}
    <div class="rt-search"><span class="rt-sdot"></span><span><small>To</small>${d.e(d.groom)} &amp; ${d.e(d.bride)}'s mandap</span></div>
    <div class="rt-turn"><span class="rt-ta">${RIGHT}</span><span><b>200 m</b>Turn right onto Baraati Marg</span></div>
    <span class="rt-fab"><svg viewBox="0 0 24 24"><path d="M12 3l5 14-5-3-5 3z" fill="currentColor"/></svg><small>N</small></span>
    <div class="rt-sheet">
      <i class="rt-handle"></i>
      <div class="rt-eta"><b>${d.e(d.time)}</b><span>arrival, ${d.weekday.slice(0, 3)} ${d.day} ${d.monthShort}</span></div>
      <h1>${d.e(d.venue)}</h1>
      <p>Fastest route. Avoids all aunties.</p>
      <div class="rt-acts"><button type="button" class="rt-go" id="openBtn"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2 20 21 12 17 4 21z"/></svg>Start</button><span class="rt-guest">For ${d.e(d.guest || "you")}</span></div>
    </div>`,
  hero: (d) => {
    const evs = d.events.length ? d.events : [{ name: "Wedding", short: `${d.day} ${d.monthShort}` }];
    const steps = evs.filter((e) => !isWedding(e.name)).map((e, i) => `<li><span class="rt-si">${i % 2 ? LEFT : RIGHT}</span><span><b>${i % 2 ? "Keep left" : "Turn right"} at ${d.e(e.name)}</b><small>${d.e(e.short)}</small></span></li>`).join("");
    return `
    <div class="rt-hero">
      <div class="rt-mini">${map(d, "rt-done", "40 92 330 318")}<span class="rt-chip"><b>${d.e(d.time)}</b>${d.e(d.city)}</span></div>
      <div class="rt-card">
        <p class="rt-k">Route to the mandap</p>
        <h1>${d.e(d.groom)} &amp; ${d.e(d.bride)}</h1>
        <p class="rt-when">Arrive by ${d.e(d.time)}, ${d.weekday} ${d.day} ${d.month} ${d.year}</p>
        <ol class="rt-steps">
          <li><span class="rt-si rt-start"></span><span><b>Start wherever you are, ${d.e(d.guest || "friend")}</b><small>Pack the kurta. Iron it too.</small></span></li>
          ${steps}
          <li class="rt-end"><span class="rt-si">${pinSvg}</span><span><b>Arrive at the mandap</b><small>${d.e(d.venue)}</small></span></li>
        </ol>
      </div>
    </div>`;
  },
  css: `
  .fmt-route.cover, .fmt-route.hero2 { color: var(--c-ink); font-family: "Manrope", sans-serif; background: color-mix(in srgb, var(--c-page) 85%, #fff); }
  .rt-map { position: relative; overflow: hidden; }
  .rt-map > svg { display: block; width: 100%; height: 100%; }
  .rt-full { position: absolute; inset: 0 0 170px; }
  .rt-full > svg { transform-origin: 52% 60%; transition: transform 1.7s cubic-bezier(.55,0,.2,1) 0.25s; }
  .rt-land { fill: color-mix(in srgb, var(--c-page) 70%, #fff); }
  .rt-water { fill: color-mix(in srgb, var(--c-accent) 24%, #fff); stroke: color-mix(in srgb, var(--c-accent) 30%, #fff); stroke-width: 2; }
  .rt-park { fill: color-mix(in srgb, var(--c-accent2) 14%, var(--c-page)); }
  .rt-tree circle { fill: color-mix(in srgb, var(--c-accent2) 26%, var(--c-page)); }
  .rt-blk rect { fill: color-mix(in srgb, var(--c-surface) 75%, var(--c-page)); stroke: color-mix(in srgb, var(--c-ink) 7%, transparent); }
  .rt-road-o path { fill: none; stroke: color-mix(in srgb, var(--c-ink) 14%, transparent); stroke-width: 15; }
  .rt-road path, circle.rt-road { fill: #fff; stroke: #fff; stroke-width: 12; }
  .rt-road path { fill: none; }
  .rt-st path { fill: none; stroke: #fff; stroke-width: 5; }
  .rt-chowk { fill: color-mix(in srgb, var(--c-accent2) 30%, #fff); }
  .rt-lbl text { font: 600 8.5px "Manrope", sans-serif; fill: color-mix(in srgb, var(--c-ink) 55%, transparent); letter-spacing: 0.02em; }
  .rt-lbl .rt-lk, .rt-lbl .rt-pk { font-style: italic; font-size: 10px; fill: color-mix(in srgb, var(--c-ink) 45%, transparent); }
  .rt-poi circle { fill: var(--c-accent2); stroke: #fff; stroke-width: 1.5; } .rt-poi text { font: 700 8.5px "Manrope", sans-serif; fill: color-mix(in srgb, var(--c-ink) 70%, transparent); }
  .rt-path-o, .rt-path { fill: none; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 1; }
  .rt-path-o { stroke: color-mix(in srgb, var(--c-accent) 55%, #000); stroke-width: 12; }
  .rt-path { stroke: var(--c-accent); stroke-width: 8; }
  .rt-dot { fill: var(--c-accent); }
  .rt-halo { fill: color-mix(in srgb, var(--c-accent) 25%, transparent); animation: rt-halo 2s ease-out infinite; transform-box: fill-box; transform-origin: center; }
  @keyframes rt-halo { from { transform: scale(0.4); opacity: 1; } to { transform: scale(1.6); opacity: 0; } }
  .rt-ring { fill: color-mix(in srgb, var(--c-accent2) 20%, transparent); stroke: var(--c-accent2); stroke-width: 1.5; stroke-dasharray: 3 3; }
  .rt-ring2 { fill: var(--c-accent2); }
  .rt-pin-g { transform: translate(290px, 156px); }
  .rt-pin-b { fill: var(--c-accent2); filter: drop-shadow(0 3px 3px rgba(0,0,0,0.25)); } .rt-pin-h { fill: var(--c-accent2); } .rt-pin-sh { fill: rgba(0,0,0,0.28); }
  .rt-full .rt-pin-g { opacity: 0; transform: translate(290px, -80px); }
  .rt-full .rt-pin-sh { opacity: 0; }
  .rt-done .rt-path, .rt-done .rt-path-o { stroke-dashoffset: 0; }
  .open .rt-path, .open .rt-path-o { stroke-dashoffset: 0; transition: stroke-dashoffset 1.15s cubic-bezier(.5,0,.3,1) 0.25s; }
  .open .rt-full .rt-pin-g { animation: rt-drop 0.75s cubic-bezier(.3,0,.5,1) 1.3s forwards; }
  .open .rt-full .rt-pin-sh { opacity: 1; transition: opacity 0.3s 1.6s; }
  @keyframes rt-drop { 0% { opacity: 1; transform: translate(290px, -80px); } 58% { transform: translate(290px, 156px) scale(1.12, 0.84); } 76% { transform: translate(290px, 140px); } 100% { opacity: 1; transform: translate(290px, 156px); } }
  .open .rt-full > svg { transform: scale(1.12) translateY(12px); }
  .rt-search, .rt-turn { position: absolute; z-index: 2; left: 14px; right: 14px; top: 16px; display: flex; align-items: center; gap: 12px; border-radius: 18px; text-align: left; }
  .rt-search { padding: 12px 16px; background: #fff; box-shadow: 0 8px 24px color-mix(in srgb, var(--c-ink) 18%, transparent); font: 700 16px "Manrope", sans-serif; color: #1c1c22; transition: opacity 0.3s, transform 0.4s; }
  .rt-search small { display: block; font: 600 11px "Manrope", sans-serif; color: #77737f; text-transform: uppercase; letter-spacing: 0.1em; }
  .rt-sdot { flex: none; width: 14px; height: 14px; border-radius: 50%; background: var(--c-accent2); box-shadow: 0 0 0 4px color-mix(in srgb, var(--c-accent2) 22%, transparent); }
  .rt-turn { padding: 14px 16px; color: #fff; background: color-mix(in srgb, var(--c-ink) 92%, #000); box-shadow: 0 12px 28px rgba(0,0,0,0.3); opacity: 0; transform: translateY(-140%); transition: transform 0.6s cubic-bezier(.2,.8,.2,1) 0.45s, opacity 0.3s 0.45s; }
  .rt-turn b { display: block; font: 800 26px/1 "Manrope", sans-serif; margin-bottom: 3px; }
  .rt-turn span:last-child { font: 600 16px/1.2 "Manrope", sans-serif; }
  .rt-ta { flex: none; width: 46px; height: 46px; border-radius: 12px; display: grid; place-items: center; background: var(--c-accent); }
  .rt-ta svg { width: 30px; }
  .open .rt-search { opacity: 0; transform: translateY(-20px); }
  .open .rt-turn { opacity: 1; transform: none; }
  .rt-fab { position: absolute; z-index: 2; right: 14px; bottom: 214px; width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; background: #fff; color: var(--c-accent2);
    box-shadow: 0 6px 16px color-mix(in srgb, var(--c-ink) 20%, transparent); transition: transform 1.5s cubic-bezier(.5,0,.2,1) 0.3s; }
  .rt-fab svg { width: 20px; margin-top: -6px; } .rt-fab small { position: absolute; bottom: 5px; font: 800 8px "Manrope", sans-serif; color: #77737f; }
  .open .rt-fab { transform: rotate(-35deg); }
  .rt-sheet { position: absolute; z-index: 3; left: 0; right: 0; bottom: 0; padding: 10px 20px 26px; text-align: left; border-radius: 26px 26px 0 0; background: #fff; color: #1c1c22;
    box-shadow: 0 -10px 30px color-mix(in srgb, var(--c-ink) 16%, transparent); }
  .rt-handle { display: block; width: 38px; height: 5px; margin: 0 auto 10px; border-radius: 3px; background: #d6d3da; }
  .rt-eta { display: flex; align-items: baseline; gap: 8px; }
  .rt-eta b { font: 800 30px "Manrope", sans-serif; color: color-mix(in srgb, var(--c-accent) 80%, #000); letter-spacing: -0.02em; }
  .rt-eta span { font: 600 15px "Manrope", sans-serif; color: #6c6875; }
  .rt-sheet h1 { margin: 2px 0 2px; font: 700 18px/1.25 "Manrope", sans-serif; }
  .rt-sheet p { margin: 0 0 14px; font: 500 14px/1.35 "Manrope", sans-serif; color: #6c6875; }
  .rt-acts { display: flex; align-items: center; gap: 14px; }
  .rt-go { display: inline-flex; align-items: center; justify-content: center; gap: 8px; flex: 1; height: 52px; border: 0; border-radius: 26px; cursor: pointer;
    font: 800 18px "Manrope", sans-serif; color: #fff; background: color-mix(in srgb, var(--c-accent) 85%, #000); box-shadow: 0 8px 20px color-mix(in srgb, var(--c-accent) 40%, transparent); }
  .rt-go svg { width: 20px; transform: rotate(0deg); }
  .rt-guest { font: 700 14px "Manrope", sans-serif; color: #6c6875; }
  .open .rt-go { transform: scale(0.96); filter: brightness(1.1); transition: 0.2s; }
  .rt-hero { width: 100%; max-width: 400px; }
  .rt-mini { position: relative; border-radius: 26px; overflow: hidden; box-shadow: 0 18px 40px color-mix(in srgb, var(--c-ink) 20%, transparent), inset 0 0 0 1px color-mix(in srgb, var(--c-ink) 10%, transparent); }
  .rt-mini .rt-map { height: 350px; }
  .rt-chip { position: absolute; left: 14px; top: 14px; padding: 8px 14px; border-radius: 14px; background: color-mix(in srgb, var(--c-ink) 92%, #000); color: #fff; font: 600 13px "Manrope", sans-serif; text-align: left; }
  .rt-chip b { display: block; font: 800 20px/1.1 "Manrope", sans-serif; color: color-mix(in srgb, var(--c-accent) 50%, #fff); }
  .rt-card { position: relative; margin: -24px 10px 0; padding: 20px 20px 12px; border-radius: 24px; text-align: left; background: #fff; color: #1c1c22; box-shadow: 0 14px 34px color-mix(in srgb, var(--c-ink) 14%, transparent); }
  .rt-k { margin: 0; font: 700 11px "Manrope", sans-serif; letter-spacing: 0.14em; text-transform: uppercase; color: color-mix(in srgb, var(--c-accent) 85%, #000); }
  .rt-card h1 { margin: 4px 0 2px; font: 800 30px/1.1 "Manrope", sans-serif; letter-spacing: -0.02em; }
  .rt-when { margin: 0 0 10px; font: 600 15px "Manrope", sans-serif; color: #6c6875; }
  .rt-steps { list-style: none; margin: 0; padding: 0; position: relative; }
  .rt-steps::before { content: ""; position: absolute; left: 17px; top: 20px; bottom: 26px; border-left: 3px dotted color-mix(in srgb, var(--c-accent) 50%, #ccc); }
  .rt-steps li { position: relative; display: flex; align-items: center; gap: 14px; padding: 8px 0; }
  .rt-steps li + li { border-top: 1px solid #efedf1; }
  .rt-si { flex: none; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; color: #fff; background: color-mix(in srgb, var(--c-accent) 85%, #000); }
  .rt-si svg { width: 20px; }
  .rt-start { background: #fff; box-shadow: inset 0 0 0 9px var(--c-accent); }
  .rt-end .rt-si { background: none; } .rt-end .rt-pin { width: 30px; overflow: visible; }
  .rt-steps b { display: block; font: 700 16px/1.25 "Manrope", sans-serif; } .rt-steps small { font: 500 13px "Manrope", sans-serif; color: #6c6875; }
  `,
};
