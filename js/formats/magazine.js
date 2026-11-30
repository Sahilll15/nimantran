const pic = (d, cls) => (d.photo ? `<img class="${cls}" src="${d.e(d.photo)}" alt="">` : `<div class="${cls} mg-noimg">${d.art.center()}</div>`);
const bars = Array.from({ length: 34 }, (_, i) => `<i style="width:${[1, 2, 1, 3, 1, 1, 2][i % 7]}px"></i>`).join("");
const toc = (d) => (d.events.length ? d.events : [{ name: "Wedding", short: `${d.day} ${d.monthShort}` }]).slice(0, 5);
const pages = [12, 18, 26, 34, 48];

export default {
  id: "magazine",
  fonts: ["Abril Fatface", "Archivo:wdth,wght@62..125,400..900", "Instrument Serif:ital@0;1"],
  openLabel: "Open the issue",
  openMs: 2100,
  cover: (d) => `
    <div class="mg-scene">
      <div class="mg-inside">
        <p class="mg-run"><span>Shaadi</span><span>${d.month} ${d.year}</span></p>
        <h2>In this issue</h2>
        <ol class="mg-toc">${toc(d).map((e, i) => `<li><b>${pages[i]}</b><span>${d.e(e.name)}<small>${d.e(e.short)}</small></span></li>`).join("")}</ol>
        <p class="mg-ed">Editor's note: ${d.guest ? `${d.e(d.guest)}, you're` : "you're"} in every chapter.</p>
      </div>
      <div class="mg-cover">
        <div class="mg-front">
          ${pic(d, "mg-photo")}
          <div class="mg-scrim"></div>
          <div class="mg-mast">Shaadi</div>
          <p class="mg-issue"><span>The wedding issue</span><span>${d.monthShort} ${d.year}</span><span>Priceless</span></p>
          <div class="mg-lines">
            <p><b>${toc(d).length} functions</b>${toc(d).length} outfits, zero regrets</p>
            <p><b>Plus one?</b>We asked the aunties so you don't have to</p>
            <p><b style="--n:${Math.max(8, [...d.city].length)}">${d.e(d.city)}</b>The only place to be in ${d.month}</p>
          </div>
          <div class="mg-stick"><small>Save the date</small><b>${d.day}</b><small>${d.monthShort}</small></div>
          <div class="mg-head"><small>Exclusive</small><h1>${d.e(d.groom)} <i>&amp;</i> ${d.e(d.bride)}</h1><p>"Yes, we're really doing this"</p></div>
          <div class="mg-code"><div>${bars}</div><span>ISSUE ${d.mm} &middot; ${d.day}${d.mm}${d.year}</span></div>
          <div class="mg-gloss"></div>
        </div>
        <div class="mg-backf"><p>This page is reserved for your blessings.</p></div>
      </div>
    </div>`,
  hero: (d) => `
    <article class="mg-feat">
      <p class="mg-run"><span>Shaadi</span><span>Cover story</span><span>p. ${pages[toc(d).length - 1] || 34}</span></p>
      <p class="mg-kick">The cover story</p>
      <h1 style="--n:${Math.max(6, [...d.groom].length, [...d.bride].length)}">${d.e(d.groom)} <i>&amp;</i> ${d.e(d.bride)}</h1>
      <p class="mg-dek">Two families, ${toc(d).length} functions and one very important guest. ${d.guest ? `Yes, ${d.e(d.guest)}, we mean you.` : "Yes, we mean you."}</p>
      <figure>${pic(d, "mg-fig")}<figcaption>Photographed in ${d.e(d.city)}, moments before the aunties found out.</figcaption></figure>
      <div class="mg-facts"><p><small>When</small>${d.weekday}<br>${d.day} ${d.month}</p><p><small>Time</small>${d.e(d.time)}<br>${d.year}</p><p><small>Where</small>${d.e(d.venue)}</p></div>
      <blockquote>"We wanted everyone we love in one place. Even the cousin who always dances first."</blockquote>
    </article>`,
  css: `
  .fmt-magazine.cover, .fmt-magazine.hero2 { color: var(--c-ink); font-family: "Archivo", sans-serif;
    background: var(--art-tile), radial-gradient(circle at 50% 30%, color-mix(in srgb, var(--c-surface) 60%, #fff), var(--c-page) 75%); }
  .mg-scene { position: relative; width: min(344px, 88vw); aspect-ratio: 0.765; margin-top: -84px; perspective: 1500px; }
  .mg-inside, .mg-cover, .mg-front, .mg-backf { position: absolute; inset: 0; }
  .mg-inside { padding: 22px 20px; text-align: left; background: #fbfaf7; color: #1a1714; box-shadow: 0 26px 50px color-mix(in srgb, var(--c-ink) 30%, transparent), 4px 4px 0 -1px #e8e4dc, 7px 7px 0 -2px #d8d3c9; }
  .mg-cover { transform-origin: 0 50%; transform-style: preserve-3d; transition: transform 1.45s cubic-bezier(.5,0,.25,1) 0.15s; }
  .mg-front::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(90deg, rgba(0,0,0,0.05), rgba(0,0,0,0.55)); opacity: 0; transition: opacity 0.7s 0.15s; }
  .open .mg-front::after { opacity: 1; }
  .mg-front, .mg-backf { backface-visibility: hidden; -webkit-backface-visibility: hidden; overflow: hidden; }
  .mg-front { background: linear-gradient(180deg, var(--c-surface) 0 22%, color-mix(in srgb, var(--c-accent) 70%, var(--c-ink)) 62%, color-mix(in srgb, var(--c-accent2) 55%, #000));
    box-shadow: 0 26px 50px color-mix(in srgb, var(--c-ink) 35%, transparent), 2px 0 0 #f2efe8, 3px 1px 0 #d9d4ca, 5px 2px 0 #eeeae2, 6px 3px 0 #cfc9be; }
  .mg-backf { transform: rotateY(180deg); display: grid; place-items: center; padding: 40px; background: #f4f1ea; color: #8a847a; font: italic 400 18px "Instrument Serif", serif; text-align: center; }
  .mg-photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 20%; }
  .mg-noimg { display: grid; place-items: center; overflow: hidden; } .mg-noimg svg { width: 130%; opacity: 0.55; }
  .mg-photo.mg-noimg svg { margin-top: 30%; }
  .mg-scrim { position: absolute; inset: 0; background: linear-gradient(180deg, transparent 52%, rgba(0,0,0,0.6) 82%, rgba(0,0,0,0.75)); }
  .mg-mast { position: absolute; left: 0; right: 0; top: 6px; text-align: center; font: 400 84px/1 "Abril Fatface", serif; letter-spacing: 0.01em; text-transform: uppercase;
    color: var(--c-accent2); text-shadow: 0 2px 0 color-mix(in srgb, var(--c-accent2) 60%, #000); }
  .mg-issue { position: absolute; left: 14px; right: 14px; top: 94px; display: flex; justify-content: space-between; margin: 0; padding-top: 5px; border-top: 1.5px solid var(--c-accent2);
    font: 800 9.5px "Archivo", sans-serif; font-stretch: 80%; letter-spacing: 0.12em; text-transform: uppercase; color: color-mix(in srgb, var(--c-ink) 85%, #000); text-shadow: 0 0 6px rgba(255,255,255,0.7); }
  .mg-lines { position: absolute; right: 14px; top: 146px; width: 132px; text-align: right; color: #fff; text-shadow: 0 1px 8px rgba(0,0,0,0.55); }
  .mg-lines p { margin: 0 0 12px; font: 500 12px/1.2 "Archivo", sans-serif; }
  .mg-lines b { display: block; font: 900 min(19px, calc(200px / var(--n, 8)))/1 "Archivo", sans-serif; font-stretch: 70%; text-transform: uppercase; letter-spacing: 0.01em; color: var(--gold-2); }
  .mg-stick { position: absolute; left: 14px; top: 166px; width: 74px; height: 74px; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; transform: rotate(-12deg);
    background: var(--foil); color: #2a1a08; box-shadow: 0 4px 10px rgba(0,0,0,0.35), inset 0 0 0 3px rgba(255,255,255,0.5); }
  .mg-stick b { font: 400 30px/0.9 "Abril Fatface", serif; } .mg-stick small { font: 800 8px "Archivo", sans-serif; letter-spacing: 0.1em; text-transform: uppercase; }
  .mg-head { position: absolute; left: 14px; right: 14px; bottom: 34px; text-align: left; color: #fff; }
  .mg-head small { display: inline-block; padding: 3px 7px; font: 800 10px "Archivo", sans-serif; letter-spacing: 0.16em; text-transform: uppercase; background: var(--c-accent2); }
  .mg-head h1 { margin: 6px 0 2px; font: 400 44px/0.95 "Instrument Serif", serif; letter-spacing: -0.01em; text-shadow: 0 2px 14px rgba(0,0,0,0.4); }
  .mg-head h1 i { color: var(--gold-2); }
  .mg-head p { margin: 0; font: italic 400 17px "Instrument Serif", serif; opacity: 0.95; }
  .mg-code { position: absolute; right: 12px; bottom: 10px; padding: 4px 5px 2px; background: #fff; text-align: center; }
  .mg-code div { display: flex; gap: 1px; height: 22px; } .mg-code i { background: #111; height: 100%; }
  .mg-code span { display: block; font: 600 5.5px "Archivo", sans-serif; letter-spacing: 0.08em; color: #111; margin-top: 1px; }
  .mg-gloss { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.28) 42%, transparent 52%), linear-gradient(90deg, rgba(0,0,0,0.18), transparent 4%); mix-blend-mode: screen; }
  .open .mg-cover { transform: rotateY(-168deg); }
  .open .mg-gloss { animation: mg-glint 0.6s ease-in forwards; }
  @keyframes mg-glint { to { background-position: 200px 0, 0 0; opacity: 0; } }
  .open .mg-scene { animation: mg-slide 1.4s cubic-bezier(.55,0,.25,1) 0.15s both; }
  @keyframes mg-slide { to { transform: translateX(14px) scale(1.02); } }
  .mg-run { display: flex; justify-content: space-between; margin: 0 0 10px; padding-bottom: 6px; border-bottom: 1px solid currentColor; font: 700 9px "Archivo", sans-serif; letter-spacing: 0.16em; text-transform: uppercase; }
  .mg-run span:first-child { font: 400 13px/1 "Abril Fatface", serif; letter-spacing: 0.02em; color: var(--c-accent2); }
  .mg-inside h2 { margin: 6px 0 10px; font: 400 40px/1 "Abril Fatface", serif; }
  .mg-toc { list-style: none; margin: 0; padding: 0; }
  .mg-toc li { display: flex; align-items: baseline; gap: 12px; padding: 7px 0; border-bottom: 1px solid #e4dfd5; }
  .mg-toc b { width: 42px; font: 400 32px/1 "Abril Fatface", serif; color: var(--c-accent2); }
  .mg-toc span { font: 400 21px/1.1 "Instrument Serif", serif; } .mg-toc small { display: block; font: 700 9px "Archivo", sans-serif; letter-spacing: 0.14em; text-transform: uppercase; color: #8a847a; }
  .mg-ed { margin: 10px 0 0; font: italic 400 15px/1.3 "Instrument Serif", serif; color: #5a544b; }
  .mg-feat { width: 100%; max-width: 370px; padding: 22px 20px 24px; text-align: left; background: #fbfaf7; color: #1a1714;
    box-shadow: 0 24px 50px color-mix(in srgb, var(--c-ink) 22%, transparent), 4px 4px 0 -1px #e8e4dc; }
  .mg-kick { margin: 8px 0 0; font: 800 11px "Archivo", sans-serif; letter-spacing: 0.18em; text-transform: uppercase; color: var(--c-accent2); }
  .mg-feat h1 { margin: 4px 0 8px; font: 400 min(58px, calc(530px / var(--n)))/0.92 "Abril Fatface", serif; letter-spacing: -0.01em; }
  .mg-feat h1 i { font: italic 400 0.8em "Instrument Serif", serif; color: var(--c-accent2); }
  .mg-dek { margin: 0 0 14px; font: italic 400 20px/1.25 "Instrument Serif", serif; color: #3d3831; }
  .mg-feat figure { margin: 0; }
  .mg-fig { display: block; width: 100%; height: 220px; object-fit: cover; object-position: 50% 25%; background: color-mix(in srgb, var(--c-accent) 20%, #fff); }
  .mg-fig.mg-noimg svg { width: 80%; opacity: 0.9; }
  .mg-feat figcaption { margin-top: 5px; font: 500 10.5px "Archivo", sans-serif; color: #77716a; }
  .mg-facts { display: grid; grid-template-columns: 1fr 0.8fr 1.3fr; gap: 10px; margin: 16px 0 14px; padding: 10px 0; border-top: 3px solid #1a1714; border-bottom: 1px solid #1a1714; }
  .mg-facts p { margin: 0; font: 600 13px/1.3 "Archivo", sans-serif; }
  .mg-facts small { display: block; margin-bottom: 3px; font: 800 9px "Archivo", sans-serif; letter-spacing: 0.16em; text-transform: uppercase; color: var(--c-accent2); }
  .mg-feat blockquote { margin: 0; font: 400 24px/1.15 "Instrument Serif", serif; color: var(--c-accent2); }
  `,
};
