// Hand-built SVG ornaments for the invite.
const rnd = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

export function toran(w = 460, n = 9) {
  const flower = (x, y, r, c1, c2) => {
    const petals = Array.from({ length: 10 }, (_, k) => {
      const a = (k / 10) * Math.PI * 2;
      return `<ellipse cx="${(x + Math.cos(a) * r * 0.55).toFixed(1)}" cy="${(y + Math.sin(a) * r * 0.55).toFixed(1)}" rx="${(r * 0.5).toFixed(1)}" ry="${(r * 0.32).toFixed(1)}" transform="rotate(${(a * 180) / Math.PI} ${(x + Math.cos(a) * r * 0.55).toFixed(1)} ${(y + Math.sin(a) * r * 0.55).toFixed(1)})" fill="${c1}"/>`;
    }).join("");
    return `<g>${petals}<circle cx="${x}" cy="${y}" r="${r * 0.55}" fill="${c2}"/><circle cx="${x - r * 0.15}" cy="${y - r * 0.15}" r="${r * 0.18}" fill="#fff" opacity=".35"/></g>`;
  };
  const leaf = (x, y, rot) => `<path d="M0 0 C 7 6, 7 20, 0 30 C -7 20, -7 6, 0 0Z" fill="#3E7D3A" stroke="#2A5A27" stroke-width="1" transform="translate(${x} ${y}) rotate(${rot})"/><path d="M0 2 V 27" stroke="#6FAE5E" stroke-width=".8" transform="translate(${x} ${y}) rotate(${rot})"/>`;
  let out = `<path d="M0 8 Q ${w / 2} 30 ${w} 8" fill="none" stroke="#7A4A16" stroke-width="2"/>`;
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * (w / n);
    const y = 8 + 22 * (1 - ((x - w / 2) / (w / 2)) ** 2) * 0.9;
    out += leaf(x - 10, y + 2, 20) + leaf(x + 10, y + 2, -20);
    const len = i % 2 ? 3 : 2;
    for (let k = 0; k < len; k++) {
      const red = (i + k) % 3 === 2;
      out += flower(x, y + 8 + k * 17, 9 - k, red ? "#C4122F" : "#F59E0B", red ? "#7E0A1E" : "#D97706");
    }
    out += `<path d="M${x} ${y + 8 + len * 17} l -3 9 h 6z" fill="#C9A24A"/>`;
  }
  return `<svg class="toran-svg" viewBox="0 0 ${w} 96" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${out}</svg>`;
}

export function jaali(size = 48, stroke = "#C9A24A", op = 0.35, kind = "star") {
  const s = size, h = s / 2, r = (k) => (s * k).toFixed(1);
  const sq = (cx, cy, rr, rot) => `<rect x="${cx - rr}" y="${cy - rr}" width="${2 * rr}" height="${2 * rr}" transform="rotate(${rot} ${cx} ${cy})"/>`;
  const corners = (rr) => [[0, 0], [s, 0], [0, s], [s, s]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${rr}"/>`).join("");
  const body = {
    star: sq(h, h, s * 0.26, 0) + sq(h, h, s * 0.26, 45) + `<circle cx="${h}" cy="${h}" r="${r(0.1)}"/>` + corners(s * 0.16),
    lattice: `<path d="M0 ${h} L${h} 0 L${s} ${h} L${h} ${s}Z M${h} ${r(0.2)} L${r(0.8)} ${h} L${h} ${r(0.8)} L${r(0.2)} ${h}Z"/>` + corners(s * 0.06),
    chevron: `<path d="M0 ${r(0.3)} L${h} ${r(0.05)} L${s} ${r(0.3)} M0 ${r(0.65)} L${h} ${r(0.4)} L${s} ${r(0.65)} M0 ${r(1)} L${h} ${r(0.75)} L${s} ${r(1)}"/>`,
    flower: Array.from({ length: 6 }, (_, k) => `<ellipse cx="${h}" cy="${r(0.3)}" rx="${r(0.09)}" ry="${r(0.19)}" transform="rotate(${k * 60} ${h} ${h})"/>`).join("") + `<circle cx="${h}" cy="${h}" r="${r(0.06)}"/>` + corners(s * 0.08),
    scales: `<path d="M0 ${h} A${h} ${h} 0 0 1 ${s} ${h} M${-h} ${s} A${h} ${h} 0 0 1 ${h} ${s} M${h} ${s} A${h} ${h} 0 0 1 ${s + h} ${s} M${-h} 0 A${h} ${h} 0 0 1 ${h} 0 M${h} 0 A${h} ${h} 0 0 1 ${s + h} 0"/>`,
    dots: `<circle cx="${h}" cy="${h}" r="${r(0.16)}"/><circle cx="${h}" cy="${h}" r="${r(0.05)}"/>` + corners(s * 0.08) + `<circle cx="${h}" cy="0" r="${r(0.04)}"/><circle cx="0" cy="${h}" r="${r(0.04)}"/><circle cx="${s}" cy="${h}" r="${r(0.04)}"/><circle cx="${h}" cy="${s}" r="${r(0.04)}"/>`,
  }[kind];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}"><g fill="none" stroke="${stroke}" stroke-opacity="${op}" stroke-width="1.2">${body}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export function palace(sky = ["#0B1236", "#3B1D5A", "#B4466B", "#F59E5B"]) {
  const r = rnd(7);
  const W = 460, H = 300, base = 210;
  const blocks = [
    [0, 70, 70], [62, 58, 96], [112, 46, 78], [150, 70, 118], [214, 40, 96], [246, 80, 136], [318, 52, 102], [362, 44, 84], [398, 62, 106],
  ];
  let body = "", windows = "", domes = "";
  for (const [x, w, h] of blocks) {
    const top = base - h;
    body += `<rect x="${x}" y="${top}" width="${w}" height="${h + 2}"/>`;
    body += `<rect x="${x - 3}" y="${top - 4}" width="${w + 6}" height="5"/>`;
    const dc = x + w / 2, dw = Math.min(w * 0.42, 22);
    domes += `<path d="M${dc - dw} ${top - 4} C ${dc - dw} ${top - dw * 1.5}, ${dc} ${top - dw * 1.5}, ${dc} ${top - dw * 2.1} C ${dc} ${top - dw * 1.5}, ${dc + dw} ${top - dw * 1.5}, ${dc + dw} ${top - 4}Z"/><rect x="${dc - 0.8}" y="${top - dw * 2.1 - 9}" width="1.6" height="9"/>`;
    if (w > 50) for (const cx of [x + 8, x + w - 8]) domes += `<path d="M${cx - 7} ${top - 4} v -10 h 14 v 10z M${cx - 8} ${top - 14} q 8 -14 16 0z"/>`;
    const cols = Math.max(2, Math.floor(w / 16)), rows = Math.floor(h / 30);
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
      if (r() < 0.55) continue;
      const wx = x + (j + 0.5) * (w / cols) - 3, wy = top + 14 + i * 26;
      const o = (0.55 + r() * 0.45).toFixed(2);
      windows += `<path d="M${wx} ${wy + 12} v -8 q 3 -6 6 0 v 8z" fill="#FFC86B" opacity="${o}"/>`;
    }
  }
  const stars = Array.from({ length: 40 }, () => `<circle cx="${(r() * W).toFixed(0)}" cy="${(r() * 120).toFixed(0)}" r="${(r() * 1.1 + 0.3).toFixed(1)}" fill="#fff" class="tw" style="animation-delay:${(r() * 4).toFixed(1)}s"/>`).join("");
  const diyas = Array.from({ length: 9 }, () => {
    const x = 20 + r() * 420, y = base + 26 + r() * 58;
    return `<g class="diya" style="--dx:${(r() * 24 - 12).toFixed(0)}px;animation-delay:${(-r() * 9).toFixed(1)}s"><circle cx="${x}" cy="${y}" r="9" fill="url(#glow)"/><path d="M${x - 5} ${y} q 5 4 10 0z" fill="#B45309"/><path d="M${x} ${y - 6} q 2 3 0 5 q -2 -2 0 -5z" fill="#FFE08A"/></g>`;
  }).join("");
  const city = `<g fill="#120B2E">${body}${domes}</g><g>${windows}</g>`;
  return `<svg class="palace" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".5" stop-color="${sky[1]}"/><stop offset=".8" stop-color="${sky[2]}"/><stop offset="1" stop-color="${sky[3]}"/></linearGradient>
      <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[0]}"/></linearGradient>
      <radialGradient id="glow"><stop offset="0" stop-color="#FFD27A" stop-opacity=".9"/><stop offset="1" stop-color="#FFB347" stop-opacity="0"/></radialGradient>
      <radialGradient id="moonGlow"><stop offset=".55" stop-color="#FFF6DA"/><stop offset=".6" stop-color="#FFF6DA" stop-opacity=".25"/><stop offset="1" stop-color="#FFF6DA" stop-opacity="0"/></radialGradient>
      <filter id="ripple"><feTurbulence type="fractalNoise" baseFrequency=".012 .18" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="9"/></filter>
    </defs>
    <rect width="${W}" height="${base}" fill="url(#sky)"/>
    ${stars}
    <circle cx="372" cy="62" r="34" fill="url(#moonGlow)"/>
    ${city}
    <rect y="${base}" width="${W}" height="${H - base}" fill="url(#lake)"/>
    <g transform="translate(0 ${base * 2}) scale(1 -1)" opacity=".38" filter="url(#ripple)">${city}</g>
    <rect y="${base}" width="${W}" height="1.5" fill="#FFC86B" opacity=".35"/>
    ${diyas}
  </svg>`;
}

export function arch() {
  return `<svg class="arch" viewBox="0 0 300 400" preserveAspectRatio="none" aria-hidden="true">
    <path d="M10 398 V 150 C 10 120 30 110 42 96 C 40 76 58 62 76 62 C 82 40 104 28 124 30 C 132 14 142 6 150 2 C 158 6 168 14 176 30 C 196 28 218 40 224 62 C 242 62 260 76 258 96 C 270 110 290 120 290 150 V 398" fill="none" stroke="url(#archGold)" stroke-width="2.4"/>
    <path d="M22 398 V 154 C 22 130 38 122 50 108 C 50 90 64 78 82 76 C 90 56 108 44 126 46 C 134 32 142 22 150 18 C 158 22 166 32 174 46 C 192 44 210 56 218 76 C 236 78 250 90 250 108 C 262 122 278 130 278 154 V 398" fill="none" stroke="url(#archGold)" stroke-width="1" opacity=".7"/>
    <defs><linearGradient id="archGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--gold-2)"/><stop offset=".5" style="stop-color:var(--gold-1)"/><stop offset="1" style="stop-color:var(--gold-2)"/></linearGradient></defs>
  </svg>`;
}

export function divider() {
  return `<svg class="divider" viewBox="0 0 240 30" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.2">
    <path d="M0 15 H 88"/><path d="M152 15 H 240"/><circle cx="92" cy="15" r="2" fill="currentColor"/><circle cx="148" cy="15" r="2" fill="currentColor"/>
    <path d="M120 3 C 112 10 112 20 120 27 C 128 20 128 10 120 3Z" fill="currentColor" fill-opacity=".25"/>
    <path d="M120 27 C 108 26 100 18 100 12 C 108 12 116 18 120 27Z"/><path d="M120 27 C 132 26 140 18 140 12 C 132 12 124 18 120 27Z"/>
    <path d="M60 15 q 6 -7 12 0 q -6 7 -12 0z M168 15 q 6 -7 12 0 q -6 7 -12 0z"/></g></svg>`;
}

const ICONS = {
  haldi: `<ellipse cx="32" cy="40" rx="20" ry="6"/><path d="M12 40 q 20 22 40 0"/><path d="M20 38 q 12 -14 24 0" fill="currentColor" fill-opacity=".35"/><path d="M44 30 q 8 -14 14 -10 q -6 2 -14 10z M46 28 q -2 -12 4 -16"/>`,
  mehendi: `<path d="M30 8 L 44 46 L 34 50 Z"/><path d="M37 49 q 1 6 -2 10"/><path d="M33 20 q 3 -2 6 0 M35 28 q 3 -2 6 0 M37 36 q 3 -2 6 0"/><circle cx="18" cy="44" r="5"/><circle cx="18" cy="44" r="1.6" fill="currentColor"/>`,
  sangeet: `<path d="M14 22 C 14 14 50 14 50 22 V 42 C 50 50 14 50 14 42 Z"/><ellipse cx="32" cy="22" rx="18" ry="5"/><path d="M14 30 L 50 34 M14 36 L 50 30"/><path d="M8 10 q 6 2 10 8 M56 10 q -6 2 -10 8"/>`,
  wedding: `<path d="M20 26 h 24 l -3 24 h -18 z"/><path d="M18 26 q 14 -6 28 0"/><circle cx="32" cy="17" r="6" fill="currentColor" fill-opacity=".3"/><path d="M26 20 q -8 -6 -12 -2 q 6 0 12 2 M38 20 q 8 -6 12 -2 q -6 0 -12 2"/><path d="M24 36 h 16"/>`,
  reception: `<path d="M22 12 h 10 l -1 14 q -4 6 -8 0 z M27 30 v 16 M21 46 h 12"/><path d="M36 12 h 10 l -1 14 q -4 6 -8 0 z M41 30 v 16 M35 46 h 12"/><path d="M10 14 l 3 3 M54 14 l -3 3 M32 4 v 4"/>`,
  default: `<path d="M32 12 C 24 22 24 36 32 46 C 40 36 40 22 32 12Z"/><path d="M32 46 C 20 44 12 34 12 26 C 22 26 30 34 32 46Z M32 46 C 44 44 52 34 52 26 C 42 26 34 34 32 46Z"/>`,
};
export function icon(name) {
  const k = String(name).toLowerCase();
  const key = Object.keys(ICONS).find((x) => k.includes(x)) || (/(phere|vivah|shaadi|nikah|lagan)/.test(k) ? "wedding" : /(ring|roka|engage)/.test(k) ? "reception" : "default");
  return `<svg class="ev-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[key]}</svg>`;
}

export function mandala(g, cx, cy, R, color) {
  g.save();
  g.translate(cx, cy);
  g.strokeStyle = color;
  g.lineWidth = Math.max(1, R / 90);
  for (const [n, r1, r2] of [[16, 0.28, 0.5], [24, 0.55, 0.8], [32, 0.84, 1]]) {
    for (let i = 0; i < n; i++) {
      g.rotate((Math.PI * 2) / n);
      g.beginPath();
      g.moveTo(0, -R * r1);
      g.quadraticCurveTo(R * 0.09, -R * (r1 + r2) / 2, 0, -R * r2);
      g.quadraticCurveTo(-R * 0.09, -R * (r1 + r2) / 2, 0, -R * r1);
      g.stroke();
    }
    g.beginPath(); g.arc(0, 0, R * r2, 0, Math.PI * 2); g.stroke();
  }
  g.beginPath(); g.arc(0, 0, R * 0.18, 0, Math.PI * 2); g.stroke();
  g.restore();
}
