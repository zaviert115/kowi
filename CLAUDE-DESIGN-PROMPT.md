# Prompt for Claude — Kōwhai website design polish

Paste the prompt below into a new Claude conversation (Claude.ai or Claude Code), with the project folder attached or the live URL provided. The site is built and works — the job is to make it **look premium**, not to rewrite features.

---

## Context

I have a single-page React + Vite + TypeScript + Tailwind site for a fictional NZ whole-food breakfast bar brand called **Kōwhai** (built for a UC INFO123 university assignment, due 29 May 2026). It's live but the design is functional, not beautiful. I want you to elevate it to look like a real premium food brand — think All Good Organics, Karma Cola, Pic's Peanut Butter, Six Barrel Soda.

**Stack:** React 18, Vite, TypeScript, Tailwind CSS v3. Main file: `src/App.tsx`. Images live in `public/images/` (img-01.png to img-06.png — Sean's ChatGPT-generated assets: product boxes, logos, hero shot).

**Live URL:** https://website-flax-pi-13.vercel.app

## Brand

- **Name:** Kōwhai (the NZ native tree with bright yellow spring flowers)
- **Product:** Whole-food breakfast bars — 15g protein, 9g sugar, bound with Mānuka honey, no syrups
- **Flavours:** Feijoa & Toasted Coconut · Kūmara, Mānuka Honey & Toasted Almond · Blackcurrant, Macadamia & Dark Chocolate
- **Pack:** 6 × 60g bars per box, 360g net
- **Voice:** Warm, grown-up, quietly proud of being from Aotearoa. Not "wellness influencer", not "extreme sport". Closer to a Sunday morning than a Monday gym session.
- **Palette currently in use:** cream `#FBF7EE`, secondary cream `#F3EDDD`, emerald-900/950, yellow-400 (kōwhai flower accent)

## What I want you to do

1. **Audit the current design** — open `src/App.tsx`, look at the live site, and tell me the 5 weakest things visually before touching code.
2. **Type system upgrade** — bring in a real serif display font (Fraunces, DM Serif Display, or PP Editorial Old — your call) and a clean sans body (Inter is fine, or something with more character like General Sans). Wire it via Google Fonts or fontsource in `index.html` and add to `tailwind.config.js`.
3. **Lift the hero** — current hero is split image+text. Make it feel editorial: better type rhythm, real spacing, maybe a subtle hand-drawn underline or accent. Don't add bloat.
4. **Refine the product cards** — they currently use the full packaging photo. Crop the images more deliberately or add a subtle hover lift. Make the price and CTA feel intentional, not like a placeholder.
5. **Add texture without noise** — one subtle background detail (grain, soft pattern, deckled edge) somewhere appropriate. Restraint is the brief.
6. **Mobile pass** — verify every section breaks cleanly on mobile, especially the about section and stockists grid.
7. **Micro-interactions** — add tasteful transitions/hovers. Nothing bouncy.

## Hard constraints

- **Do not change the brand voice, copy, or product info.** Tweak words for layout/length only.
- **Do not introduce new dependencies beyond fonts** unless absolutely necessary — no Framer Motion, no shadcn, no full-page rewrites.
- **Keep it a single `App.tsx`** unless extraction genuinely helps. This is a uni project being marked on demo polish, not architecture.
- **Tailwind only.** No `styled-components`, no CSS-in-JS.
- **Use Sean's images** (`img-01` to `img-06`) — don't request new assets. img-03 is the wordmark, img-04 is the circular badge, img-01/02/05 are flavour packaging, img-06 is the lifestyle hero.
- **The marker is a tutor with a laptop.** Optimise for "wow at first glance on a 13" MacBook".

## Deliverables

- Edited `src/App.tsx` and `tailwind.config.js` and `index.html`
- A one-paragraph summary of what you changed and why
- Run `npm run build` to confirm it compiles before reporting back

## How to deploy

After your edits, I'll redeploy with `npx vercel --yes --prod` from the website folder. You don't need to deploy — just leave the working tree clean.
