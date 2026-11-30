# Invite formats: the contract

A format is one invite concept: its own object, opening moment, layout, typefaces and mood. Every design on the site is format x art style (10, `js/artstyles.js`) x colourway (9, `js/design.js`). Read `envelope.js`, `poster.js`, `boarding.js`, `newspaper.js`, `call.js` and `vinyl.js` before writing one: they are the quality bar.

## File

`js/formats/<id>.js`, one default export, nothing else. The id must already be in `js/formats/list.js` (do not edit that file; report changes instead).

```js
export default {
  id: "kite",
  fonts: ["Yatra One", "Mukta:wght@400;600"],   // Google Fonts specs, loaded only for this format
  openLabel: "Cut the string",                     // text of the open button the framework adds
  openMs: 2000,                                    // how long the opening plays before the cover fades
  cover: (d) => `...html...`,                      // the closed invite, full screen, before the tap
  hero: (d) => `...html...`,                       // the top of the page after opening (static, no button)
  onOpen(root, d) {},                              // optional: scripted opening (root = the .cover element)
  mount(root, d) {},                               // optional: extra interaction on the cover before opening
  css: `...`,                                      // every selector scoped under .fmt-<id> or a unique prefix
};
```

- The framework wraps `cover(d)` in `<div class="cover fmt-<id>" id="gate"><div class="cover-inner">...</div></div>` and adds `<button class="tap" id="openBtn">` unless your cover already has an element with `id="openBtn"` (see `call.js`).
- On tap it adds `.open` to the cover, calls `onOpen`, and after `openMs` adds `.gone` (fades out). Drive the opening animation from `.open` in CSS.
- `hero(d)` is placed in `<header class="hero2 fmt-<id>">` (min-height 86svh, centred column). The rest of the page (date scratch card, functions, photos, map, RSVP) is shared and already skinned for light and dark.
- No external images. Everything is HTML, CSS and inline SVG. The only image allowed is `d.photo` (the couple's first photo, may be empty).

## Data `d`

`d.e(str)` escapes text and must wrap every user value. Fields: `groom, bride, gi, bi` (initials), `guest` (may be ""), `you` (guest or "you"), `weekday, day, month, monthShort, mm, year, time, city, venue, groomFamily, brideFamily, surnames[2], photo, events[] ({name, short})`, `art.center(cls)` (a 400x400 SVG of the chosen art style, sized by CSS), `art.name`.

## Colours (CSS variables)

`--c-page, --c-ink, --c-accent, --c-accent2, --c-surface, --c-detail`, metal `--gold-1, --gold-2, --foil` (a gradient), `--art-tile` (a repeating tile of the art style, use as a background layer). Light formats get light pages and dark ink, dark formats the reverse. Use only these for colour, so all 9 colourways work. Hard-coded neutrals (#fff, near-black, paper tones) are fine where the object demands it (a white boarding pass, a black record).

## Quality bar

- It must feel like the real object, crafted, with depth: layered shadows, texture, real typographic hierarchy, believable details. Not a flat card with text on it.
- The opening must be satisfying and specific to the object (tear, fold, flip, light, spin), 1 to 2.5 s, eased, no jank.
- Phone first: 390 x 664 viewport. Nothing clipped, nothing under the open button (it sits about 11% from the bottom), text readable.
- Original design. No real brands, logos or trade dress (no IPL, IRCTC, WhatsApp, Spotify, Vogue look-alikes). Generic and witty is good ("Shaadi Express", "Shaadi FM").
- Copy: plain, warm, a little funny, never cruel. Straight quotes, no em or en dashes. Sentence case.
- Respect `prefers-reduced-motion` (the global rule already shortens animations; do not rely on JS timers alone for visibility).
- Code comments: two lines at most.

## Test

The local server runs at http://localhost:4191 (`node tools/serve.mjs` style static server, already up). Screenshot cover, mid-opening and hero:

```
node tools/shot.mjs http://localhost:4191 <outDir> <id>.<art>.<colour> ...
node tools/errors.mjs "http://localhost:4191/?to=Rohan&theme=<id>.mandala.marigold"
```

Art ids: mandala, kolam, jaali, paisley, lotus, peacock, floral, stars, deco, marigold. Light colourways: marigold, rani, sindoor, mehendi, peacock, royal, ivory, blush, sky. Dark: marigold, rani, sindoor, mehendi, peacock, royal, midnight, wine, navy. Check at least three art and colour combinations per format, look at every screenshot, fix, repeat until it is genuinely beautiful.
