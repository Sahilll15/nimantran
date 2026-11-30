const sun = (r = 6.5) => `<g class="wx-s"><circle cx="16" cy="16" r="${r}"/>${Array.from({ length: 8 }, (_, i) => `<path d="M16 3.2v3.4" transform="rotate(${i * 45} 16 16)"/>`).join("")}</g>`;
const cloudP = "M8.5 26h15.2a5.3 5.3 0 0 0 .5-10.6 7.4 7.4 0 0 0-14.1 1.8A4.4 4.4 0 0 0 8.5 26z";
const I = {
  sun: `<svg viewBox="0 0 32 32">${sun()}</svg>`,
  part: `<svg viewBox="0 0 32 32"><g transform="translate(-5 -6) scale(.85)">${sun(6)}</g><path class="wx-c" d="${cloudP}"/></svg>`,
  cloud: `<svg viewBox="0 0 32 32"><path class="wx-c" d="${cloudP}" transform="translate(0 -3)"/></svg>`,
  rain: `<svg viewBox="0 0 32 32"><path class="wx-c" d="${cloudP}" transform="translate(0 -6)"/><path class="wx-d" d="M11 24l-1.5 4M16.5 24l-1.5 4M22 24l-1.5 4"/></svg>`,
  dance: `<svg viewBox="0 0 32 32"><path class="wx-c" d="${cloudP}" transform="translate(0 -6)"/><path class="wx-m" d="M13 30V22.5l6-1.5V28"/><circle class="wx-mf" cx="11.6" cy="30" r="1.6"/><circle class="wx-mf" cx="17.6" cy="28.4" r="1.6"/></svg>`,
  heart: `<svg viewBox="0 0 32 32">${sun(7.5)}<path class="wx-h" d="M16 20.3l-3.6-3.4a2.3 2.3 0 0 1 3.3-3.2l.3.3.3-.3a2.3 2.3 0 0 1 3.3 3.2z"/></svg>`,
  moon: `<svg viewBox="0 0 32 32"><path class="wx-mo" d="M20 5.5a10 10 0 1 0 6.5 15.4A8 8 0 0 1 20 5.5z"/><path class="wx-st" d="M8 6l.7 1.8L10.5 8.5l-1.8.7L8 11l-.7-1.8L5.5 8.5l1.8-.7z"/></svg>`,
  pin: `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M21 3 3 10.5l7.5 3L13.5 21z"/></svg>`,
};
// Each function gets a forecast; unknown names fall back to a warm generic one.
const forecast = (name) => {
  const n = name.toLowerCase();
  if (/haldi/.test(n)) return ["rain", "Yellow showers", 62];
  if (/mehe?ndi/.test(n)) return ["part", "Green, chance of henna", 74];
  if (/sangeet|cocktail|party/.test(n)) return ["dance", "Scattered dancing", 88];
  if (/wedding|shaadi|vivah|phera|lagan/.test(n)) return ["heart", "100% chance of shaadi", 100];
  if (/reception|dinner/.test(n)) return ["moon", "Clear skies, heavy dinner", 94];
  return ["part", "Warm, with family", 80];
};
const clouds = `<div class="wx-clouds">${[1, 2, 3, 4, 5].map((i) => `<svg class="wx-cl wx-cl${i}" viewBox="0 0 220 110"><path d="M34 100a30 30 0 0 1 2-59 42 42 0 0 1 78-16 34 34 0 0 1 60 14 30 30 0 0 1 14 61z"/></svg>`).join("")}</div>`;
const now = (d) => `
  <div class="wx-now">
    <p class="wx-loc">${I.pin}Forecast for ${d.e(d.guest || "you")}</p>
    <h1 class="wx-city" style="--n:${Math.max(10, [...d.city].length)}">${d.e(d.city)}</h1>
    <div class="wx-big"><span class="wx-n">100</span><sup>%</sup></div>
    <p class="wx-cond">chance of shaadi</p>
    <p class="wx-hl"><span>H: Happy</span><span>L: Lehenga</span></p>
  </div>`;
const hourly = (d) => `
  <div class="wx-card wx-hours">
    <p class="wx-cap">${d.weekday}, ${d.day} ${d.monthShort}. Clear skies, full hearts, light drizzle of happy tears.</p>
    <div class="wx-hrow">${[["Now", "part", "60%"], ["Baraat", "sun", "85%"], [d.time, "heart", "100%"], ["Dinner", "moon", "100%"], ["Late", "dance", "120%"]]
      .map(([t, ic, p], i) => `<div class="${i === 2 ? "on" : ""}"><small>${d.e(t)}</small>${I[ic]}<b>${p}</b></div>`).join("")}</div>
  </div>`;

export default {
  id: "weather",
  fonts: ["Outfit:wght@200;300;400;500;600"],
  openLabel: "Clear the clouds",
  openMs: 2400,
  cover: (d) => `
    <div class="wx-sky"><div class="wx-sun"><i></i></div></div>
    ${now(d)}
    ${clouds}
    <p class="wx-hint">Something big is rolling in</p>
    <div class="wx-rise">${hourly(d)}</div>`,
  hero: (d) => `
    <div class="wx-sky"><div class="wx-sun"><i></i></div></div>
    ${now(d)}
    <div class="wx-col">
      ${hourly(d)}
      <div class="wx-card">
        <p class="wx-head">${I.sun}${d.events.length || 1}-function forecast</p>
        ${(d.events.length ? d.events : [{ name: "Wedding", short: `${d.day} ${d.monthShort}` }]).map((e) => { const [ic, txt, pct] = forecast(e.name); return `
          <div class="wx-day"><span class="wx-dn"><b>${d.e(e.name)}</b><small>${d.e(e.short)}</small></span>${I[ic]}<span class="wx-dt">${txt}</span><span class="wx-bar"><i style="width:${pct}%"></i></span></div>`; }).join("")}
      </div>
      <div class="wx-tiles">
        <div class="wx-card"><p class="wx-head">Wind</p><b>Baraat</b><span>Coming in from the east at 12 dhol per hour</span></div>
        <div class="wx-card"><p class="wx-head">Humidity</p><b>98%</b><span>Happy tears expected during the vidaai</span></div>
        <div class="wx-card"><p class="wx-head">UV index</p><b>Glowing</b><span>Haldi applied. No sunscreen needed</span></div>
        <div class="wx-card"><p class="wx-head">Muhurat</p><b>${d.e(d.time)}</b><span>${d.e(d.venue)}</span></div>
      </div>
    </div>`,
  onOpen(root) {
    const n = root.querySelector(".wx-n"), t0 = performance.now();
    if (!n || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const step = (t) => { const k = Math.min(1, (t - t0 - 500) / 1100); n.textContent = Math.round(100 * (1 - (1 - Math.max(0, k)) ** 3)); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  },
  css: `
  .fmt-weather.cover, .fmt-weather.hero2 { color: #fff; font-family: "Outfit", sans-serif;
    background: linear-gradient(180deg, color-mix(in srgb, var(--c-accent) 72%, var(--c-ink) 28%) 0%, color-mix(in srgb, var(--c-accent) 80%, var(--c-accent2) 20%) 55%, color-mix(in srgb, var(--c-accent) 62%, var(--c-page)) 100%); }
  .fmt-weather.cover .cover-inner { justify-content: flex-start; }
  .wx-sky { position: absolute; inset: 0; overflow: hidden; pointer-events: none;
    background: radial-gradient(90% 50% at 80% 8%, color-mix(in srgb, #fff 26%, transparent), transparent 70%), var(--art-tile); }
  .wx-sun { position: absolute; right: -30px; top: 40px; width: 190px; height: 190px; border-radius: 50%;
    background: radial-gradient(circle, #fff 0 18%, color-mix(in srgb, var(--c-accent) 10%, #FFD36A) 34%, color-mix(in srgb, var(--c-accent) 14%, #FFC23D) 46%, transparent 47%);
    filter: drop-shadow(0 0 40px color-mix(in srgb, #FFE39A 80%, transparent)); }
  .wx-sun i { position: absolute; inset: -60px; border-radius: 50%; background: repeating-conic-gradient(color-mix(in srgb, #FFE7A8 32%, transparent) 0 5deg, transparent 5deg 15deg);
    -webkit-mask: radial-gradient(circle, transparent 30%, #000 34%, transparent 70%); mask: radial-gradient(circle, transparent 30%, #000 34%, transparent 70%); animation: wx-spin 40s linear infinite; }
  @keyframes wx-spin { to { transform: rotate(360deg); } }
  .wx-now { position: relative; z-index: 1; width: 100%; padding: 52px 26px 0; text-align: left; text-shadow: 0 1px 12px color-mix(in srgb, var(--c-ink) 25%, transparent); }
  .wx-loc { display: flex; align-items: center; gap: 6px; margin: 0; font: 500 13px "Outfit", sans-serif; letter-spacing: 0.08em; text-transform: uppercase; opacity: 0.9; }
  .wx-loc svg { width: 13px; }
  .wx-city { margin: 2px 0 0; font: 400 min(34px, calc(560px / var(--n)))/1.1 "Outfit", sans-serif; }
  .wx-big { display: flex; align-items: flex-start; margin: -4px 0 0 -6px; font: 200 128px/1 "Outfit", sans-serif; letter-spacing: -0.06em; font-variant-numeric: tabular-nums; }
  .wx-big sup { font-size: 0.42em; font-weight: 300; margin: 18px 0 0 6px; letter-spacing: 0; }
  .wx-cond { margin: -6px 0 2px; font: 400 23px "Outfit", sans-serif; }
  .wx-hl { display: flex; gap: 14px; margin: 0; font: 400 17px "Outfit", sans-serif; opacity: 0.9; }
  .wx-clouds { position: absolute; inset: 0; z-index: 2; pointer-events: none; }
  .wx-cl { position: absolute; fill: #fff; filter: drop-shadow(0 10px 18px color-mix(in srgb, var(--c-ink) 22%, transparent)); transition: transform 1.3s cubic-bezier(.6,0,.25,1), opacity 1.1s 0.2s; }
  .wx-cl path { fill: color-mix(in srgb, #fff 92%, var(--c-ink)); }
  .wx-cl1 { width: 300px; left: -70px; top: 300px; } .wx-cl2 { width: 260px; right: -60px; top: 330px; opacity: 0.95; }
  .wx-cl3 { width: 200px; right: -50px; top: 112px; } .wx-cl4 { width: 150px; right: -40px; top: 184px; opacity: 0.9; } .wx-cl5 { width: 340px; left: 10px; top: 400px; }
  .wx-cl1, .wx-cl5 { animation: wx-bob 6s ease-in-out infinite alternate; } .wx-cl2, .wx-cl4 { animation: wx-bob 7s ease-in-out -3s infinite alternate; }
  @keyframes wx-bob { to { translate: 12px -6px; } }
  .wx-hint { position: absolute; z-index: 3; left: 0; right: 0; top: 452px; margin: 0; text-align: center; font: 500 16px "Outfit", sans-serif; color: color-mix(in srgb, var(--c-ink) 85%, #000); transition: opacity 0.4s; }
  .wx-rise { position: absolute; z-index: 3; left: 16px; right: 16px; top: 380px; opacity: 0; transform: translateY(80px); transition: transform 1s cubic-bezier(.2,.8,.2,1) 0.9s, opacity 0.6s 0.9s; }
  .open .wx-cl1, .open .wx-cl5 { transform: translateX(-120%); } .open .wx-cl2, .open .wx-cl4, .open .wx-cl3 { transform: translateX(130%); }
  .open .wx-cl { opacity: 0; }
  .open .wx-hint { opacity: 0; }
  .open .wx-rise { opacity: 1; transform: none; }
  .open .wx-sun { animation: wx-bloom 1.6s cubic-bezier(.2,.7,.2,1) 0.3s both; }
  @keyframes wx-bloom { 0% { transform: translate(0, 40px) scale(0.8); } 100% { transform: none; filter: drop-shadow(0 0 70px #FFE39A); } }
  .wx-card { position: relative; border-radius: 22px; padding: 12px 14px; text-align: left; color: #fff;
    background: color-mix(in srgb, var(--c-ink) 14%, transparent); backdrop-filter: blur(18px) saturate(1.3); -webkit-backdrop-filter: blur(18px) saturate(1.3);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, #fff 22%, transparent), 0 10px 30px color-mix(in srgb, var(--c-ink) 14%, transparent); }
  .wx-cap { margin: 0 0 8px; padding-bottom: 8px; font: 400 14px/1.35 "Outfit", sans-serif; border-bottom: 1px solid color-mix(in srgb, #fff 25%, transparent); }
  .wx-hrow { display: flex; justify-content: space-between; }
  .wx-hrow div { display: flex; flex-direction: column; align-items: center; gap: 4px; width: 20%; padding: 4px 0; border-radius: 14px; }
  .wx-hrow div.on { background: color-mix(in srgb, #fff 18%, transparent); }
  .wx-hrow small { font: 500 12.5px "Outfit", sans-serif; white-space: nowrap; }
  .wx-hrow b { font: 500 16px "Outfit", sans-serif; }
  .wx-card svg { width: 30px; height: 30px; overflow: visible; }
  .wx-s circle { fill: color-mix(in srgb, var(--c-accent) 25%, #FFD047); } .wx-s path { stroke: color-mix(in srgb, var(--c-accent) 25%, #FFD047); stroke-width: 2.4; stroke-linecap: round; }
  .wx-c { fill: #fff; } .wx-d { stroke: color-mix(in srgb, var(--c-accent) 20%, #FFD047); stroke-width: 2.4; stroke-linecap: round; }
  .wx-m { fill: none; stroke: #fff; stroke-width: 1.8; } .wx-mf { fill: #fff; }
  .wx-h { fill: var(--c-accent2); } .wx-mo { fill: #FFF3C8; } .wx-st { fill: #fff; }
  .wx-col { position: relative; z-index: 1; display: flex; flex-direction: column; gap: 12px; width: 100%; max-width: 400px; margin-top: 22px; }
  .fmt-weather.hero2 .wx-now { padding: 0 8px; }
  .fmt-weather.hero2 .wx-sun { top: 60px; }
  .wx-head { display: flex; align-items: center; gap: 6px; margin: 0 0 6px; font: 500 12px "Outfit", sans-serif; letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.75; }
  .wx-head svg { width: 16px !important; height: 16px !important; }
  .wx-day { display: grid; grid-template-columns: 96px 32px 1fr; grid-template-rows: auto auto; column-gap: 10px; align-items: center; padding: 8px 0; border-top: 1px solid color-mix(in srgb, #fff 18%, transparent); }
  .wx-dn { grid-row: span 2; } .wx-dn b { display: block; font: 500 18px/1.1 "Outfit", sans-serif; } .wx-dn small { font: 400 13px "Outfit", sans-serif; opacity: 0.75; }
  .wx-day svg { grid-row: span 2; }
  .wx-dt { font: 400 15px/1.2 "Outfit", sans-serif; }
  .wx-bar { height: 5px; margin-top: 6px; border-radius: 3px; background: color-mix(in srgb, #fff 18%, transparent); overflow: hidden; }
  .wx-bar i { display: block; height: 100%; border-radius: 3px; background: linear-gradient(90deg, #fff, color-mix(in srgb, var(--c-accent) 30%, #FFD047)); }
  .wx-tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .wx-tiles .wx-card b { display: block; font: 300 30px/1.05 "Outfit", sans-serif; margin-bottom: 6px; }
  .wx-tiles .wx-card span { font: 400 14px/1.3 "Outfit", sans-serif; opacity: 0.9; }
  `,
};
