// Sheesh mahal: a wall of tiny mirrors set in gilded plaster. A beam sweeps across, every mirror catches it, names appear in the niche.
const where = (d) => (!d.venue ? d.city : !d.city || d.venue.toLowerCase().includes(d.city.toLowerCase()) ? d.venue : `${d.venue}, ${d.city}`);
const svgUrl = (w, h, body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`)}")`;
const oct = (cx, cy, r) => Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + Math.PI / 8; return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`; }).join(" ");
const shapes = (fill) => `<polygon points="${oct(20, 20, 7)}" fill="${fill}"/>
  ${Array.from({ length: 8 }, (_, i) => { const a = i * 45, r = (a * Math.PI) / 180; return `<ellipse cx="${(20 + 13 * Math.cos(r)).toFixed(2)}" cy="${(20 + 13 * Math.sin(r)).toFixed(2)}" rx="3.4" ry="1.9" transform="rotate(${a} ${(20 + 13 * Math.cos(r)).toFixed(2)} ${(20 + 13 * Math.sin(r)).toFixed(2)})" fill="${fill}"/>`; }).join("")}
  ${[[0, 0], [40, 0], [0, 40], [40, 40]].map(([x, y]) => `<polygon points="${x},${y - 5} ${x + 5},${y} ${x},${y + 5} ${x - 5},${y}" fill="${fill}"/>`).join("")}
  ${[[20, 0], [0, 20], [40, 20], [20, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.3" fill="${fill}"/>`).join("")}`;
const SILVER = svgUrl(40, 40, `<defs><linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8d969f"/><stop offset=".42" stop-color="#eef3f7"/><stop offset=".55" stop-color="#5f6870"/><stop offset="1" stop-color="#c2cbd3"/></linearGradient></defs>${shapes("url(#s)")}`);
const MASK = svgUrl(40, 40, shapes("#fff"));
const relief = (c) => svgUrl(40, 40, `<g fill="none" stroke="${c}" stroke-width=".9" opacity=".55"><circle cx="20" cy="20" r="9.5"/><circle cx="20" cy="20" r="16.5"/><path d="M0 0 L20 20 L40 0 M0 40 L20 20 L40 40" opacity=".35"/></g>`);

const arch = () => {
  const L = [], q = (t) => [(1 - t) ** 2 * 22 + 2 * (1 - t) * t * 22 + t * t * 150, (1 - t) ** 2 * 178 + 2 * (1 - t) * t * 58 + t * t * 26];
  for (let i = 0; i <= 5; i++) L.push(q(i / 5));
  let d = `M22 418 V${L[0][1]}`;
  for (let i = 1; i < L.length; i++) { const c = Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); d += ` A${(c * 0.58).toFixed(1)} ${(c * 0.58).toFixed(1)} 0 0 1 ${L[i][0].toFixed(1)} ${L[i][1].toFixed(1)}`; }
  for (let i = L.length - 2; i >= 0; i--) { const c = Math.hypot(L[i][0] - L[i + 1][0], L[i][1] - L[i + 1][1]); d += ` A${(c * 0.58).toFixed(1)} ${(c * 0.58).toFixed(1)} 0 0 1 ${(300 - L[i][0]).toFixed(1)} ${L[i][1].toFixed(1)}`; }
  return d + " V418Z";
};

const SPARKS = Array.from({ length: 44 }, (_, i) => {
  const h = (k) => Math.abs(Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1;
  const col = Math.floor(h(1) * 12), row = Math.floor(h(2) * 18), x = col * 40 + 20, y = row * 40 + 20;
  return `<i style="left:${x}px;top:${y}px;--dl:${(0.35 + (x / 460) * 1.05 + h(3) * 0.15).toFixed(2)}s;--tw:${(1.6 + h(4) * 2.2).toFixed(2)}s;--s:${(0.6 + h(5) * 0.7).toFixed(2)}"></i>`;
}).join("");

const hall = (d, lit) => {
  const A = arch();
  return `
  <div class="mr-hall ${lit ? "mr-lit" : ""}">
    <div class="mr-wall"><div class="mr-tiles"></div><div class="mr-beam"></div><div class="mr-sparks">${SPARKS}</div></div>
    <div class="mr-niche">
      <svg viewBox="0 0 300 420" preserveAspectRatio="none" aria-hidden="true"><defs>
        <linearGradient id="mrG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--gold-1)"/><stop offset=".45" style="stop-color:var(--gold-2)"/><stop offset=".6" style="stop-color:var(--gold-1)"/><stop offset="1" style="stop-color:var(--gold-2)"/></linearGradient>
        <radialGradient id="mrIn" cx=".5" cy=".35" r=".7"><stop offset="0" style="stop-color:color-mix(in srgb, var(--c-surface) 75%, #000)"/><stop offset="1" style="stop-color:color-mix(in srgb, var(--c-page) 70%, #000)"/></radialGradient></defs>
        <path d="${A}" fill="url(#mrIn)" stroke="url(#mrG)" stroke-width="12"/>
        <path d="${A}" fill="none" stroke="color-mix(in srgb, var(--gold-1) 60%, #000)" stroke-width="2" transform="translate(15 21) scale(.9)"/>
        <path d="${A}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="3"/>
      </svg>
      <div class="mr-art">${d.art.center()}</div>
      <div class="mr-copy">
        <p class="mr-pre">In the mirror palace of the ${d.e(d.surnames[0])} and ${d.e(d.surnames[1])} families</p>
        <h1 class="mr-names"><span>${d.e(d.groom)}</span><i>and</i><span>${d.e(d.bride)}</span></h1>
        <p class="mr-when">${d.weekday}, ${d.day} ${d.month} ${d.year}</p>
        <p class="mr-where">${d.e(where(d))}</p>
      </div>
      ${lit ? "" : `<div class="mr-ask"><p class="mr-pre">Sheesh mahal</p><p class="mr-ask-h">A thousand mirrors.<br>One piece of news.</p><p class="mr-ask-s">Let some light in, ${d.e(d.you)}.</p></div>`}
    </div>
  </div>`;
};

export default {
  id: "mirror",
  fonts: ["Yeseva One", "Abhaya Libre:wght@500;700"],
  openLabel: "Let the light in",
  openMs: 2500,
  cover: (d) => hall(d, false),
  hero: (d) => hall(d, true),
  css: `
  .fmt-mirror.cover, .fmt-mirror.hero2 { background: color-mix(in srgb, var(--c-page) 70%, #000); color: var(--c-ink); }
  .fmt-mirror.hero2 { padding: 0; min-height: 92svh; }
  .mr-hall { position: absolute; inset: 0; z-index: 0; overflow: hidden; display: grid; place-items: center; }
  .mr-wall { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 40%, color-mix(in srgb, var(--c-detail) 22%, var(--c-surface)), color-mix(in srgb, var(--c-page) 80%, #000) 80%); }
  .mr-wall::before { content: ""; position: absolute; inset: 0; background: var(--c-detail); -webkit-mask: ${relief("#fff")} 0 0 / 40px 40px; mask: ${relief("#fff")} 0 0 / 40px 40px; }
  .mr-tiles, .mr-beam { position: absolute; inset: 0; -webkit-mask: ${MASK} 0 0 / 40px 40px; mask: ${MASK} 0 0 / 40px 40px; }
  .mr-tiles { background: radial-gradient(circle at 20% 25%, var(--c-accent), transparent 45%), radial-gradient(circle at 85% 70%, var(--c-accent2), transparent 45%), radial-gradient(circle at 60% 10%, var(--gold-2), transparent 40%), linear-gradient(160deg, var(--c-surface), var(--c-page)), ${SILVER} 0 0 / 40px 40px;
    background-blend-mode: overlay, overlay, overlay, overlay, normal; filter: brightness(0.5) saturate(0.8); transition: filter 1.2s ease 0.5s; }
  .mr-beam { background: linear-gradient(105deg, transparent 38%, color-mix(in srgb, var(--gold-2) 50%, transparent) 46%, #fff 50%, color-mix(in srgb, var(--gold-2) 50%, transparent) 54%, transparent 62%) 0 0 / 300% 100% no-repeat; background-position: 120% 0; opacity: 0; }
  .open .mr-beam { animation: mr-sweep 1.5s cubic-bezier(.45,.05,.4,1) 0.2s; }
  .mr-lit .mr-beam { animation: mr-sweep 2.4s cubic-bezier(.45,.05,.4,1) 1s infinite; animation-delay: 2s; }
  @keyframes mr-sweep { 0% { opacity: 1; background-position: 120% 0; } 100% { opacity: 1; background-position: -20% 0; } }
  .open .mr-tiles, .mr-lit .mr-tiles { filter: brightness(1.15) saturate(1.1); }
  .mr-sparks i { position: absolute; width: 16px; height: 16px; margin: -8px; opacity: 0; transform: scale(0);
    background: radial-gradient(circle, #fff 0 1.5px, transparent 2.5px), linear-gradient(#fff, #fff) center / 1.5px 100% no-repeat, linear-gradient(#fff, #fff) center / 100% 1.5px no-repeat; filter: drop-shadow(0 0 3px #fff); }
  .open .mr-sparks i, .mr-lit .mr-sparks i { animation: mr-tw var(--tw) ease-in-out var(--dl) infinite; }
  @keyframes mr-tw { 0%, 100% { opacity: 0; transform: scale(0) rotate(0); } 20% { opacity: 1; transform: scale(var(--s)) rotate(45deg); } 45% { opacity: 0; transform: scale(0) rotate(90deg); } }
  .mr-niche { position: relative; width: 300px; height: 420px; margin-top: -64px; filter: drop-shadow(0 18px 24px rgba(0,0,0,.6)); }
  .mr-niche > svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
  .mr-art { position: absolute; left: 50%; top: 66px; width: 150px; transform: translateX(-50%); opacity: 0.16; transition: opacity 1s 1.2s; }
  .open .mr-art, .mr-lit .mr-art { opacity: 0.32; }
  .mr-copy, .mr-ask { position: absolute; left: 34px; right: 34px; top: 130px; text-align: center; }
  .mr-copy { opacity: 0; transform: scale(0.96); transition: opacity 0.9s 1.25s, transform 1.2s cubic-bezier(.2,.7,.2,1) 1.25s; }
  .open .mr-copy, .mr-lit .mr-copy { opacity: 1; transform: none; }
  .mr-ask { top: 160px; transition: opacity 0.35s; } .open .mr-ask { opacity: 0; }
  .mr-pre { margin: 0 0 10px; font: 700 11px/1.5 "Abhaya Libre", serif; letter-spacing: 0.2em; text-transform: uppercase; color: var(--c-accent); }
  .mr-ask-h { margin: 0; font: 400 24px/1.25 "Yeseva One", serif; }
  .mr-ask-s { margin: 14px 0 0; font: 500 17px "Abhaya Libre", serif; opacity: 0.8; }
  .mr-names { margin: 0; font: 400 42px/1 "Yeseva One", serif; }
  .mr-names span { display: block; background: var(--foil); background-size: 250% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 2px 0 rgba(0,0,0,.5)); animation: mr-shine 4s ease-in-out 1.6s infinite; }
  @keyframes mr-shine { 0%, 100% { background-position: 0 0; } 50% { background-position: 100% 0; } }
  .mr-names i { display: block; margin: 6px 0; font: 500 18px "Abhaya Libre", serif; font-style: italic; color: var(--c-accent); }
  .mr-when { margin: 16px 0 2px; font: 700 15px "Abhaya Libre", serif; letter-spacing: 0.06em; text-transform: uppercase; }
  .mr-where { margin: 0; font: 500 16px "Abhaya Libre", serif; opacity: 0.85; }
  .mr-lit .mr-copy, .mr-lit .mr-tiles, .mr-lit .mr-art { transition: none; }
  .fmt-mirror.hero2 .mr-niche { margin-top: 30px; }
  `,
};
