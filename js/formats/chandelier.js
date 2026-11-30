// Palace hall with a three tier crystal chandelier. Candles light tier by tier, then light falls on the names.
const f = (n) => +n.toFixed(1);
const TIERS = [{ y: 92, rx: 56, n: 6 }, { y: 146, rx: 92, n: 8 }, { y: 202, rx: 128, n: 10 }];
const where = (d) => (!d.venue ? d.city : !d.city || d.venue.toLowerCase().includes(d.city.toLowerCase()) ? d.venue : `${d.venue}, ${d.city}`);

const chandelier = () => {
  let back = "", front = "", glows = "", sparks = "";
  TIERS.forEach((t, k) => {
    const ry = t.rx * 0.24, pts = [];
    for (let j = 0; j < t.n; j++) {
      const a = (j / t.n) * Math.PI * 2 + 0.3, x = 150 + t.rx * Math.cos(a), y = t.y + ry * Math.sin(a), near = Math.sin(a) > -0.05;
      pts.push({ x, y, a, near, s: 0.78 + 0.32 * (Math.sin(a) + 1) / 2 });
    }
    const dl = (j) => f(0.25 + k * 0.48 + j * 0.035);
    pts.forEach((p, j) => {
      const { x, y, s } = p, q = pts[(j + 1) % t.n];
      const arm = `<path class="ch-arm" d="M150 ${t.y - 16} C ${f(150 + (x - 150) * 0.15)} ${t.y + 20}, ${f(x - (x - 150) * 0.12)} ${f(y + 24)}, ${f(x)} ${f(y + 2)}"/>`;
      const swag = `<path class="ch-beads" d="M${f(x)} ${f(y + 4)} Q ${f((x + q.x) / 2)} ${f((y + q.y) / 2 + 16)} ${f(q.x)} ${f(q.y + 4)}"/>`;
      const drop = `<path class="ch-wire" d="M${f(x)} ${f(y + 2)} V${f(y + 11 * s)}"/><path class="ch-cr" d="M${f(x - 2.6 * s)} ${f(y + 12 * s)} L${f(x)} ${f(y + 9 * s)} L${f(x + 2.6 * s)} ${f(y + 12 * s)} L${f(x)} ${f(y + 21 * s)}Z"/>`;
      const candle = `<ellipse class="ch-cup" cx="${f(x)}" cy="${f(y)}" rx="${f(5.5 * s)}" ry="${f(2 * s)}"/><rect class="ch-wax" x="${f(x - 2 * s)}" y="${f(y - 13 * s)}" width="${f(4 * s)}" height="${f(13 * s)}" rx="1"/>
        <path class="ch-flame" style="--dl:${dl(j)}s;--fl:${f(0.9 + (j % 3) * 0.23)}s" d="M${f(x)} ${f(y - 13 * s)} c ${f(-3.4 * s)} ${f(-3 * s)} ${f(-3.8 * s)} ${f(-8.5 * s)} 0 ${f(-14 * s)} c ${f(3.8 * s)} ${f(5.5 * s)} ${f(3.4 * s)} ${f(11 * s)} 0 ${f(14 * s)}z"/>`;
      const piece = arm + swag + drop + candle;
      if (p.near) front += piece; else back += `<g opacity=".8">${piece}</g>`;
      glows += `<circle class="ch-glow" style="--dl:${dl(j)}s" cx="${f(x)}" cy="${f(y - 18 * s)}" r="${f(26 * s)}"/>`;
      if (j % 2 === 0) sparks += `<path class="ch-spark" style="--dl:${f(1.5 + ((j * 7 + k * 5) % 11) * 0.17)}s" d="M${f(x)} ${f(y + 15 * s - 6)} l1.2 4.8 4.8 1.2 -4.8 1.2 -1.2 4.8 -1.2 -4.8 -4.8 -1.2 4.8 -1.2z"/>`;
    });
    front += `<path class="ch-ring" d="M${150 - t.rx} ${t.y} A ${t.rx} ${f(ry)} 0 0 0 ${150 + t.rx} ${t.y}"/>`;
    back = `<path class="ch-ring" d="M${150 - t.rx} ${t.y} A ${t.rx} ${f(ry)} 0 0 1 ${150 + t.rx} ${t.y}" opacity=".7"/>` + back;
  });
  const column = `<path class="ch-chain" d="M150 0 V34"/><path class="ch-gold" d="M138 34 Q150 24 162 34 L158 40 H142Z"/>
    <path class="ch-col" d="M150 40 V236"/>${[64, 118, 176].map((y) => `<ellipse class="ch-ball" cx="150" cy="${y}" rx="9" ry="12"/>`).join("")}
    <path class="ch-gold" d="M140 226 Q150 214 160 226 L154 238 H146Z"/><path class="ch-cr ch-big" d="M150 236 L160 258 L150 292 L140 258Z"/><path d="M150 236 L150 292 M140 258 H160" stroke="#fff" stroke-width=".6" opacity=".6"/>`;
  return `<svg class="ch-svg" viewBox="0 0 300 300" aria-hidden="true"><defs>
    <radialGradient id="chGl"><stop offset="0" style="stop-color:#fff6d6;stop-opacity:.95"/><stop offset=".25" style="stop-color:var(--gold-2);stop-opacity:.45"/><stop offset="1" style="stop-color:var(--gold-2);stop-opacity:0"/></radialGradient>
    <linearGradient id="chCr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#cfe2f5"/><stop offset=".7" stop-color="#ffffff"/><stop offset="1" stop-color="#8fa9c4"/></linearGradient>
    <linearGradient id="chFl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#fff1b8"/><stop offset="1" style="stop-color:var(--c-accent)"/></linearGradient></defs>
    ${back}${column}${front}<g class="ch-glows">${glows}</g>${sparks}</svg>`;
};

const hall = (d, lit) => `
  <div class="ch-hall ${lit ? "ch-lit" : ""}">
    <div class="ch-arches"><i></i><i></i><i></i></div>
    <div class="ch-room"></div>
    <div class="ch-floor"></div>
    <div class="ch-medal">${d.art.center()}</div>
    <div class="ch-cone"></div>
    ${chandelier()}
    <div class="ch-text">
      <p class="ch-pre">The ${d.e(d.surnames[0])} and ${d.e(d.surnames[1])} families invite ${d.e(d.you)} to the wedding of</p>
      <h1 class="ch-names">${d.e(d.groom)} <i>&amp;</i> ${d.e(d.bride)}</h1>
      <p class="ch-when">${d.weekday}, ${d.day} ${d.month} ${d.year}<br><em>${d.e(where(d))}</em></p>
    </div>
    ${lit ? "" : `<p class="ch-dark">It's a little dark in here, ${d.e(d.you)}.<small>Someone find the matches.</small></p>`}
  </div>`;

export default {
  id: "chandelier",
  fonts: ["Italiana", "Parisienne"],
  openLabel: "Light it up",
  openMs: 2600,
  cover: (d) => hall(d, false),
  hero: (d) => hall(d, true),
  css: `
  .fmt-chandelier.cover, .fmt-chandelier.hero2 { background: color-mix(in srgb, var(--c-page) 85%, #000); color: var(--c-ink); }
  .fmt-chandelier.hero2 { padding: 0; min-height: 700px; }
  .ch-hall { position: absolute; inset: 0; z-index: 0; overflow: hidden; }
  .ch-arches { position: absolute; left: -6%; right: -6%; top: 13%; bottom: 20%; display: flex; gap: 14px; opacity: 0.18; transition: opacity 1.2s 1.2s; }
  .ch-arches i { flex: 1; border-radius: 50% 50% 0 0 / 34% 34% 0 0; border: 1.5px solid var(--c-detail); border-bottom: 0; background: var(--art-tile), linear-gradient(color-mix(in srgb, var(--c-surface) 60%, transparent), transparent);
    box-shadow: inset 0 0 0 7px transparent, inset 0 0 0 8px color-mix(in srgb, var(--c-detail) 50%, transparent); }
  .ch-arches i:nth-child(2) { flex: 1.3; }
  .ch-room { position: absolute; inset: 0; opacity: 0; transition: opacity 1.4s 1.1s; background: radial-gradient(ellipse 75% 50% at 50% 22%, color-mix(in srgb, var(--gold-2) 30%, transparent), transparent 70%), radial-gradient(ellipse 60% 30% at 50% 66%, color-mix(in srgb, var(--c-accent) 18%, transparent), transparent 70%); }
  .ch-floor { position: absolute; left: 0; right: 0; bottom: 0; height: 21%; background: linear-gradient(color-mix(in srgb, var(--c-surface) 60%, #000), #050304), repeating-linear-gradient(100deg, transparent 0 60px, rgba(255,255,255,.04) 60px 61px); border-top: 1px solid color-mix(in srgb, var(--c-detail) 30%, transparent); }
  .ch-floor::after { content: ""; position: absolute; left: 25%; right: 25%; top: 8%; height: 50%; border-radius: 50%; background: radial-gradient(closest-side, color-mix(in srgb, var(--gold-2) 40%, transparent), transparent); opacity: 0; transition: opacity 1s 1.4s; }
  .ch-medal { position: absolute; left: 50%; top: -120px; width: 260px; transform: translateX(-50%); opacity: 0.12; transition: opacity 1s 1.2s; }
  .ch-svg { position: absolute; left: 50%; top: 0; width: 320px; transform: translateX(-50%); overflow: visible; filter: brightness(0.42) saturate(0.6); transition: filter 1.4s 0.3s; }
  .open .ch-svg, .ch-lit .ch-svg { filter: none; }
  .ch-arm, .ch-ring { fill: none; stroke: var(--gold-1); stroke-width: 2.2; stroke-linecap: round; }
  .ch-ring { stroke: var(--gold-2); stroke-width: 1.6; }
  .ch-chain { stroke: var(--gold-1); stroke-width: 3; stroke-dasharray: 4 2; }
  .ch-col { stroke: var(--gold-1); stroke-width: 4; }
  .ch-gold, .ch-cup { fill: var(--gold-2); stroke: var(--gold-1); stroke-width: .8; }
  .ch-ball { fill: url(#chCr); opacity: .85; stroke: var(--gold-1); stroke-width: .6; }
  .ch-wire { stroke: color-mix(in srgb, var(--gold-2) 70%, transparent); stroke-width: .6; }
  .ch-cr { fill: url(#chCr); }
  .ch-beads { fill: none; stroke: #e4effa; stroke-width: 2.3; stroke-linecap: round; stroke-dasharray: 0.01 4.4; opacity: .75; }
  .ch-wax { fill: #f1e7d0; }
  .ch-flame { fill: url(#chFl); transform-box: fill-box; transform-origin: 50% 100%; transform: scale(0.15); opacity: 0; transition: transform 0.35s cubic-bezier(.3,1.6,.5,1) var(--dl), opacity 0.2s var(--dl); }
  .ch-glow { fill: url(#chGl); opacity: 0; mix-blend-mode: screen; transition: opacity 0.6s var(--dl); }
  .ch-spark { fill: #fff; transform-box: fill-box; transform-origin: center; opacity: 0; }
  .open .ch-flame, .ch-lit .ch-flame { transform: none; opacity: 1; animation: ch-flick var(--fl) ease-in-out calc(var(--dl) + 0.4s) infinite alternate; }
  @keyframes ch-flick { 0% { transform: scale(1, 1) skewX(0); } 50% { transform: scale(0.92, 1.08) skewX(-4deg); } 100% { transform: scale(1.04, 0.95) skewX(3deg); } }
  .open .ch-glow, .ch-lit .ch-glow { opacity: 1; }
  .open .ch-spark, .ch-lit .ch-spark { animation: ch-tw 2.2s ease-in-out var(--dl) infinite; }
  @keyframes ch-tw { 0%, 100% { opacity: 0; transform: scale(0.2) rotate(0); } 30% { opacity: 1; transform: scale(1.3) rotate(45deg); } 60% { opacity: 0; } }
  .open .ch-room, .ch-lit .ch-room, .open .ch-floor::after, .ch-lit .ch-floor::after { opacity: 1; }
  .open .ch-arches, .ch-lit .ch-arches { opacity: 0.55; }
  .open .ch-medal, .ch-lit .ch-medal { opacity: 0.3; }
  .ch-cone { position: absolute; left: 50%; top: 250px; width: 360px; height: 300px; transform: translateX(-50%); opacity: 0; transition: opacity 0.9s 1.55s; mix-blend-mode: screen; pointer-events: none;
    background: linear-gradient(color-mix(in srgb, var(--gold-2) 30%, transparent), transparent 85%); clip-path: polygon(38% 0, 62% 0, 100% 100%, 0 100%); filter: blur(8px); }
  .open .ch-cone, .ch-lit .ch-cone { opacity: 0.7; }
  .ch-text { position: absolute; left: 0; right: 0; top: 330px; padding: 0 22px; text-align: center; opacity: 0; filter: blur(3px); transition: opacity 0.9s 1.6s, filter 0.9s 1.6s; }
  .open .ch-text, .ch-lit .ch-text { opacity: 1; filter: none; }
  .ch-pre { margin: 0 auto 6px; max-width: 290px; font: 400 13px/1.45 "Italiana", serif; letter-spacing: 0.12em; text-transform: uppercase; }
  .ch-names { margin: 0; font: 400 50px/1.05 "Parisienne", cursive; background: var(--foil); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 0 14px color-mix(in srgb, var(--gold-2) 45%, transparent)); }
  .ch-names i { font-style: normal; font-size: 34px; }
  .ch-when { margin: 6px 0 0; font: 400 16px/1.5 "Italiana", serif; letter-spacing: 0.08em; }
  .ch-when em { font-style: normal; color: var(--c-accent); letter-spacing: 0.04em; }
  .ch-dark { position: absolute; left: 0; right: 0; top: 352px; margin: 0; text-align: center; font: 400 22px "Italiana", serif; letter-spacing: 0.04em; transition: opacity 0.4s; }
  .ch-dark small { display: block; margin-top: 6px; font: 400 26px "Parisienne", cursive; color: var(--c-accent); letter-spacing: 0; }
  .open .ch-dark { opacity: 0; }
  .ch-lit .ch-flame, .ch-lit .ch-glow, .ch-lit .ch-text, .ch-lit .ch-room, .ch-lit .ch-arches, .ch-lit .ch-cone, .ch-lit .ch-svg { transition: none; }
  .fmt-chandelier.hero2 .ch-text { top: 340px; }
  `,
};
