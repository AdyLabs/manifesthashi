# manifesthashi

Website for **Sal** (she/her), a painter. Sells original paintings and takes commissions.
Muhammad builds it for her. The brand name is always lowercase in text: `manifesthashi`.

## Brief (from Sal, via Muhammad)

- Retro late-2000s internet (scene era), premium, with an alternative edge. Dark: near-black ground, teal, chrome, flowing vines.
- Paintings shown **two side by side**, like the Nike app's product grid, on every screen size, with tiles kept smallish.
- A **commission** section where people request custom work.
- Vines and flowers should feel **flowy**; motion premium and smooth, never too much.
- **Sal's own picks (Oct 30, kept in the Dec merge):** the teal accent sampled from her halftone reference, Silkscreen
  pixel type, and hero flowers in the style of her 2008 wallpaper reference (wallpaper flowers, rings within rings,
  a stargazer lily in the corner).
- **Logo:** Sal's chosen lettering is the rune-style "Wolves and Ravens" wordmark. It is traced to vector paths in
  `src/assets/brand/logo.ts` (full wordmark plus an "mh" monogram cut from its M and H). Do not redraw it.

## Commands

```bash
npm install
npm run dev            # local dev server
npm run build          # dist/ as separate files (relative paths, works on GitHub Pages)
npm run build:single   # dist/index.html, one file with paintings and fonts inlined
npm run check:paintings  # validates paintings.json + art/ (the deploy runs this first)
```

Stack: React 19, TypeScript, Vite, Motion (`motion/react`), Phosphor icons, Radix Dialog, plain CSS with tokens.
No Tailwind. `image-size` reads each photo's width and height at build time (`vite.config.ts`, module `virtual:art-sizes`).

## Structure

```
paintings.json       the shop's paintings, in display order (first two are the hero). Sal edits it on github.com
art/                 painting photos, referenced by file name from paintings.json
scripts/check-paintings.mjs   plain-language validation of the two above; a failure stops the deploy
.github/workflows/deploy.yml  check, build and publish to GitHub Pages on every push to main
README.md            the non-developer guide for adding paintings; keep it in step with paintings.json's fields
src/
  tokens.css         every colour, font, space, motion and layer token (OKLCH); change values here only
  base.css           element defaults (from Hallmark's scaffold)
  index.css          Hallmark stamp at the top, then all page styles; no colour literals past the tokens
  App.tsx            shell: saved hearts, quick view, form prefill, footer mast
  data.ts            builds the pieces from paintings.json + art/ (sizes come from the build); commission sizes and steps
  components/
    TopBar.tsx       sticky nav: mh monogram, Shop, Commissions, saved count
    Hero.tsx         chrome wordmark, one line, two actions; Melt and Pour tilted on the right
    Vines.tsx        Sal's hero decor on one canvas: vines, wallpaper flowers, rings, disks, stars, stargazer lily.
                     Seeded, grows in once on load, no glow. Measures .hero__text and .hero__art and keeps decor off them
    Shop.tsx         sticky head with filters on columns 1 to 4, two-up grid on 5 to 12
    Closeup.tsx      a wide crop of Candy Static's surface
    Commissions.tsx  three sections: sizes, how it works (4 steps), the request form (#request)
    QuickView.tsx    painting viewer dialog: ask about it, save, previous and next
    Logo.tsx         Wordmark (chrome or ink) and Monogram
  assets/art/        candy-closeup.jpg (the close-up section); the paintings themselves live in /art
```

## Design rules (keep these)

- **Dark only, on purpose.** `color-scheme: dark`.
- **One accent: teal** `--color-accent` (oklch 74% 0.127 189, Sal's `#0cc4bb`), used as a signal (primary button, focus, active filter, small tags), never on large type.
- **Chrome only on the hero wordmark.** The footer wordmark is flat ink.
- **Decor lives only in the hero canvas.** The lace trim, halftone dots and plaid band from Oct 30 were left out in the
  Dec merge: one strong decorative idea (the flowers) instead of four competing ones.
- **No glows, no colour gradients, no fake browser or OS windows, no plaid.** These were removed in the December 2026
  Hallmark redesign at Muhammad's request; Hallmark's floor bans them.
- **Shape:** painting frames square, controls 6px, dialog 8px, icon buttons round.
- **Type:** Silkscreen (Sal's pick) for section heads, numerals and size names; Familjen Grotesk for body text, self-hosted
  with @fontsource. On Oct 30 Sal chose Silkscreen for all text, body included; the Dec merge keeps it to heads because
  pixel type is hard to read in paragraphs. Confirm with Sal. Silkscreen runs wide, so heads are set smaller
  (`--text-section`, waived 78 in the stamp). Labels in sentence case, never tracked capitals or eyebrows.
- **Copy:** no em dashes, typographic quotes, no invented facts, prices or claims.
- **Motion:** one settle on the hero (about 0.5s), tiles slide in from a visible state, vines grow once. No loops,
  no parallax, no hover scaling of images. Everything respects reduced motion.
- **No sound.** Click sounds were tried in December 2026 (earshot, two rounds) and removed at Muhammad's request:
  they sounded too alike and too much. Don't add sound back unless asked.

## Hallmark

The redesign ran through Hallmark (`/hallmark`). The stamp at the top of `src/index.css` records the shape, the
reviews, two waivers (39b, the hero paintings are buttons; 78, the wide Silkscreen heads) and the dismissed warnings. Re-run its linter after changes:

```bash
node <hallmark>/scripts/sloplint.mjs src --genre atmospheric --render --url http://localhost:5173/
```

Last sweep: 0 FAIL, 0 REFLEX (before the redesign: 114 FAIL, 10 REFLEX).

## Open items (need Sal's input)

- [ ] **Painting titles** are placeholders: Melt, Pour No. 1, Candy Static, Blue Hour (`paintings.json`).
- [ ] **Prices** show "Inquire".
- [ ] **Commission sizes** (Small up to 8 × 10 in, Medium up to 16 × 20 in, Large 18 × 24 in and up) need Sal's confirmation.
- [ ] **Sal's contact** (email or TikTok handle) is a dashed blank in the drafted-request message.
- [ ] **The form sends nothing.** It drafts a message to copy. To deliver requests, set `data-endpoint` on the form in
      `Commissions.tsx` to a form service URL (Formspree or similar) and post `FormData`; every field already has a `name`.
- [ ] **Blue Hour** photo is blurry and the painting looks unfinished (labelled "in progress"). Reshoot or replace.
- [ ] Reshoot paintings flat, front-on, in daylight; a sharper Candy Static photo would sharpen the close-up.
- [ ] The "Wolves and Ravens" font: confirm its licence allows use in a logo (only the traced shapes ship, not the font).

## Hosting

GitHub Pages via `.github/workflows/deploy.yml` (repo Settings → Pages → Source: GitHub Actions). Every push to `main`
runs `check:paintings`, builds, and publishes `dist/` to https://adylabs.github.io/manifesthashi/.

**Pushing:** Muhammad's standing instruction (Oct 30, 2026) is to commit and push every change to `main` (which deploys
it) without asking first, unless he says not to for that change. Exception in force (Dec 12, 2026): the redesign lives
on the `redesign` branch and is not merged into `main` until Sal approves it. Check the deploy run after each push to main.
