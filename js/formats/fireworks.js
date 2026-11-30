// Night skyline over a lake palace. Rockets burst, then the last one's sparks settle into the couple's initials.
const where = (d) => (!d.venue ? d.city : !d.city || d.venue.toLowerCase().includes(d.city.toLowerCase()) ? d.venue : `${d.venue}, ${d.city}`);
const stars = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">${Array.from({ length: 34 }, (_, i) => { const h = (k) => Math.abs(Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1; return `<circle cx="${(h(1) * 200).toFixed(1)}" cy="${(h(2) * 200).toFixed(1)}" r="${(0.3 + h(3) * 1).toFixed(2)}" fill="#fff" opacity="${(0.2 + h(4) * 0.7).toFixed(2)}"/>`; }).join("")}</svg>`)}")`;
const PALACE = "M0 100 V86 h30 v-8 h10 v8 h14 V70 h6 a10 10 0 0 1 20 0 h6 v16 h18 V62 h4 v-6 a12 12 0 0 1 24 0 v6 h4 v24 h14 V58 h6 v-6 a22 22 0 0 1 44 0 v6 h6 v28 h14 V62 h4 v-6 a12 12 0 0 1 24 0 v6 h4 v24 h18 V70 h6 a10 10 0 0 1 20 0 h6 v16 h14 v-8 h10 v8 h30 V100Z M69 60 v-6 h2 v6Z M119 44 v-7 h2 v7Z M177 30 v-10 h2 v10Z M235 44 v-7 h2 v7Z M285 60 v-6 h2 v6Z M-22 100 V95 H378 V100Z";
const WIN = [[60, 80], [72, 80], [112, 70], [120, 70], [128, 70], [112, 82], [128, 82], [176, 66], [188, 66], [200, 66], [212, 66], [224, 66], [188, 80], [212, 80], [272, 70], [280, 70], [288, 70], [272, 82], [288, 82], [318, 80], [330, 80]];
const skyline = () => `<svg class="fw-city" viewBox="20 16 360 184" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <g class="fw-pal" transform="translate(22 0)"><path d="${PALACE}"/>${WIN.map(([x, y], i) => `<rect class="fw-w" x="${x}" y="${y}" width="5" height="7" rx="2.5" opacity="${0.45 + (i % 4) * 0.15}"/>`).join("")}</g>
  <g class="fw-ref" transform="translate(22 200) scale(1 -1)"><path d="${PALACE}"/>${WIN.map(([x, y]) => `<rect class="fw-w" x="${x}" y="${y}" width="5" height="7" rx="2.5"/>`).join("")}</g>
  <rect class="fw-water" x="0" y="100" width="400" height="100"/>
  ${Array.from({ length: 14 }, (_, i) => `<path class="fw-rip" d="M${(i * 53) % 380} ${108 + (i * 17) % 80} h${14 + (i % 4) * 8}"/>`).join("")}
</svg>`;

// Static bursts for the hero, drawn as rings of dots.
const burst = (cx, cy, r, n, cls) => `<g class="${cls}">${Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return [0.45, 0.72, 1].map((k) => `<circle cx="${(cx + r * k * Math.cos(a)).toFixed(1)}" cy="${(cy + r * k * Math.sin(a)).toFixed(1)}" r="${(0.6 + k * 1.2).toFixed(1)}" opacity="${(1.1 - k * 0.6).toFixed(2)}"/>`).join(""); }).join("")}</g>`;

const scene = (d, hero) => `
  <div class="fw-scene ${hero ? "fw-done" : ""}">
    <div class="fw-sky"></div>
    ${hero ? `<svg class="fw-static" viewBox="0 0 390 560" aria-hidden="true">${burst(70, 120, 58, 22, "a")}${burst(330, 90, 50, 20, "b")}${burst(320, 300, 40, 16, "c")}${burst(60, 330, 36, 14, "b")}</svg>` : `<canvas class="fw-cv"></canvas>`}
    ${skyline()}
    <div class="fw-text">
      ${hero ? `<svg class="fw-ini" viewBox="0 0 390 180" aria-hidden="true"><defs><pattern id="fwDot" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.4" style="fill:var(--gold-2)"/></pattern></defs><text x="195" y="96" text-anchor="middle" dominant-baseline="middle">${d.e(d.gi)}&amp;${d.e(d.bi)}</text></svg>` : ""}
      <h1 class="fw-names">${d.e(d.groom)} and ${d.e(d.bride)}</h1>
      <p class="fw-when">are getting married. Save the night.<br><b>${d.weekday}, ${d.day} ${d.month} ${d.year}</b><br>${d.e(where(d))}</p>
    </div>
    ${hero ? "" : `<div class="fw-ask"><p class="fw-ask-h">${d.e(d.guest || "Psst")}, look up.</p><p class="fw-ask-s">Somebody has an announcement<br>and it won't fit in a text.</p></div>`}
  </div>`;

const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim() || "#ffd27a";

export default {
  id: "fireworks",
  fonts: ["DM Serif Display:ital@0;1", "Mukta:wght@400;600"],
  openLabel: "Light the fuse",
  openMs: 2700,
  cover: (d) => scene(d, false),
  hero: (d) => scene(d, true),
  onOpen(root, d) {
    const cv = root.querySelector(".fw-cv");
    if (!cv) return;
    const W = cv.clientWidth, H = cv.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1), ctx = cv.getContext("2d");
    cv.width = W * dpr; cv.height = H * dpr; ctx.scale(dpr, dpr);
    const cols = [css("--c-accent"), css("--c-accent2"), css("--gold-2"), css("--c-ink")];
    // Sample the initials, in the same font and grid as the hero, to get the landing points.
    const off = document.createElement("canvas"); off.width = W; off.height = H;
    const ox = off.getContext("2d"), size = Math.min(150, W * 0.36), cy = H * 0.3;
    ox.font = `400 ${size}px "DM Serif Display", serif`; ox.textAlign = "center"; ox.textBaseline = "middle";
    ox.fillText(`${d.gi}&${d.bi}`, W / 2, cy); ox.lineWidth = 5; ox.strokeText(`${d.gi}&${d.bi}`, W / 2, cy);
    const px = ox.getImageData(0, 0, W, H).data, targets = [];
    for (let step = 5; step < 12 && (targets.length === 0 || targets.length > 650); step++) {
      targets.length = 0;
      for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) if (px[(y * W + x) * 4 + 3] > 140) targets.push([x, y]);
    }
    const parts = [], rockets = [], reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const launch = (x, ty, at, final) => rockets.push({ x, y: H * 0.78, ty, at, final, done: false });
    launch(W * 0.24, H * 0.2, 0, false); launch(W * 0.78, H * 0.16, 0.18, false); launch(W * 0.62, H * 0.42, 0.42, false); launch(W * 0.5, cy, 0.3, true);
    const burstAt = (r, t) => {
      if (r.final) targets.forEach((T, i) => { const a = Math.random() * 6.283, s = 80 + Math.random() * 220; parts.push({ x: r.x, y: r.ty, vx: Math.cos(a) * s, vy: Math.sin(a) * s, T, born: t, c: cols[i % 3], life: 99 }); });
      else if (!reduce) for (let i = 0; i < 90; i++) { const a = (i / 90) * 6.283, s = 120 + Math.random() * 60; parts.push({ x: r.x, y: r.ty, vx: Math.cos(a) * s, vy: Math.sin(a) * s, born: t, c: cols[(i + rockets.indexOf(r)) % 3], life: 1.1 + Math.random() * 0.4 }); }
    };
    let t0 = performance.now(), last = t0, raf = 0;
    const frame = (now) => {
      const t = reduce ? 9 : (now - t0) / 1000, dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (root.classList.contains("gone") || t > 12) { cancelAnimationFrame(raf); return; }
      ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = "rgba(0,0,0,0.28)"; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      for (const r of rockets) {
        if (r.done || t < r.at) continue;
        const k = Math.min(1, (t - r.at) / 0.42), e = 1 - (1 - k) ** 2, y = H * 0.78 + (r.ty - H * 0.78) * e;
        ctx.fillStyle = "#fff3c4"; ctx.beginPath(); ctx.arc(r.x, y, 2, 0, 6.283); ctx.fill();
        ctx.fillStyle = "rgba(255,200,120,.5)"; ctx.fillRect(r.x - 0.8, y, 1.6, 18 * (1 - k) + 4);
        if (k >= 1 || reduce) { r.done = true; burstAt(r, t); }
      }
      for (const p of parts) {
        const age = t - p.born;
        if (p.T) {
          if (age < 0.28 && !reduce) { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.9; p.vy *= 0.9; }
          else { const a = reduce ? 1 : 1 - Math.pow(0.86, dt * 60); p.x += (p.T[0] - p.x) * a; p.y += (p.T[1] - p.y) * a; }
          const tw = 0.65 + 0.35 * Math.sin(t * 7 + p.T[0] * 0.3 + p.T[1] * 0.2);
          ctx.globalAlpha = 0.22 * tw; ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, 4.2, 0, 6.283); ctx.fill();
          ctx.globalAlpha = tw; ctx.beginPath(); ctx.arc(p.x, p.y, 1.7, 0, 6.283); ctx.fill();
        } else if (age < p.life) {
          p.vy += 90 * dt; p.vx *= 0.975; p.vy *= 0.975; p.x += p.vx * dt; p.y += p.vy * dt;
          ctx.globalAlpha = Math.max(0, 1 - age / p.life); ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 6.283); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
  },
  css: `
  .fmt-fireworks.cover, .fmt-fireworks.hero2 { background: var(--c-page); color: var(--c-ink); }
  .fmt-fireworks.hero2 { padding: 0; min-height: 92svh; }
  .fw-scene { position: absolute; inset: 0; z-index: 0; overflow: hidden; }
  .fw-sky { position: absolute; inset: 0; background: ${stars} 0 0 / 200px 200px, radial-gradient(ellipse 90% 45% at 50% 82%, color-mix(in srgb, var(--c-accent) 22%, var(--c-surface)), transparent 70%), linear-gradient(color-mix(in srgb, var(--c-page) 70%, #000), var(--c-page) 50%, var(--c-surface)); }
  .fw-cv { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 2; }
  .fw-city { position: absolute; left: 0; bottom: 0; width: 100%; height: 36%; z-index: 1; }
  .fw-pal path, .fw-ref path { fill: color-mix(in srgb, var(--c-page) 50%, #000); }
  .fw-w { fill: var(--gold-2); }
  .fw-ref { opacity: 0.4; }
  .fw-water { fill: color-mix(in srgb, var(--c-page) 65%, transparent); }
  .fw-rip { stroke: color-mix(in srgb, var(--gold-2) 55%, transparent); stroke-width: 1; stroke-linecap: round; animation: fw-rip 3s ease-in-out infinite alternate; }
  .fw-rip:nth-child(odd) { animation-delay: -1.5s; }
  @keyframes fw-rip { from { opacity: 0.2; transform: translateX(-4px); } to { opacity: 0.8; transform: translateX(4px); } }
  .fw-text { position: absolute; left: 0; right: 0; top: 0; height: 100%; z-index: 3; text-align: center; pointer-events: none; }
  .fw-ini { position: absolute; left: 50%; top: 30%; width: 390px; transform: translate(-50%, -50%); overflow: visible; filter: drop-shadow(0 0 6px color-mix(in srgb, var(--c-accent) 70%, transparent)); }
  .fw-ini text { font: 400 140px "DM Serif Display", serif; fill: url(#fwDot); stroke: url(#fwDot); stroke-width: 5; }
  .fw-names { position: absolute; left: 20px; right: 20px; top: 45%; margin: 0; font: italic 400 34px/1.1 "DM Serif Display", serif; opacity: 0; transform: translateY(10px); transition: opacity 0.8s 1.8s, transform 1s 1.8s; }
  .fw-when { position: absolute; left: 20px; right: 20px; top: calc(45% + 46px); margin: 0; font: 400 15px/1.5 "Mukta", sans-serif; opacity: 0; transition: opacity 0.8s 2s; }
  .fw-when b { font-weight: 600; color: var(--c-accent); font-size: 17px; }
  .open .fw-names, .fw-done .fw-names { opacity: 1; transform: none; }
  .open .fw-when, .fw-done .fw-when { opacity: 1; }
  .fw-done .fw-names, .fw-done .fw-when { transition: none; }
  .fw-ask { position: absolute; left: 0; right: 0; top: 30%; z-index: 3; text-align: center; transition: opacity 0.3s; }
  .open .fw-ask { opacity: 0; }
  .fw-ask-h { margin: 0; font: italic 400 40px/1.1 "DM Serif Display", serif; }
  .fw-ask-s { margin: 12px 0 0; font: 400 16px/1.45 "Mukta", sans-serif; opacity: 0.8; }
  .fw-static { position: absolute; left: 50%; top: 0; width: 390px; height: 560px; margin-left: -195px; }
  .fw-static g { animation: fw-tw 3s ease-in-out infinite alternate; transform-box: fill-box; transform-origin: center; }
  .fw-static .a { fill: var(--c-accent); } .fw-static .b { fill: var(--c-accent2); animation-delay: -1s; } .fw-static .c { fill: var(--gold-2); animation-delay: -2s; }
  @keyframes fw-tw { from { opacity: 0.35; transform: scale(0.94); } to { opacity: 0.9; transform: scale(1.04); } }
  `,
};
