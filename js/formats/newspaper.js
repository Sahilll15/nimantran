const page = (d) => `
  <article class="np">
    <div class="np-mast">The Shaadi Times</div>
    <div class="np-dateline"><span>${d.e(d.city)} edition</span><span>${d.day} ${d.monthShort} ${d.year}</span><span>One blessing</span></div>
    <h1 class="np-head">${d.e(d.groom)} and ${d.e(d.bride)} to tie the knot</h1>
    <p class="np-deck">Families confirm ${d.weekday} ceremony in ${d.e(d.city)}. Guests advised to bring comfortable shoes for the baraat.</p>
    <div class="np-cols">
      <figure class="np-fig">${d.photo ? `<img src="${d.e(d.photo)}" alt="" style="object-position:${d.e(d.photoPos)}">` : d.art.center()}<figcaption>${d.photo ? "The couple, pictured before the news broke" : "Artist's impression of the mandap"}</figcaption></figure>
      <div class="np-text">
        <p><b>${d.e(d.city).toUpperCase()}:</b> The ${d.e(d.surnames[0])} and ${d.e(d.surnames[1])} families have confirmed that the wedding will take place at ${d.e(d.venue)} at ${d.e(d.time)}.</p>
        <p>${d.e(d.guest || "You")}, our sources say, ${d.guest ? "is" : "are"} on the guest list. Dress codes have been issued for every function.</p>
        <p class="np-more">Full programme inside</p>
      </div>
    </div>
    <div class="np-strip">${d.events.slice(0, 4).map((e) => `<span><b>${d.e(e.name)}</b>${d.e(e.short)}</span>`).join("")}</div>
  </article>`;

export default {
  id: "newspaper",
  fonts: ["UnifrakturMaguntia", "Playfair Display:ital,wght@0,700;0,900;1,400", "Mukta"],
  openLabel: "Read all about it",
  openMs: 1500,
  cover: (d) => `<div class="np-spin">${page(d)}</div>`,
  hero: (d) => page(d),
  css: `
  .fmt-newspaper.cover, .fmt-newspaper.hero2 { background: var(--art-tile), color-mix(in srgb, var(--c-surface) 82%, #2b2b2b); }
  .np-spin { animation: np-spin 1.3s cubic-bezier(.2,.7,.2,1) both; }
  @keyframes np-spin { from { transform: scale(0.08) rotate(-900deg); } to { transform: none; } }
  .np { position: relative; width: 356px; max-width: 92vw; padding: 16px 16px 14px; color: #1a1712; text-align: left;
    background: radial-gradient(circle at 20% 15%, rgba(255,255,255,0.6), transparent 50%), color-mix(in srgb, var(--c-page) 35%, #efe9dc);
    box-shadow: 0 30px 40px rgba(0,0,0,0.28), inset 0 0 40px rgba(120,100,60,0.18); transform: rotate(-1.5deg); }
  .np-mast { font: 46px/1 "UnifrakturMaguntia", serif; text-align: center; border-bottom: 3px double #1a1712; padding-bottom: 6px; }
  .np-dateline { display: flex; justify-content: space-between; gap: 6px; white-space: nowrap; font: 600 10px "Mukta", sans-serif; text-transform: uppercase; letter-spacing: 0.04em; border-bottom: 1px solid #1a1712; padding: 4px 0; }
  .np-head { margin: 12px 0 8px; font: 900 38px/1 "Playfair Display", serif; text-align: center; color: #120f0a; }
  .np-deck { margin: 0 0 10px; font: italic 400 15px/1.3 "Playfair Display", serif; text-align: center; border-bottom: 2px solid var(--c-accent); padding-bottom: 8px; }
  .np-cols { display: grid; grid-template-columns: 1fr; gap: 10px; }
  .np-fig { margin: 0; } .np-fig img, .np-fig svg { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; filter: grayscale(1) contrast(1.15); background: #e6dfcf; }
  .np-fig figcaption { font: italic 400 10px/1.2 "Playfair Display", serif; margin-top: 3px; }
  .np-text { columns: 2; column-gap: 14px; column-rule: 1px solid rgba(26,23,18,0.25); }
  .np-text p { margin: 0 0 6px; font: 400 12.5px/1.4 "Mukta", sans-serif; text-align: left; hyphens: auto; }
  .np-text p:first-child::first-letter { float: left; font: 900 34px/0.85 "Playfair Display", serif; margin: 2px 4px 0 0; }
  .np-more { font: 700 11px "Mukta", sans-serif !important; text-transform: uppercase; color: var(--c-accent); }
  .np-strip { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid #1a1712; margin-top: 6px; padding-top: 6px; gap: 4px; }
  .np-strip span { font: 400 10px/1.2 "Mukta", sans-serif; } .np-strip b { display: block; font: 700 13px "Playfair Display", serif; }
  .open .np { transform: scale(3.2) translateY(12%); opacity: 0; transition: transform 1.1s cubic-bezier(.6,0,.4,1), opacity 0.5s 0.7s; }
  .cover .np-spin { margin-top: -90px; }
  .cover .np { transform: rotate(-1.5deg) scale(0.86); }
  .fmt-newspaper.hero2 .np { transform: rotate(-1.5deg) scale(1.02); }
  `,
};
