const rnd = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const torn = (seed, j = 2.2) => {
  const r = rnd(seed), pts = [], step = 4;
  for (let x = 0; x <= 100; x += step) pts.push(`${x}% ${(r() * j).toFixed(1)}%`);
  for (let y = 0; y <= 100; y += step) pts.push(`${(100 - r() * j).toFixed(1)}% ${y}%`);
  for (let x = 100; x >= 0; x -= step) pts.push(`${x}% ${(100 - r() * j).toFixed(1)}%`);
  for (let y = 100; y >= 0; y -= step) pts.push(`${(r() * j).toFixed(1)}% ${y}%`);
  return `clip-path: polygon(${pts.join(",")})`;
};
const ROT = [-7, 5, -3, 8, -5, 3, -8, 6, -2, 4];
const ransom = (d, name, off) => {
  const ch = Array.from(String(name || "")), size = Math.min(42, Math.floor(300 / Math.max(ch.length, 6)));
  return `<span class="sb-word" style="--fs:${size}px">${ch.map((c, i) => `<b class="sb-v${(i + off) % 5}" style="--r:${ROT[(i + off) % ROT.length]}deg">${d.e(c)}</b>`).join("")}</span>`;
};
const rings = `<div class="sb-rings">${"<i></i>".repeat(11)}</div>`;
const tape = (cls, style) => `<span class="sb-tape ${cls}" style="${style}"></span>`;
const doodles = `<svg class="sb-doo" viewBox="0 0 352 470" aria-hidden="true">
  <path d="M262 64 C 292 70 300 96 286 118 M276 108 L287 120 L298 106"/>
  <path d="M40 300 c -6 -10 6 -16 10 -6 c 4 -10 16 -4 10 6 l -10 10z"/>
  <path d="M150 470 l4 10 10 2 -8 6 2 10 -8 -5 -9 5 2 -10 -7 -6 10 -2z"/>
  <path d="M28 446 c 20 -14 34 8 54 -4 s 30 -14 46 0"/>
  <path d="M300 430 c 6 -12 22 -8 18 4 c -4 10 -18 8 -14 -2"/>
</svg>`;

const page1 = (d) => `
  <div class="sb-p1">
    <div class="sb-holes"></div>
    <span class="sb-label">For ${d.e(d.guest || "you")}</span>
    <p class="sb-thisus">this is us!</p>
    <div class="sb-torn" style="${torn(7)}">
      <p class="sb-hand">the one where</p>
      ${ransom(d, d.groom, 0)}<p class="sb-amp">&amp;</p>${ransom(d, d.bride, 2)}
      <p class="sb-hand sb-hand2">finally get married</p>
    </div>
    ${tape("sb-t1", "left:20px;top:84px;--r:-38deg")}${tape("sb-t2", "left:276px;top:318px;--r:38deg")}
    <div class="sb-ticket"><div><small>Admit one</small><b>Baraat</b><span>Row: front. Dancing: mandatory.</span></div><div class="sb-stub"><small>No.</small>${d.day}${d.mm}</div></div>
    <div class="sb-doily">${d.art.center()}</div>
    <div class="sb-sticker"><small>Save the date</small><b>${d.day}.${d.mm}</b><small>${d.year}</small></div>
    <div class="sb-strip" style="${torn(31, 6)}">${d.e(d.city)}</div>
    ${doodles}
  </div>`;
const page2 = (d) => `
  <div class="sb-p2">
    <div class="sb-holes"></div>
    <h2 class="sb-plan">The plan</h2>
    <div class="sb-cal" style="${torn(11, 1.4)}"><b>${d.month}</b><strong>${d.day}</strong><span>${d.weekday}</span><em>${d.e(d.time)}, Indian Standard Late</em></div>
    ${tape("sb-t3", "left:232px;top:84px;--r:-4deg")}
    <div class="sb-note" style="${torn(5, 1.2)}">
      <ul>${d.events.slice(0, 5).map((e, i, a) => `<li class="${i === a.length - 1 || /wedding|shaadi|phere/i.test(e.name) ? "sb-big" : ""}"><i></i>${d.e(e.name)}<span>${d.e(e.short)}</span></li>`).join("")}</ul>
    </div>
    <div class="sb-venue" style="${torn(23, 2)}"><small>Where</small><p>${d.e(d.venue || d.city)}</p><svg viewBox="0 0 200 50" aria-hidden="true"><path d="M8 40 C 40 10 70 44 104 22 S 160 8 176 22"/><path d="M180 14 l12 12 M192 14 l-12 12"/></svg></div>
    <p class="sb-sign">Bring your best moves.<br>Love, ${d.e(d.gi)} + ${d.e(d.bi)}</p>
    ${tape("sb-t4", "right:-14px;top:286px;--r:-58deg")}
  </div>`;

export default {
  id: "scrapbook",
  fonts: ["Abril Fatface", "Bungee", "Permanent Marker", "Gloria Hallelujah"],
  openLabel: "Turn the page",
  openMs: 2000,
  cover: (d) => `<div class="sb-book">${page2(d)}<div class="sb-turn"><div class="sb-front">${page1(d)}</div><div class="sb-back"><p>p.s. we saved you a seat</p></div></div>${rings}</div>`,
  hero: (d) => `<div class="sb-book sb-hero">${page2(d)}${rings}</div>`,
  css: `
  .fmt-scrapbook.cover, .fmt-scrapbook.hero2 { color: #2b2118; background: radial-gradient(ellipse at 50% 40%, color-mix(in srgb, var(--c-surface) 70%, #fff), color-mix(in srgb, var(--c-surface) 75%, var(--c-ink)) 150%); }
  .sb-book { position: relative; width: 352px; height: 560px; margin-left: 14px; perspective: 1500px; filter: drop-shadow(0 18px 22px color-mix(in srgb, var(--c-ink) 30%, transparent)); }
  .fmt-scrapbook.hero2 { padding-top: 40px; }
  .sb-p1, .sb-p2, .sb-back { position: absolute; inset: 0; border-radius: 3px 10px 10px 3px; overflow: hidden;
    background: radial-gradient(circle at 20% 30%, rgba(255,255,255,0.18), transparent 40%), repeating-radial-gradient(circle at 70% 60%, rgba(90,60,30,0.05) 0 1px, transparent 1px 5px), linear-gradient(135deg, #c9a274, #b98f60 60%, #a97f52); box-shadow: inset 0 0 30px rgba(70,45,20,0.35), inset -2px 0 0 rgba(255,255,255,0.15); }
  .sb-holes { position: absolute; left: 6px; top: 18px; bottom: 18px; width: 12px; background: radial-gradient(circle 4.5px, #4a3420 90%, transparent) 0 0 / 12px 50px; }
  .sb-rings { position: absolute; left: -16px; top: 18px; bottom: 18px; width: 34px; display: flex; flex-direction: column; justify-content: space-between; padding-top: 1px; z-index: 5; pointer-events: none; }
  .sb-rings i { display: block; width: 32px; height: 12px; border-radius: 7px; border: 3px solid #b8bdc4; border-right-color: #e9edf1; border-bottom-color: #8a9098; transform: rotate(-6deg); box-shadow: 0 2px 2px rgba(0,0,0,0.3); }
  .sb-turn { position: absolute; inset: 0; transform-style: preserve-3d; transform-origin: 0 50%; z-index: 2; }
  .sb-front, .sb-back { position: absolute; inset: 0; backface-visibility: hidden; }
  .sb-back { transform: rotateY(180deg); display: grid; place-items: center; }
  .sb-back p { font: 400 20px "Gloria Hallelujah", cursive; color: #4a3420; transform: rotate(-4deg); opacity: 0.7; }
  .sb-front::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(90deg, transparent 60%, rgba(0,0,0,0.25)); opacity: 0; }
  .open .sb-turn { animation: sb-turn 1.5s cubic-bezier(.55,0,.3,1) forwards; }
  .open .sb-front::after { animation: sb-shade 1.5s ease forwards; }
  @keyframes sb-turn { 0% { transform: rotateY(0); } 20% { transform: rotateY(-14deg) skewY(-2deg); } 100% { transform: rotateY(-180deg); } }
  @keyframes sb-shade { 50% { opacity: 1; } 100% { opacity: 1; } }
  .sb-p1 > *, .sb-p2 > * { position: absolute; margin: 0; }
  .sb-label { left: 34px; top: 24px; padding: 5px 12px 4px; background: linear-gradient(#2a2a2a, #111); color: #f2f2f2; font: 400 15px "Bungee", sans-serif; letter-spacing: 0.08em; text-transform: uppercase; border-radius: 2px; transform: rotate(-3deg); text-shadow: 0 1px 0 rgba(255,255,255,0.35), 0 -1px 0 #000; box-shadow: 0 2px 3px rgba(0,0,0,0.35); }
  .sb-thisus { right: 22px; top: 22px; font: 400 18px "Gloria Hallelujah", cursive; color: #2b2118; transform: rotate(6deg); }
  .sb-torn { left: 30px; right: 18px; top: 84px; padding: 22px 14px 20px; background: #fbf7ee; text-align: center; transform: rotate(-1.5deg); box-shadow: 0 2px 4px rgba(0,0,0,0.2); }
  .sb-hand { position: relative; margin: 0; font: 400 17px "Gloria Hallelujah", cursive; color: #3a2d22; }
  .sb-hand2 { margin-top: 4px; }
  .sb-word { display: flex; justify-content: center; flex-wrap: wrap; gap: 3px; margin: 6px 0 2px; }
  .sb-word b { display: inline-block; min-width: 0.7em; padding: 2px 4px 0; font-size: var(--fs); line-height: 1.1; font-weight: 400; transform: rotate(var(--r)); box-shadow: 1px 2px 2px rgba(0,0,0,0.25); }
  .sb-v0 { font-family: "Abril Fatface", serif; background: #fff; color: #161210; }
  .sb-v1 { font-family: "Bungee", sans-serif; background: var(--c-accent); color: #fff; font-size: calc(var(--fs) * 0.8) !important; padding-top: 5px !important; }
  .sb-v2 { font-family: "Permanent Marker", cursive; background: #e6dfc9; color: var(--c-accent2); }
  .sb-v3 { font-family: "Abril Fatface", serif; background: #1c1814; color: var(--c-page); font-style: italic; }
  .sb-v4 { font-family: "Gloria Hallelujah", cursive; background: color-mix(in srgb, var(--c-accent2) 30%, #fff); color: #1c1814; font-weight: 700; }
  .sb-amp { position: relative; margin: 0; font: 400 30px/1 "Permanent Marker", cursive; color: var(--c-accent); }
  .sb-tape { position: absolute; width: 96px; height: 28px; transform: rotate(var(--r)); opacity: 0.86; z-index: 3; background: var(--art-tile), var(--art-tile), color-mix(in srgb, var(--c-accent) 45%, #fff);
    clip-path: polygon(0 8%, 4% 0, 8% 10%, 12% 0, 16% 8%, 20% 0, 80% 0, 84% 10%, 88% 0, 92% 8%, 96% 0, 100% 6%, 100% 92%, 96% 100%, 92% 90%, 88% 100%, 84% 92%, 80% 100%, 20% 100%, 16% 92%, 12% 100%, 8% 90%, 4% 100%, 0 94%); }
  .sb-t2, .sb-t4 { background: repeating-linear-gradient(45deg, rgba(255,255,255,0.4) 0 6px, transparent 6px 12px), color-mix(in srgb, var(--c-accent2) 55%, #fff); }
  .sb-ticket { left: 26px; top: 334px; display: flex; transform: rotate(-6deg); filter: drop-shadow(1px 3px 2px rgba(0,0,0,0.3)); z-index: 2; }
  .sb-ticket > div { background: var(--c-accent2); color: #fff8ea; padding: 8px 12px; -webkit-mask: radial-gradient(circle 5px at 0 50%, transparent 95%, #000) , radial-gradient(circle 5px at 100% 50%, transparent 95%, #000); -webkit-mask-composite: source-in; mask-composite: intersect; }
  .sb-ticket > div:first-child { width: 150px; box-shadow: inset 0 0 0 3px var(--c-accent2), inset 0 0 0 4px rgba(255,248,234,0.6); }
  .sb-ticket small { display: block; font: 400 9px "Bungee", sans-serif; letter-spacing: 0.18em; text-transform: uppercase; opacity: 0.85; }
  .sb-ticket b { display: block; font: 400 30px/1 "Abril Fatface", serif; }
  .sb-ticket span { display: block; font: 400 10px/1.3 "Gloria Hallelujah", cursive; }
  .sb-stub { width: 62px; padding: 8px 4px !important; text-align: center; border-left: 2px dashed rgba(255,248,234,0.7); font: 400 15px "Bungee", sans-serif; display: flex; flex-direction: column; justify-content: center; }
  .sb-doily { right: 8px; top: 320px; width: 128px; height: 128px; padding: 14px; border-radius: 50%; transform: rotate(8deg);
    background: radial-gradient(circle, #fffdf6 52%, transparent 53%), radial-gradient(circle 3px, transparent 90%, #fffdf6) 0 0 / 12px 12px;
    -webkit-mask: radial-gradient(circle 9px at 50% 50%, #000 96%, transparent) 50% 50% / 18px 18px, radial-gradient(circle at 50% 50%, #000 58px, transparent 59px); mask: radial-gradient(circle 9px at 50% 50%, #000 96%, transparent) 50% 50% / 18px 18px, radial-gradient(circle at 50% 50%, #000 58px, transparent 59px); -webkit-mask-composite: source-over; }
  .sb-doily svg { width: 100%; height: 100%; }
  .sb-sticker { left: 196px; top: 398px; width: 92px; height: 92px; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; z-index: 3; background: var(--c-accent); color: #fff; box-shadow: 0 0 0 4px #fff, 1px 4px 4px 4px rgba(0,0,0,0.25); transform: rotate(-10deg); }
  .sb-sticker small { font: 400 9px "Bungee", sans-serif; letter-spacing: 0.06em; text-transform: uppercase; }
  .sb-sticker b { font: 400 28px/1 "Abril Fatface", serif; margin: 2px 0; }
  .sb-strip { left: 26px; top: 418px; padding: 6px 18px 6px 14px; background: #fff; font: 400 22px "Permanent Marker", cursive; color: #1c1814; transform: rotate(3deg); max-width: 170px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .sb-doo { left: 0; top: 0; width: 352px; height: 470px; fill: none; stroke: #2b2118; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; pointer-events: none; z-index: 4; }
  .sb-plan { left: 34px; top: 20px; font: 400 40px "Permanent Marker", cursive; color: #1c1814; transform: rotate(-3deg); text-decoration: underline wavy var(--c-accent) 3px; text-underline-offset: 8px; }
  .sb-cal { left: 34px; top: 92px; width: 130px; padding-bottom: 10px; background: #fff; text-align: center; transform: rotate(-4deg); color: #1c1814; }
  .sb-cal b { display: block; padding: 6px 0 4px; background: var(--c-accent2); color: #fff; font: 400 14px "Bungee", sans-serif; letter-spacing: 0.06em; text-transform: uppercase; }
  .sb-cal strong { display: block; font: 400 68px/1 "Abril Fatface", serif; margin-top: 4px; }
  .sb-cal span { display: block; font: 400 13px "Bungee", sans-serif; letter-spacing: 0.06em; text-transform: uppercase; }
  .sb-cal em { display: block; font: 400 12px/1.2 "Gloria Hallelujah", cursive; font-style: normal; margin: 6px 8px 0; color: var(--c-accent2); }
  .sb-note { left: 178px; right: 16px; top: 98px; padding: 12px 10px 12px 26px; transform: rotate(2.5deg); background: linear-gradient(90deg, transparent 18px, rgba(200,60,60,0.5) 18px 19px, transparent 19px), repeating-linear-gradient(#fbfbf6 0 27px, #a9c3dd 27px 28px); background-color: #fbfbf6; }
  .sb-note ul { list-style: none; margin: 0; padding: 0; }
  .sb-note li { position: relative; font: 400 15px/28px "Gloria Hallelujah", cursive; color: #1c2a44; white-space: nowrap; }
  .sb-note li span { margin-left: 6px; font-size: 11px; color: #5a6a84; }
  .sb-note li i { position: absolute; left: -18px; top: 9px; width: 11px; height: 11px; border: 1.5px solid #1c2a44; }
  .sb-note li i::after { content: ""; position: absolute; left: 1px; top: -5px; width: 6px; height: 11px; border: solid var(--c-accent2); border-width: 0 2.5px 2.5px 0; transform: rotate(40deg); }
  .sb-note li.sb-big { font-weight: 700; } .sb-note li.sb-big::after { content: ""; position: absolute; left: -6px; right: -4px; top: 3px; height: 24px; border: 2px solid var(--c-accent); border-radius: 50%; transform: rotate(-3deg); }
  .sb-venue { left: 30px; right: 30px; top: 296px; padding: 12px 16px 6px; background: color-mix(in srgb, var(--c-accent) 22%, #fff); transform: rotate(-1.5deg); text-align: left; }
  .sb-venue small { font: 400 10px "Bungee", sans-serif; letter-spacing: 0.16em; text-transform: uppercase; color: var(--c-accent2); }
  .sb-venue p { margin: 2px 0 0; font: 400 24px/1.1 "Abril Fatface", serif; color: #1c1814; }
  .sb-venue svg { display: block; width: 200px; height: 50px; fill: none; stroke: #1c1814; stroke-width: 2; stroke-dasharray: 5 5; stroke-linecap: round; }
  .sb-venue svg path:last-child { stroke-dasharray: none; stroke: var(--c-accent2); stroke-width: 3.5; }
  .sb-sign { left: 34px; right: 30px; top: 440px; font: 400 20px/1.35 "Gloria Hallelujah", cursive; color: #2b2118; text-align: right; transform: rotate(-2deg); }
  `,
};
