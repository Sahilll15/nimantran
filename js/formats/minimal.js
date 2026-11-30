// Name size shrinks with length so long names still fit one line.
const fit = (s) => `--n:${Math.max(4, [...String(s)].length)}`;
const dot = `<i class="mn-dot"></i>`;
const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .09 0 0 0 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export default {
  id: "minimal",
  fonts: ["Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..500", "Instrument Sans:wght@400;500;600"],
  openLabel: "Turn the page",
  openMs: 2100,
  cover: (d) => `
    <div class="mn-sheet">
      <div class="mn-top"><span>Nimantran ${dot} No. ${d.day}</span><span>For ${d.e(d.guest || "you")}</span></div>
      <p class="mn-kick">The wedding of</p>
      <div class="mn-stack">
        <h1 class="mn-name mn-a" style="${fit(d.groom)}">${d.e(d.groom)}</h1>
        <div class="mn-split">
          <span class="mn-line"></span>
          <p class="mn-date"><b>${d.day}.${d.mm}.${d.year}</b><span>${d.weekday}, ${d.e(d.time)}, ${d.e(d.city)}</span></p>
          <span class="mn-line"></span>
        </div>
        <span class="mn-amp">&amp;</span>
        <h1 class="mn-name mn-b" style="${fit(d.bride)}">${d.e(d.bride)}</h1>
      </div>
      <p class="mn-side">Save the date</p>
      <p class="mn-foot">Request the pleasure of your company</p>
    </div>`,
  hero: (d) => `
    <div class="mn-sheet mn-hero">
      <div class="mn-top"><span>The wedding of</span><span>${d.e(d.city)} ${dot} ${d.year}</span></div>
      <h1 class="mn-name mn-a" style="${fit(d.groom)}">${d.e(d.groom)}</h1>
      <span class="mn-amp">&amp;</span>
      <h1 class="mn-name mn-b" style="${fit(d.bride)}">${d.e(d.bride)}</h1>
      <div class="mn-when">
        <b class="mn-big">${d.day}</b>
        <div><em>${d.month}</em><span>${d.weekday}, ${d.e(d.time)}</span><span class="mn-venue">${d.e(d.venue)}</span></div>
      </div>
      <div class="mn-fams"><p><small>His side</small>${d.e(d.groomFamily)}</p><p><small>Her side</small>${d.e(d.brideFamily)}</p></div>
      <p class="mn-sign">${d.e(d.guest ? `${d.guest}, we` : "We")} saved you a seat. Front row, obviously.</p>
    </div>`,
  css: `
  .fmt-minimal.cover, .fmt-minimal.hero2 { color: var(--c-ink); background: ${noise}, linear-gradient(180deg, color-mix(in srgb, var(--c-page) 70%, #fff), var(--c-page)); }
  .mn-sheet { position: relative; width: 100%; max-width: 400px; height: 100%; padding: 26px 22px 0; text-align: left; font-family: "Instrument Sans", sans-serif; }
  .mn-top { display: flex; justify-content: space-between; align-items: center; padding-bottom: 9px; border-bottom: 0.5px solid color-mix(in srgb, var(--c-ink) 55%, transparent);
    font: 500 10.5px "Instrument Sans", sans-serif; letter-spacing: 0.16em; text-transform: uppercase; }
  .mn-dot { display: inline-block; width: 4px; height: 4px; border-radius: 50%; background: var(--c-accent); vertical-align: middle; margin: 0 6px 2px; }
  .mn-kick { margin: 56px 0 0; font: italic 300 19px "Fraunces", serif; font-variation-settings: "opsz" 24; color: color-mix(in srgb, var(--c-ink) 75%, var(--c-page)); }
  .mn-stack { position: relative; margin-top: 4px; }
  .mn-name { margin: 0; font: 300 min(31vw, 128px, calc(178vw / var(--n)))/0.82 "Fraunces", serif; font-variation-settings: "opsz" 144; letter-spacing: -0.045em; white-space: nowrap; }
  .mn-b { text-align: right; }
  .mn-amp { display: block; position: relative; z-index: 2; width: max-content; margin: -0.18em 0 -0.32em 34%; font: italic 300 74px/1 "Fraunces", serif; font-variation-settings: "opsz" 144; color: var(--c-accent); }
  .mn-split { position: absolute; left: 0; right: 0; top: 50%; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 10px; transform: translateY(-50%); clip-path: inset(50% 0 50% 0); }
  .mn-line { height: 0.5px; background: var(--c-ink); transform: scaleX(0); }
  .mn-line:first-child { transform-origin: right; } .mn-line:last-child { transform-origin: left; }
  .mn-date { margin: 0; text-align: center; }
  .mn-date b { display: block; font: 400 40px/1 "Fraunces", serif; font-variation-settings: "opsz" 72; letter-spacing: -0.02em; color: var(--c-accent); }
  .mn-date span { display: block; margin-top: 6px; font: 500 10px "Instrument Sans", sans-serif; letter-spacing: 0.14em; text-transform: uppercase; }
  .mn-side { position: absolute; right: 10px; top: 104px; margin: 0; writing-mode: vertical-rl; font: 500 10px "Instrument Sans", sans-serif; letter-spacing: 0.24em; text-transform: uppercase; opacity: 0.6; }
  .mn-foot { position: absolute; left: 22px; right: 22px; top: 69%; margin: 0; padding-top: 10px; border-top: 0.5px solid color-mix(in srgb, var(--c-ink) 55%, transparent); font: italic 300 17px "Fraunces", serif; font-variation-settings: "opsz" 24; text-align: center; }
  .cover .mn-stack .mn-name, .cover .mn-amp { transition: transform 1.1s cubic-bezier(.7,0,.2,1), opacity 0.8s; }
  .open .mn-a { transform: translate(-14%, -78px); }
  .open .mn-b { transform: translate(14%, 78px); }
  .open .mn-amp { transform: scale(0.4); opacity: 0; }
  .open .mn-split { clip-path: inset(-20% 0 -20% 0); transition: clip-path 0.9s cubic-bezier(.7,0,.2,1) 0.35s; }
  .open .mn-line { transform: scaleX(1); transition: transform 0.7s cubic-bezier(.3,.7,.2,1) 0.9s; }
  .open .mn-kick, .open .mn-foot, .open .mn-side { opacity: 0; transition: opacity 0.5s; }
  .mn-hero { height: auto; padding: 4px 4px 0; }
  .mn-hero .mn-name { margin-top: 30px; }
  .mn-hero .mn-b { margin-top: 0; }
  .mn-hero .mn-amp { margin-left: 40%; }
  .mn-when { display: grid; grid-template-columns: auto 1fr; gap: 16px; align-items: center; margin-top: 30px; padding: 16px 0; border-top: 0.5px solid var(--c-ink); border-bottom: 0.5px solid var(--c-ink); }
  .mn-big { font: 300 112px/0.8 "Fraunces", serif; font-variation-settings: "opsz" 144; letter-spacing: -0.05em; color: var(--c-accent); }
  .mn-when em { display: block; font: italic 300 30px/1 "Fraunces", serif; font-variation-settings: "opsz" 72; margin-bottom: 8px; }
  .mn-when span { display: block; font: 500 12px/1.45 "Instrument Sans", sans-serif; letter-spacing: 0.1em; text-transform: uppercase; }
  .mn-when .mn-venue { text-transform: none; letter-spacing: 0.01em; font-size: 14px; opacity: 0.8; }
  .mn-fams { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 18px; }
  .mn-fams p { margin: 0; font: 400 13.5px/1.45 "Instrument Sans", sans-serif; }
  .mn-fams small { display: block; margin-bottom: 4px; font: 600 10px "Instrument Sans", sans-serif; letter-spacing: 0.18em; text-transform: uppercase; color: var(--c-accent); }
  .mn-sign { margin: 30px 0 0; font: italic 300 22px/1.25 "Fraunces", serif; font-variation-settings: "opsz" 36; }
  `,
};
