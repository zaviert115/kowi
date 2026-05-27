# Kōwhai — Breakfast, done properly.

Landing page + storefront for a fictional NZ whole-food breakfast bar brand. Built for the **INFO123** (UC) assignment, due 29 May 2026.

**Live:** https://website-flax-pi-13.vercel.app

## Stack
- React 18 + TypeScript + Vite
- Tailwind CSS v3
- Deployed on Vercel
- Imagery generated via ChatGPT (credit: Sean Carter)

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle into ./dist
```

## Storefront features
- Three flavours (Feijoa & Toasted Coconut, Kūmara & Mānuka, Blackcurrant & Macadamia)
- Cart with quantity controls, persisted to localStorage
- Demo checkout flow (no real payment — generates a mock order ref)
- Free shipping over $50

## Design polish
See `CLAUDE-DESIGN-PROMPT.md` for the brief to hand to a follow-up Claude session for typography + layout refinement.

## Brand colours
- Cream `#FBF7EE` (background) / `#F3EDDD` (secondary)
- Emerald 900/950 (primary)
- Yellow 400 (kōwhai flower accent)
