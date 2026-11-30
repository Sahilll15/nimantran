const letter = (d, cls) => `
  <div class="env-letter ${cls}">
    ${d.art.center("env-l-art")}
    <p class="env-l-small">Together with their families</p>
    <p class="env-l-names">${d.e(d.groom)}<i>and</i>${d.e(d.bride)}</p>
    <p class="env-l-rule"></p>
    <p class="env-l-date">${d.weekday}, ${d.day} ${d.month} ${d.year}</p>
    <p class="env-l-city">${d.e(d.city)}</p>
  </div>`;

export default {
  id: "envelope",
  fonts: ["Pinyon Script", "Cormorant Garamond:ital,wght@0,500;0,600;1,500"],
  openLabel: "Break the seal",
  openMs: 2300,
  cover: (d) => `
    <div class="env-stage">
      <p class="env-kicker">A letter, sealed for ${d.e(d.you)}</p>
      <div class="env">
        <div class="env-back"></div>
        ${letter(d, "env-card")}
        <div class="env-front"><span class="env-to">${d.e(d.guest ? `For ${d.guest}` : "For you")}</span><span class="env-stamp">${d.art.center()}</span></div>
        <div class="env-flap"><span class="ff"></span><span class="fb"></span></div>
        <div class="env-seal"><span>${d.e(d.gi)}${d.e(d.bi)}</span></div>
      </div>
    </div>`,
  hero: (d) => `${letter(d, "env-hero")}<p class="env-fam">${d.e(d.groomFamily)}<br>${d.e(d.brideFamily)}</p>`,
  css: `
  .fmt-envelope.cover { background: var(--art-tile), radial-gradient(circle at 50% 35%, color-mix(in srgb, var(--c-surface) 60%, #fff), var(--c-page) 70%); }
  .env-stage { display: flex; flex-direction: column; align-items: center; gap: 34px; margin-top: -90px; transform: scale(1.08); }
  .env-kicker { font: italic 500 22px "Cormorant Garamond", serif; color: var(--c-ink); margin: 0; }
  .env { position: relative; width: 330px; height: 224px; perspective: 1000px; filter: drop-shadow(0 18px 28px color-mix(in srgb, var(--c-ink) 25%, transparent)); }
  .env-back { position: absolute; inset: 0; border-radius: 8px; background: color-mix(in srgb, var(--c-surface) 85%, var(--c-ink) 10%); }
  .env-front { position: absolute; inset: 0; z-index: 3; border-radius: 8px; clip-path: polygon(0 0, 50% 54%, 100% 0, 100% 100%, 0 100%);
    background: linear-gradient(32deg, transparent 49.6%, color-mix(in srgb, var(--c-ink) 7%, transparent) 50%, transparent 50.4%), linear-gradient(-32deg, transparent 49.6%, color-mix(in srgb, var(--c-ink) 7%, transparent) 50%, transparent 50.4%), color-mix(in srgb, var(--c-surface) 55%, #fff); }
  .env-to { position: absolute; left: 22px; bottom: 22px; font: 34px "Pinyon Script", cursive; color: var(--c-ink); }
  .env-stamp { position: absolute; right: 18px; bottom: 18px; width: 54px; height: 64px; padding: 4px; background: #fff; outline: 2px dashed color-mix(in srgb, var(--c-accent) 60%, transparent); outline-offset: -4px; }
  .env-stamp svg { width: 100%; height: 100%; }
  .env-flap { position: absolute; left: 0; right: 0; top: 0; height: 62%; z-index: 4; transform-origin: top; transform-style: preserve-3d; transition: transform 0.75s cubic-bezier(.6,0,.2,1) 0.4s, z-index 0s linear 0.8s; }
  .env-flap span { position: absolute; inset: 0; clip-path: polygon(0 0, 100% 0, 50% 100%); backface-visibility: hidden; border-radius: 8px 8px 0 0; }
  .env-flap .ff { background: linear-gradient(color-mix(in srgb, var(--c-surface) 75%, #fff), color-mix(in srgb, var(--c-surface) 92%, var(--c-ink) 6%)); }
  .env-flap .fb { transform: rotateX(180deg); background: var(--art-tile), var(--c-accent); }
  .env-seal { position: absolute; left: 50%; top: 62%; z-index: 5; width: 76px; height: 76px; transform: translate(-50%, -50%); display: grid; place-items: center;
    border-radius: 47% 53% 50% 50% / 52% 48% 52% 48%; color: color-mix(in srgb, #fff 85%, var(--c-accent2));
    background: radial-gradient(circle at 36% 30%, color-mix(in srgb, var(--c-accent2) 65%, #fff), var(--c-accent2) 48%, color-mix(in srgb, var(--c-accent2) 62%, #000));
    box-shadow: 0 5px 12px rgba(0,0,0,0.3), inset 0 0 0 7px color-mix(in srgb, var(--c-accent2) 80%, #000), inset 0 0 0 8px color-mix(in srgb, #fff 25%, transparent); font: 26px "Pinyon Script", cursive; }
  .env-card { position: absolute; left: 14px; right: 14px; top: 12px; height: 200px; z-index: 2; transition: transform 1s cubic-bezier(.3,.7,.2,1) 1.05s, z-index 0s linear 1.05s; }
  .open .env-seal { animation: env-crack 0.55s ease-in forwards; }
  .open .env-flap { transform: rotateX(180deg); z-index: 1; }
  .open .env-card { transform: translateY(-230px) scale(1.05); z-index: 6; }
  @keyframes env-crack { 30% { transform: translate(-50%, -50%) scale(1.12) rotate(-6deg); } to { transform: translate(-50%, -30%) scale(0.6) rotate(20deg); opacity: 0; } }
  .env-letter { position: relative; background: #fffdf8; color: var(--c-ink); text-align: center; padding: 16px 14px; border-radius: 4px; overflow: hidden;
    box-shadow: inset 0 0 0 6px #fffdf8, inset 0 0 0 7px color-mix(in srgb, var(--c-accent) 70%, transparent), 0 6px 18px rgba(0,0,0,0.12); }
  .env-l-art { position: absolute; left: 50%; top: 50%; width: 86%; transform: translate(-50%, -50%); opacity: 0.16; }
  .env-letter p { position: relative; margin: 0; }
  .env-l-small { font: italic 500 13px "Cormorant Garamond", serif; }
  .env-l-names { font: 44px/0.95 "Pinyon Script", cursive; margin: 8px 0 !important; color: var(--c-ink); }
  .env-l-names i { display: block; font: italic 500 16px "Cormorant Garamond", serif; color: var(--c-accent); margin: 4px 0; }
  .env-l-rule { width: 60px; height: 1px; background: var(--c-accent); margin: 6px auto !important; }
  .env-l-date { font: 600 14px "Cormorant Garamond", serif; letter-spacing: 0.02em; }
  .env-l-city { font: italic 500 14px "Cormorant Garamond", serif; }
  .env-hero { width: 100%; max-width: 380px; padding: 46px 26px; transform: rotate(-1.2deg); }
  .env-hero .env-l-names { font-size: 76px; }
  .env-hero .env-l-small, .env-hero .env-l-date, .env-hero .env-l-city { font-size: 19px; }
  .env-fam { font: italic 500 17px "Cormorant Garamond", serif; color: var(--c-ink); margin: 26px 0 0; }
  .fmt-envelope.hero2 { background: radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--c-surface) 60%, #fff), transparent 70%); }
  `,
};
