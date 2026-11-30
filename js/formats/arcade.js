const GROOM = ["....oggo....", "...otggto...", "..otttttto..", ".ottTttTtto.", ".otttttttto.", "..osssssso..", "..osesseso..", "..ossmmsso..", "...osssso...", "..owwggwwo..",
  ".owwwggwwwo.", "oswwwggwwwso", "oswwwggwwwso", ".sowwggwwos.", "..owwwwwwo..", "..oWwwwwWo..", "..oppooppo..", "..oppooppo..", "..okkookko..", "okkko..okkko"];
const BRIDE = ["....oooo....", "...ohhhho...", "..odhhhhdo..", ".oddhhhhddo.", ".odhsssshdo.", ".odsessesdo.", ".odgssssgdo.", ".odssmmssdo.", ".oddossoddo.", ".odrrggrrdo.",
  "osdrrrrrrdso", "osdrgrrgrdso", ".sorrrrrros.", "..orrggrro..", ".orrrrrrrro.", ".orgrrrrgro.", "orrrrggrrrro", "orgrrrrrrgro", "orrrrrrrrrro", "oggggggggggo"];
const HEART = [".oo.oo.", "ohhohho", "ohhhhho", ".ohhho.", "..oho..", "...o..."];
// Runs of the same colour become one rect, so a sprite is ~80 nodes, not 240.
const sprite = (rows, cls) => {
  let r = "";
  rows.forEach((row, y) => { for (let x = 0; x < row.length;) { const c = row[x]; let w = 1; while (row[x + w] === c) w++; if (c !== ".") r += `<rect class="p${c}" x="${x}" y="${y}" width="${w}" height="1"/>`; x += w; } });
  return `<svg class="${cls}" viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
};
const hud = (d) => `<div class="ar-hud"><p><b class="ar-1up">1UP</b>${d.e((d.guest || "player").toUpperCase())}</p><p><b>HI-SCORE</b>${d.day.padStart(2, "0")}${d.mm}${d.year}</p></div>`;
const title = (d) => `<h1 class="ar-title"><span style="--n:${Math.max(5, [...d.groom].length)}">${d.e(d.groom.toUpperCase())}</span>${sprite(HEART, "ar-heart")}<span style="--n:${Math.max(5, [...d.bride].length)}">${d.e(d.bride.toUpperCase())}</span></h1>`;
const stars = `<div class="ar-stars">${Array.from({ length: 28 }, (_, i) => `<i style="left:${(i * 37) % 100}%;top:${(i * 53) % 62}%;--d:${(i % 5) * 0.4}s"></i>`).join("")}</div>`;
const crt = `<div class="ar-crt"></div>`;
const isWedding = (n) => /wedding|shaadi|vivah|phera|lagan/i.test(n);

export default {
  id: "arcade",
  fonts: ["Press Start 2P"],
  openLabel: "PRESS START",
  openMs: 2300,
  cover: (d) => {
    const first = d.events[0] || { name: "Wedding", short: `${d.day} ${d.monthShort}` };
    return `
    ${stars}${hud(d)}
    <div class="ar-main">
      ${title(d)}
      <p class="ar-sub">The wedding quest</p>
      <div class="ar-stage">${sprite(GROOM, "ar-g")}${sprite(HEART, "ar-love")}${sprite(BRIDE, "ar-b")}</div>
      <div class="ar-ground"></div>
    </div>
    <p class="ar-copy">&copy;${d.year} TWO FAMILIES INC<span>CREDIT 01</span></p>
    <div class="ar-wipe">${Array.from({ length: 96 }, (_, i) => `<i style="--k:${(i % 8) + Math.floor(i / 8)}"></i>`).join("")}</div>
    <div class="ar-ready"><p>STAGE 1</p><b>${d.e(first.name.toUpperCase())}</b><small>${d.e(first.short.toUpperCase())}</small><p class="ar-go">READY?</p></div>
    <div class="ar-flash"></div>${crt}`;
  },
  hero: (d) => {
    const evs = d.events.length ? d.events : [{ name: "Wedding", short: `${d.day} ${d.monthShort}` }];
    return `${stars}${hud(d)}
    <div class="ar-sel">
      <p class="ar-h">Select stage</p>
      <div class="ar-cast">${sprite(GROOM, "ar-g")}<p><span>P1 ${d.e(d.groom.toUpperCase())}</span><span>P2 ${d.e(d.bride.toUpperCase())}</span><span class="ar-you">+ ${d.e((d.guest || "you").toUpperCase())}</span></p>${sprite(BRIDE, "ar-b")}</div>
      <ol class="ar-list">${evs.map((e, i) => `<li class="${isWedding(e.name) ? "boss" : ""}"><i>&#9654;</i><span>1-${i + 1}</span><b>${d.e(e.name.toUpperCase())}</b>${isWedding(e.name) ? `<em>FINAL</em>` : ""}<small>${d.e(e.short.toUpperCase())}</small></li>`).join("")}</ol>
      <p class="ar-world">WORLD: ${d.e(d.city.toUpperCase())}<br>START: ${d.e(d.time.toUpperCase())}, ${d.day} ${d.monthShort.toUpperCase()} ${d.year}</p>
      <p class="ar-coin">Insert coin: your blessings</p>
    </div>${crt}`;
  },
  css: `
  .fmt-arcade.cover, .fmt-arcade.hero2 { color: var(--c-ink); font-family: "Press Start 2P", monospace; -webkit-font-smoothing: none;
    background: radial-gradient(120% 80% at 50% 45%, color-mix(in srgb, var(--c-surface) 85%, var(--c-accent) 15%), var(--c-page) 75%, #000); }
  .fmt-arcade .ar-crt { position: absolute; inset: 0; z-index: 6; pointer-events: none;
    background: repeating-linear-gradient(180deg, rgba(0,0,0,0.28) 0 1px, transparent 1px 3px), radial-gradient(130% 100% at 50% 50%, transparent 62%, rgba(0,0,0,0.65));
    box-shadow: inset 0 0 60px rgba(0,0,0,0.6); }
  .ar-stars { position: absolute; inset: 0; pointer-events: none; }
  .ar-stars i { position: absolute; width: 3px; height: 3px; background: var(--c-detail); animation: ar-tw 1.6s steps(2) var(--d) infinite; }
  @keyframes ar-tw { 50% { opacity: 0.15; } }
  .ar-hud { position: absolute; z-index: 2; left: 18px; right: 18px; top: 22px; display: flex; justify-content: space-between; font-size: 11px; line-height: 1.7; text-align: left; }
  .ar-hud p { margin: 0; } .ar-hud p:last-child { text-align: right; }
  .ar-hud b { display: block; font-weight: 400; color: var(--c-accent2); }
  .ar-1up { animation: ar-blink 0.9s steps(1) infinite; }
  @keyframes ar-blink { 50% { opacity: 0; } }
  .ar-main { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; width: 100%; margin-top: -40px; }
  .ar-title { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 8px; font-weight: 400; }
  .ar-title span { display: block; font-size: min(42px, calc(330px / var(--n))); line-height: 1.1; letter-spacing: 0.02em;
    background: linear-gradient(180deg, #fff 0 22%, var(--gold-2) 22% 44%, var(--c-accent) 44% 70%, color-mix(in srgb, var(--c-accent) 60%, var(--c-accent2)) 70%);
    -webkit-background-clip: text; background-clip: text; color: transparent;
    filter: drop-shadow(3px 0 0 #000) drop-shadow(-3px 0 0 #000) drop-shadow(0 3px 0 #000) drop-shadow(0 -3px 0 #000) drop-shadow(5px 5px 0 var(--c-accent2)); }
  .ar-heart { width: 28px; animation: ar-beat 0.8s steps(2) infinite; }
  @keyframes ar-beat { 50% { transform: scale(1.25); } }
  .ar-sub { margin: 20px 0 0; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--c-detail); text-shadow: 2px 2px 0 #000; }
  .ar-stage { display: flex; align-items: flex-end; justify-content: center; gap: 22px; margin-top: 26px; }
  .ar-g, .ar-b { width: 60px; height: 100px; animation: ar-bob 0.9s steps(1) infinite; } .ar-b { animation-delay: -0.45s; }
  @keyframes ar-bob { 50% { transform: translateY(-5px); } }
  .ar-love { width: 28px; margin-bottom: 60px; animation: ar-float 1.2s steps(3) infinite alternate; }
  @keyframes ar-float { to { transform: translateY(-14px); } }
  .po { fill: #160c18; } .ps { fill: #d99a6c; } .pe { fill: #160c18; } .pm { fill: color-mix(in srgb, var(--c-accent2) 70%, #000); } .ph { fill: #2a1712; }
  .pt { fill: var(--c-accent); } .pT { fill: color-mix(in srgb, var(--c-accent) 65%, #000); } .pg { fill: var(--gold-2); } .pw { fill: #f4ead2; } .pW { fill: #cdbb93; }
  .pp { fill: #e8dcc0; } .pk { fill: var(--c-accent2); } .pd { fill: var(--c-accent); } .pr { fill: var(--c-accent2); }
  .ar-heart .ph, .ar-love .ph { fill: var(--c-accent2); }
  .ar-ground { width: 300px; height: 18px; margin-top: 2px; background: repeating-linear-gradient(90deg, color-mix(in srgb, var(--c-accent) 70%, #000) 0 12px, color-mix(in srgb, var(--c-accent) 45%, #000) 12px 24px);
    box-shadow: 0 -3px 0 var(--c-detail), 0 6px 0 color-mix(in srgb, var(--c-accent) 25%, #000); }
  .ar-copy { position: absolute; left: 0; right: 0; bottom: 22px; margin: 0; text-align: center; font-size: 8.5px; line-height: 2; opacity: 0.75; }
  .ar-copy span { display: block; color: var(--c-accent2); }
  .fmt-arcade.cover .cover-inner > .tap { border-radius: 0; padding: 14px 20px; font: 400 15px "Press Start 2P", monospace; color: #fff; background: none; letter-spacing: 0.04em;
    box-shadow: none; white-space: nowrap; text-shadow: 3px 3px 0 var(--c-accent2), 0 0 12px var(--c-accent); animation: ar-blink2 1.2s steps(1) infinite; }
  @keyframes ar-blink2 { 78% { opacity: 0; } }
  .fmt-arcade.cover.open .cover-inner > .tap { animation: none; opacity: 0; }
  .ar-flash, .ar-wipe, .ar-ready { position: absolute; inset: 0; pointer-events: none; }
  .ar-flash { z-index: 5; background: #fff; opacity: 0; }
  .open .ar-flash { animation: ar-flash 0.45s steps(1); }
  @keyframes ar-flash { 0% { opacity: 0.9; } 25% { opacity: 0; } 50% { opacity: 0.7; } 75%, 100% { opacity: 0; } }
  .ar-wipe { z-index: 4; display: grid; grid-template-columns: repeat(8, 1fr); grid-template-rows: repeat(12, 1fr); }
  .ar-wipe i { background: #000; transform: scale(0); }
  .open .ar-wipe i { animation: ar-tile 0.24s steps(3) calc(0.45s + var(--k) * 0.035s) forwards; }
  @keyframes ar-tile { to { transform: scale(1.12); } }
  .open .ar-wipe { background: #000; transition: background 0s 1.4s; }
  .ar-ready { z-index: 5; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; opacity: 0; color: #fff; }
  .ar-ready p { margin: 0; font-size: 13px; color: var(--c-detail); } .ar-ready b { font-weight: 400; font-size: 26px; color: var(--c-accent); text-shadow: 3px 3px 0 var(--c-accent2); }
  .ar-ready small { font-size: 11px; opacity: 0.8; }
  .ar-ready .ar-go { margin-top: 24px; color: #fff; font-size: 16px; }
  .open .ar-ready { opacity: 1; transition: opacity 0s 1.2s; }
  .open .ar-go { animation: ar-blink 0.3s steps(1) 1.4s infinite; }
  .ar-sel { position: relative; z-index: 1; width: 100%; max-width: 380px; margin-top: 14px; }
  .ar-h { margin: 0 0 14px; font-size: 18px; color: var(--c-accent); text-shadow: 3px 3px 0 var(--c-accent2); text-transform: uppercase; }
  .ar-cast { display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 0 8px; }
  .ar-cast svg { width: 42px; height: 70px; }
  .ar-cast p { margin: 0; display: flex; flex-direction: column; gap: 8px; font-size: 10px; line-height: 1.3; }
  .ar-you { color: var(--c-accent2); }
  .ar-list { list-style: none; margin: 14px 0 0; padding: 10px 12px; text-align: left; background: color-mix(in srgb, var(--c-page) 80%, #000);
    box-shadow: 0 0 0 3px var(--c-ink), 0 0 0 6px color-mix(in srgb, var(--c-page) 80%, #000), 0 0 0 9px var(--c-accent); margin-left: 9px; margin-right: 9px; }
  .ar-list li { display: grid; grid-template-columns: 14px 32px 1fr auto; align-items: center; gap: 6px; padding: 8px 0; font-size: 10.5px; line-height: 1.4; }
  .ar-list li + li { border-top: 2px dashed color-mix(in srgb, var(--c-ink) 18%, transparent); }
  .ar-list i { font-style: normal; color: var(--c-accent); visibility: hidden; font-size: 9px; }
  .ar-list span { color: color-mix(in srgb, var(--c-ink) 60%, transparent); font-size: 9px; }
  .ar-list b { font-weight: 400; } .ar-list small { font-size: 9px; opacity: 0.8; }
  .ar-list em { grid-column: 3; grid-row: 2; width: max-content; font-style: normal; font-size: 8px; padding: 3px 5px; color: #000; background: var(--c-accent2); }
  .ar-list .boss { color: var(--c-accent); } .ar-list .boss i { visibility: visible; animation: ar-blink 0.8s steps(1) infinite; }
  .ar-world { margin: 22px 0 0; font-size: 10px; line-height: 2; }
  .ar-coin { margin: 16px 0 0; font-size: 10px; color: var(--c-accent2); animation: ar-blink 1.2s steps(1) infinite; text-transform: uppercase; }
  .fmt-arcade.hero2 .ar-hud { top: 70px; }
  .fmt-arcade.hero2 { padding-top: 120px; }
  `,
};
