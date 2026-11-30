// Ten art styles. Each gives a repeating tile (CSS url) and a 400x400 centerpiece SVG drawn in the theme's colours.
const f = (n) => +n.toFixed(1);
const polar = (cx, cy, r, a) => [f(cx + r * Math.cos(a)), f(cy + r * Math.sin(a))];
const ring = (n, fn) => Array.from({ length: n }, (_, i) => fn(i, (i / n) * Math.PI * 2)).join("");
const url = (w, h, body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`)}")`;
const petal = (cx, cy, r0, r1, a, w) => {
  const [x0, y0] = polar(cx, cy, r0, a), [x1, y1] = polar(cx, cy, r1, a);
  const [c1x, c1y] = polar(cx, cy, (r0 + r1) / 2, a - w), [c2x, c2y] = polar(cx, cy, (r0 + r1) / 2, a + w);
  return `M${x0} ${y0} Q${c1x} ${c1y} ${x1} ${y1} Q${c2x} ${c2y} ${x0} ${y0}Z`;
};
const paisleyPath = "M0 -46 C 30 -46 40 -10 24 14 C 12 32 -10 40 -20 30 C -32 18 -22 0 -8 4 C 4 8 2 22 -8 20";

export const ART = {
  mandala: {
    name: "Mandala",
    tile: (c, op) => url(60, 60, `<g fill="none" stroke="${c}" stroke-opacity="${op}" stroke-width="1">${ring(8, (i, a) => `<path d="${petal(30, 30, 4, 16, a, 0.35)}"/>`)}<circle cx="30" cy="30" r="20"/><circle cx="0" cy="0" r="5"/><circle cx="60" cy="0" r="5"/><circle cx="0" cy="60" r="5"/><circle cx="60" cy="60" r="5"/></g>`),
    center: ({ a, b, c }) => `<g fill="none" stroke="${a}" stroke-width="1.6">
      ${ring(24, (i, t) => `<path d="${petal(200, 200, 150, 192, t, 0.11)}" fill="${b}" fill-opacity=".12"/>`)}
      <circle cx="200" cy="200" r="148"/><circle cx="200" cy="200" r="142" stroke-dasharray="2 7"/>
      ${ring(16, (i, t) => `<path d="${petal(200, 200, 84, 140, t, 0.2)}" fill="${c}" fill-opacity=".14"/>`)}
      ${ring(16, (i, t) => { const [x, y] = polar(200, 200, 132, t + Math.PI / 16); return `<circle cx="${x}" cy="${y}" r="3.2" fill="${a}"/>`; })}
      <circle cx="200" cy="200" r="82"/>
      ${ring(12, (i, t) => `<path d="${petal(200, 200, 30, 80, t, 0.26)}" fill="${b}" fill-opacity=".2"/>`)}
      ${ring(12, (i, t) => `<path d="${petal(200, 200, 36, 66, t, 0.12)}"/>`)}
      <circle cx="200" cy="200" r="28" fill="${b}" fill-opacity=".25"/><circle cx="200" cy="200" r="12" fill="${a}"/>
    </g>`,
  },
  kolam: {
    name: "Kolam",
    tile: (c, op) => url(48, 48, `<g fill="none" stroke="${c}" stroke-opacity="${op}" stroke-width="1.3"><circle cx="24" cy="24" r="1.8" fill="${c}" fill-opacity="${op}"/><rect x="12" y="12" width="24" height="24" rx="10" transform="rotate(45 24 24)"/><path d="M0 24 Q 12 12 24 0 M24 48 Q 36 36 48 24"/></g>`),
    center: ({ a, ink }) => {
      const n = 5, s = 52, o = 200 - ((n - 1) * s) / 2; let dots = "", loops = "";
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const x = o + i * s, y = o + j * s;
        dots += `<circle cx="${x}" cy="${y}" r="3.4" fill="${ink}"/>`;
        if ((i + j) % 2 === 0) loops += `<rect x="${x - 22}" y="${y - 22}" width="44" height="44" rx="18" transform="rotate(45 ${x} ${y})"/>`;
        else loops += `<circle cx="${x}" cy="${y}" r="17"/>`;
      }
      const outer = ring(4, (i, t) => { const [x, y] = polar(200, 200, 156, t + Math.PI / 4); return `<circle cx="${x}" cy="${y}" r="20"/>`; });
      return `<g fill="none" stroke="${ink}" stroke-width="3.2" stroke-linecap="round">${loops}<rect x="70" y="70" width="260" height="260" rx="60" transform="rotate(45 200 200)" stroke-width="2.4"/>${outer}</g>
        <g>${dots}</g><g fill="none" stroke="${a}" stroke-width="1.4" opacity=".8">${ring(8, (i, t) => `<path d="${petal(200, 200, 186, 198, t, 0.18)}"/>`)}</g>`;
    },
  },
  jaali: {
    name: "Jaali",
    tile: (c, op) => url(48, 48, `<g fill="none" stroke="${c}" stroke-opacity="${op}" stroke-width="1.1"><rect x="12" y="12" width="24" height="24"/><rect x="12" y="12" width="24" height="24" transform="rotate(45 24 24)"/><circle cx="0" cy="0" r="7"/><circle cx="48" cy="0" r="7"/><circle cx="0" cy="48" r="7"/><circle cx="48" cy="48" r="7"/></g>`),
    center: ({ a, b }) => {
      const arch = "M70 370 V180 C70 150 92 140 104 124 C102 102 120 88 140 88 C148 64 170 50 192 52 C196 34 198 26 200 20 C202 26 204 34 208 52 C230 50 252 64 260 88 C280 88 298 102 296 124 C308 140 330 150 330 180 V370Z";
      let cells = "";
      for (let y = 40; y < 380; y += 34) for (let x = 60; x < 350; x += 34) cells += `<rect x="${x - 10}" y="${y - 10}" width="20" height="20"/><rect x="${x - 10}" y="${y - 10}" width="20" height="20" transform="rotate(45 ${x} ${y})"/>`;
      return `<defs><clipPath id="jc"><path d="${arch}"/></clipPath></defs>
        <path d="${arch}" fill="${b}" fill-opacity=".1"/>
        <g clip-path="url(#jc)" fill="none" stroke="${a}" stroke-width="1.3" opacity=".85">${cells}</g>
        <path d="${arch}" fill="none" stroke="${a}" stroke-width="4"/><path d="M58 382 H342" stroke="${a}" stroke-width="5"/>`;
    },
  },
  paisley: {
    name: "Paisley",
    tile: (c, op) => url(64, 64, `<g fill="none" stroke="${c}" stroke-opacity="${op}" stroke-width="1.1"><path d="${paisleyPath}" transform="translate(30 34) scale(.42) rotate(-20)"/><circle cx="56" cy="8" r="2" fill="${c}" fill-opacity="${op}"/></g>`),
    center: ({ a, b, c }) => {
      const one = (rot, s) => `<g transform="translate(200 200) rotate(${rot}) translate(0 -70) scale(${s})">
        <path d="${paisleyPath}" fill="${b}" fill-opacity=".18" stroke="${a}" stroke-width="2.2"/>
        <path d="M0 -34 C 20 -34 26 -8 16 8 C 8 20 -6 24 -12 18" fill="none" stroke="${a}" stroke-width="1.4"/>
        ${ring(9, (i) => `<circle cx="${f(-2 + Math.sin(i * 0.7) * 22)}" cy="${f(-40 + i * 7)}" r="2.2" fill="${c}"/>`)}
        <circle cx="4" cy="-4" r="6" fill="${c}" fill-opacity=".6"/></g>`;
      return ring(6, (i) => one(i * 60, 1.25)) + `<circle cx="200" cy="200" r="34" fill="none" stroke="${a}" stroke-width="2"/>` + ring(12, (i, t) => `<path d="${petal(200, 200, 6, 30, t, 0.3)}" fill="${c}" fill-opacity=".35"/>`);
    },
  },
  lotus: {
    name: "Lotus",
    tile: (c, op) => url(56, 56, `<g fill="none" stroke="${c}" stroke-opacity="${op}" stroke-width="1.1"><path d="M28 14 C 22 22 22 32 28 38 C 34 32 34 22 28 14Z M28 38 C 18 37 12 30 12 24 C 20 24 26 30 28 38Z M28 38 C 38 37 44 30 44 24 C 36 24 30 30 28 38Z"/></g>`),
    center: ({ a, b, c }) => {
      const p = (rot, len, wid, op) => `<path d="M200 300 C ${200 - wid} ${300 - len * 0.5} ${200 - wid * 0.6} ${300 - len * 0.9} 200 ${300 - len} C ${200 + wid * 0.6} ${300 - len * 0.9} ${200 + wid} ${300 - len * 0.5} 200 300Z" transform="rotate(${rot} 200 300)" fill="${b}" fill-opacity="${op}" stroke="${a}" stroke-width="1.8"/>`;
      return [-70, -50, -30, 30, 50, 70].map((r) => p(r, 150, 44, 0.14)).join("") + [-36, -18, 18, 36].map((r) => p(r, 170, 46, 0.22)).join("") + p(0, 190, 50, 0.32) +
        `<g fill="none" stroke="${a}" stroke-width="1.6" opacity=".8"><path d="M80 326 Q 140 312 200 326 T 320 326"/><path d="M110 346 Q 155 336 200 346 T 290 346"/><path d="M140 364 Q 170 358 200 364 T 260 364"/></g>` +
        ring(7, (i) => `<circle cx="${200 + (i - 3) * 9}" cy="${120 - Math.abs(i - 3) * 6}" r="2.6" fill="${c}"/>`);
    },
  },
  peacock: {
    name: "Peacock",
    tile: (c, op) => url(56, 64, `<g fill="none" stroke="${c}" stroke-opacity="${op}" stroke-width="1"><ellipse cx="28" cy="26" rx="11" ry="15"/><ellipse cx="28" cy="28" rx="6" ry="8"/><circle cx="28" cy="29" r="2.5" fill="${c}" fill-opacity="${op}"/><path d="M28 41 V64"/></g>`),
    center: ({ a, b, c }) => {
      const feather = (rot, len) => `<g transform="rotate(${rot} 200 360)">
        <path d="M200 360 V${360 - len}" stroke="${a}" stroke-width="1.6"/>
        ${ring(10, (i) => `<path d="M200 ${360 - len * 0.35 - i * len * 0.06} l ${-18 + i} -10 M200 ${360 - len * 0.35 - i * len * 0.06} l ${18 - i} -10" stroke="${a}" stroke-width=".9" opacity=".6"/>`)}
        <ellipse cx="200" cy="${360 - len}" rx="26" ry="34" fill="${b}" fill-opacity=".35" stroke="${a}" stroke-width="1.6"/>
        <ellipse cx="200" cy="${360 - len + 4}" rx="15" ry="20" fill="${c}" fill-opacity=".8"/>
        <ellipse cx="200" cy="${360 - len + 7}" rx="7" ry="9" fill="#0B2A5A"/></g>`;
      return `<g transform="translate(200 200) scale(.8) translate(-200 -170)">${[-64, -48, -32, -16, 0, 16, 32, 48, 64].map((r, i) => feather(r, 230 + (i % 2) * 34)).join("")}</g>`;
    },
  },
  floral: {
    name: "Watercolour florals",
    tile: (c, op) => url(60, 60, `<g fill="${c}" fill-opacity="${op}">${ring(5, (i, t) => { const [x, y] = polar(30, 30, 6, t); return `<circle cx="${x}" cy="${y}" r="5"/>`; })}<circle cx="2" cy="4" r="3"/><circle cx="56" cy="52" r="2.4"/></g>`),
    center: ({ a, b, c }) => {
      const flower = (x, y, r, col) => ring(6, (i, t) => { const [px, py] = polar(x, y, r * 0.55, t); return `<circle cx="${px}" cy="${py}" r="${f(r * 0.5)}" fill="${col}" fill-opacity=".55"/>`; }) + `<circle cx="${x}" cy="${y}" r="${f(r * 0.3)}" fill="${a}" fill-opacity=".9"/>`;
      const leaf = (x, y, rot) => `<path d="M0 0 C 14 -10 34 -8 44 0 C 34 8 14 10 0 0Z" fill="#5E8B5A" fill-opacity=".55" transform="translate(${x} ${y}) rotate(${rot})"/>`;
      let out = "";
      for (let i = 0; i < 14; i++) {
        const t = (i / 14) * Math.PI * 2, [x, y] = polar(200, 200, 150, t);
        out += leaf(x, y, (t * 180) / Math.PI + 90) + leaf(x, y, (t * 180) / Math.PI - 60);
        out += flower(...polar(200, 200, 150 + (i % 2 ? 14 : -10), t + 0.12), i % 3 ? 22 : 30, i % 2 ? b : c);
      }
      return `<defs><filter id="wc"><feGaussianBlur stdDeviation="2.2"/></filter></defs><g filter="url(#wc)">${out}</g>`;
    },
  },
  stars: {
    name: "Stars",
    tile: (c, op) => url(70, 70, `<g fill="${c}" fill-opacity="${op}"><circle cx="10" cy="12" r="1.4"/><circle cx="48" cy="20" r="1"/><circle cx="30" cy="50" r="1.6"/><circle cx="62" cy="60" r=".9"/><path d="M56 40 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5Z"/></g>`),
    center: ({ a, b }) => {
      const pts = [[200, 330], [120, 250], [96, 180], [118, 120], [168, 104], [200, 140], [232, 104], [282, 120], [304, 180], [280, 250]];
      const star = ([x, y], r) => `<path d="M${x} ${y - r} L${x + r * 0.28} ${y - r * 0.28} L${x + r} ${y} L${x + r * 0.28} ${y + r * 0.28} L${x} ${y + r} L${x - r * 0.28} ${y + r * 0.28} L${x - r} ${y} L${x - r * 0.28} ${y - r * 0.28}Z" fill="${a}"/>`;
      let field = "";
      for (let i = 0; i < 70; i++) field += `<circle cx="${f(20 + ((i * 97) % 360))}" cy="${f(20 + ((i * 53) % 360))}" r="${f(0.6 + (i % 4) * 0.4)}" fill="${a}" opacity="${0.3 + (i % 5) * 0.12}"/>`;
      return `${field}<path d="M310 70 A44 44 0 1 0 352 128 A34 34 0 1 1 310 70Z" fill="${b}" fill-opacity=".9"/>
        <polyline points="${[...pts, pts[0]].map((p) => p.join(",")).join(" ")}" fill="none" stroke="${a}" stroke-width="1.4" stroke-dasharray="4 5" opacity=".9"/>
        ${pts.map((p, i) => star(p, i % 3 ? 7 : 11)).join("")}`;
    },
  },
  deco: {
    name: "Art Deco",
    tile: (c, op) => url(48, 24, `<g fill="none" stroke="${c}" stroke-opacity="${op}" stroke-width="1"><path d="M0 24 A24 24 0 0 1 48 24 M8 24 A16 16 0 0 1 40 24 M16 24 A8 8 0 0 1 32 24"/></g>`),
    center: ({ a, b }) => {
      let rays = "";
      for (let i = 0; i <= 18; i++) { const t = Math.PI + (i / 18) * Math.PI; const [x, y] = polar(200, 260, 190, t); rays += `<line x1="200" y1="260" x2="${x}" y2="${y}"/>`; }
      return `<g stroke="${a}" stroke-width="1.4" fill="none">${rays}${[60, 100, 140, 180].map((r) => `<path d="M${200 - r} 260 A${r} ${r} 0 0 1 ${200 + r} 260"/>`).join("")}</g>
        <path d="M200 70 L232 140 L200 210 L168 140Z" fill="${b}" fill-opacity=".3" stroke="${a}" stroke-width="2"/>
        <g stroke="${a}" stroke-width="3" fill="none"><path d="M40 300 H160 L180 320 H220 L240 300 H360"/><path d="M60 330 H170 L185 345 H215 L230 330 H340" stroke-width="1.6"/></g>`;
    },
  },
  marigold: {
    name: "Marigold",
    tile: (c, op) => url(54, 54, `<g fill="${c}" fill-opacity="${op}">${ring(10, (i, t) => { const [x, y] = polar(27, 27, 7, t); return `<circle cx="${x}" cy="${y}" r="4"/>`; })}<circle cx="27" cy="27" r="4"/></g>`),
    center: ({ a, b, c }) => {
      const flower = (x, y, r) => ring(12, (i, t) => { const [px, py] = polar(x, y, r * 0.6, t); return `<ellipse cx="${px}" cy="${py}" rx="${f(r * 0.45)}" ry="${f(r * 0.3)}" transform="rotate(${f((t * 180) / Math.PI)} ${px} ${py})" fill="${(i % 2 ? b : c)}"/>`; }) + `<circle cx="${x}" cy="${y}" r="${f(r * 0.5)}" fill="${c}"/>`;
      let out = "";
      for (const [x0, len] of [[60, 5], [130, 7], [200, 9], [270, 7], [340, 5]]) {
        for (let k = 0; k < len; k++) out += flower(x0, 40 + k * 30, 13 - k * 0.4);
        out += `<path d="M${x0} ${40 + len * 30} l -5 14 h 10z" fill="${a}"/>`;
      }
      return `<path d="M20 30 Q 200 120 380 30" stroke="${a}" stroke-width="3" fill="none"/>${out}`;
    },
  },
};
export const ART_IDS = Object.keys(ART);
