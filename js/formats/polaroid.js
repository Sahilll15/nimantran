const pic = (d) => d.photo
  ? `<img src="${d.e(d.photo)}" alt="">`
  : `<div class="pl-art">${d.art.center()}<p>${d.e(d.groom)}<i>and</i>${d.e(d.bride)}</p></div>`;
const shot = (d, cls) => `
  <figure class="pl ${cls}">
    <div class="pl-img">${pic(d)}<span class="pl-milk"></span><span class="pl-gloss"></span></div>
    <figcaption><span class="pl-cap">${d.photo ? `${d.e(d.groom)} + ${d.e(d.bride)}` : "Finally official"}<small>${d.day}.${d.mm}.${d.year}</small></span><em class="pl-for">for ${d.e(d.guest || "you")}</em></figcaption>
  </figure>`;
const back = (d) => `<div class="pl pl-under"><div class="pl-img pl-img2">${d.art.center()}</div><figcaption><span class="pl-cap2">${d.e(d.city)}, see you there</span></figcaption></div>`;

export default {
  id: "polaroid",
  fonts: ["Caveat:wght@500;700", "DM Mono:wght@400;500"],
  openLabel: "Shake it",
  openMs: 2900,
  cover: (d) => `
    <div class="pl-table">
      <p class="pl-kick"><span>1 exposure left</span><b>Shake it, ${d.e(d.guest || "you")}.<br>Someone's developing.</b></p>
      <svg class="pl-arrow" viewBox="0 0 80 70" aria-hidden="true"><path d="M8 6 C 30 4 58 14 62 52 M50 42 L62 56 L70 40"/></svg>
      ${back(d)}
      ${shot(d, "pl-main")}
      <span class="pl-pen"><i></i></span>
      <span class="pl-petal" style="--x:30px;--y:470px;--r:20deg"></span><span class="pl-petal" style="--x:48px;--y:488px;--r:80deg"></span><span class="pl-petal" style="--x:322px;--y:96px;--r:140deg"></span>
    </div>`,
  hero: (d) => `
    <div class="pl-hero">
      <span class="pl-clip"></span>
      ${shot(d, "pl-done")}
    </div>
    <p class="pl-note">${d.weekday}, ${d.day} ${d.month} ${d.year}, ${d.e(d.time)}<br>${d.e(d.venue)}</p>
    <p class="pl-sub">Save the date. And a spot in the group photo.</p>`,
  css: `
  .fmt-polaroid.cover, .fmt-polaroid.hero2 { color: var(--c-ink);
    background: repeating-linear-gradient(0deg, rgba(0,0,0,0.035) 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, rgba(255,255,255,0.22) 0 1px, transparent 1px 4px), radial-gradient(ellipse at 40% 30%, color-mix(in srgb, var(--c-surface) 45%, #fff), color-mix(in srgb, var(--c-surface) 80%, var(--c-ink)) 130%); }
  .pl-table { position: relative; width: 390px; height: 100%; }
  .pl { position: absolute; margin: 0; background: #fbfaf6; padding: 14px 14px 0; border-radius: 2px;
    box-shadow: 0 1px 1px rgba(0,0,0,0.12), 0 6px 10px rgba(0,0,0,0.12), 0 22px 36px color-mix(in srgb, var(--c-ink) 26%, transparent); background-image: radial-gradient(circle at 20% 10%, #fff, transparent 60%), linear-gradient(#fbfaf6, #f1efe8); }
  .pl-img { position: relative; aspect-ratio: 1; overflow: hidden; background: #1d1a17; box-shadow: inset 0 0 0 1px rgba(0,0,0,0.25); }
  .pl-img img { width: 100%; height: 100%; object-fit: cover; object-position: 70% 40%; display: block; filter: saturate(1.08) contrast(1.04) sepia(0.12); }
  .pl-art { position: absolute; inset: 0; display: grid; place-items: center; background: radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--c-accent) 75%, #fff), var(--c-accent) 55%, color-mix(in srgb, var(--c-accent2) 70%, #000)); }
  .pl-art svg { position: absolute; width: 118%; opacity: 0.55; mix-blend-mode: screen; }
  .pl-art p { position: relative; margin: 0; font: 700 44px/0.9 "Caveat", cursive; color: #fff; text-align: center; text-shadow: 0 2px 10px rgba(0,0,0,0.35); }
  .pl-art i { display: block; font: 400 14px "DM Mono", monospace; letter-spacing: 0.2em; text-transform: uppercase; margin: 6px 0; font-style: normal; }
  .pl-gloss { position: absolute; inset: 0; background: linear-gradient(125deg, rgba(255,255,255,0.28), transparent 32%, transparent 70%, rgba(255,255,255,0.08)); pointer-events: none; }
  .pl figcaption { position: relative; height: 74px; display: flex; align-items: center; justify-content: center; }
  .pl-cap { font: 700 34px/0.9 "Caveat", cursive; color: #2a2622; text-align: center; transform: rotate(-2deg); }
  .pl-cap small { display: block; font: 500 20px "Caveat", cursive; color: color-mix(in srgb, var(--c-accent2) 75%, #2a2622); margin-top: 2px; }
  .pl-for { position: absolute; right: 2px; bottom: 6px; font: 500 15px "Caveat", cursive; color: #6c655c; }
  .pl-main { left: 58px; top: 172px; width: 272px; transform: rotate(-3deg); }
  .pl-main .pl-cap { clip-path: inset(0 100% 0 0); }
  .pl-milk { position: absolute; inset: 0; opacity: 0.88; background: radial-gradient(circle at 30% 30%, #f2f0ea, #dcd9d1 60%, #cfcbc2), #e6e3dc; }
  .pl-milk::before { content: ""; position: absolute; inset: -50%; background: linear-gradient(115deg, transparent 40%, rgba(255,255,255,0.55) 50%, transparent 60%); animation: pl-sheen 3.6s ease-in-out infinite; }
  @keyframes pl-sheen { from { transform: translateX(-40%); } to { transform: translateX(40%); } }
  .pl-milk::after { content: ""; position: absolute; inset: 0; opacity: 0.5; background: radial-gradient(circle at 70% 60%, rgba(120,130,150,0.25), transparent 40%), radial-gradient(circle at 25% 75%, rgba(150,120,90,0.2), transparent 35%); }
  .pl-main .pl-img img, .pl-main .pl-art { filter: blur(7px) grayscale(1) brightness(1.3) contrast(0.7); }
  .open .pl-main { animation: pl-shake 0.6s ease-in-out; }
  @keyframes pl-shake { 15% { transform: rotate(-7deg) translateX(-14px); } 35% { transform: rotate(2deg) translateX(12px); } 55% { transform: rotate(-6deg) translateX(-8px); } 75% { transform: rotate(-1deg) translateX(5px); } }
  .open .pl-milk { animation: pl-dev 2s cubic-bezier(.4,0,.6,1) 0.5s forwards; }
  @keyframes pl-dev { 0% { opacity: 0.88; } 35% { opacity: 0.8; background-color: #c9d2d6; } 70% { opacity: 0.35; } 100% { opacity: 0; } }
  .open .pl-main .pl-img img, .open .pl-main .pl-art { filter: none; transition: filter 2.1s cubic-bezier(.5,0,.5,1) 0.5s; }
  .open .pl-main .pl-cap { clip-path: inset(0 -10% 0 0); transition: clip-path 0.9s steps(14) 1.8s; }
  .open .pl-for { opacity: 0; transition: opacity 0.3s 1.6s; }
  .pl-under { left: 128px; top: 132px; width: 226px; transform: rotate(13deg); padding: 12px 12px 0; filter: brightness(0.97); }
  .pl-img2 { display: grid; place-items: center; background: radial-gradient(circle, color-mix(in srgb, var(--c-surface) 60%, #fff), var(--c-surface)); }
  .pl-img2 svg { width: 92%; }
  .pl-under figcaption { height: 58px; }
  .pl-cap2 { font: 500 22px "Caveat", cursive; color: #4a4540; }
  .pl-kick { position: absolute; left: 26px; top: 30px; max-width: 250px; margin: 0; text-align: left; }
  .pl-kick span { display: inline-block; font: 500 11px "DM Mono", monospace; letter-spacing: 0.16em; text-transform: uppercase; color: var(--c-accent); border: 1px solid currentColor; padding: 3px 7px; border-radius: 3px; }
  .pl-kick b { display: block; margin-top: 8px; font: 700 31px/0.95 "Caveat", cursive; color: var(--c-ink); transform: rotate(-2deg); }
  .pl-arrow { position: absolute; left: 280px; top: 74px; width: 70px; fill: none; stroke: var(--c-ink); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; opacity: 0.8; }
  .open .pl-kick, .open .pl-arrow { opacity: 0; transition: opacity 0.4s; }
  .pl-pen { position: absolute; left: 292px; top: 470px; width: 150px; height: 16px; border-radius: 8px 3px 3px 8px; transform: rotate(-62deg); background: linear-gradient(#3a3a3a, #111 60%, #2a2a2a); box-shadow: 0 8px 10px rgba(0,0,0,0.25); z-index: 1; }
  .pl-pen i { position: absolute; right: -2px; top: -1px; width: 52px; height: 18px; border-radius: 3px 6px 6px 3px; background: linear-gradient(color-mix(in srgb, var(--c-accent2) 70%, #fff), var(--c-accent2) 50%, color-mix(in srgb, var(--c-accent2) 70%, #000)); }
  .pl-pen::before { content: ""; position: absolute; left: -10px; top: 4px; border: 4px solid transparent; border-right: 10px solid #222; }
  .pl-petal { position: absolute; left: var(--x); top: var(--y); width: 16px; height: 10px; border-radius: 50% 50% 50% 50% / 70% 70% 30% 30%; background: radial-gradient(circle at 40% 30%, color-mix(in srgb, var(--c-accent) 60%, #fff), var(--c-accent)); transform: rotate(var(--r)); box-shadow: 0 2px 3px rgba(0,0,0,0.2); }
  .open .pl-main { transition: transform 0.8s cubic-bezier(.5,0,.3,1) 2.1s; }
  .pl-hero { position: relative; width: 316px; height: 400px; }
  .pl-done { left: 8px; top: 8px; width: 300px; transform: rotate(-2.5deg); }
  .pl-done .pl-milk, .pl-done .pl-for { display: none; }
  .pl-clip { position: absolute; left: 50%; top: -6px; z-index: 2; width: 16px; height: 52px; margin-left: -8px; border-radius: 8px; border: 3px solid var(--c-detail); border-bottom-color: transparent; transform: rotate(-4deg); box-shadow: 1px 2px 2px rgba(0,0,0,0.2); }
  .pl-note { position: relative; margin: 22px 0 0; font: 700 25px/1.1 "Caveat", cursive; color: var(--c-ink); }
  .pl-sub { position: relative; max-width: 290px; text-wrap: balance; margin: 10px auto 0; font: 400 12px "DM Mono", monospace; letter-spacing: 0.06em; color: var(--c-accent); }
  `,
};
