# Swap — trade your meal prep

Tinder for your Tupperware. You cooked once and you're sick of eating it by day 4.
Swipe through meals other people near you prepped, match, and trade — variety
without wasting anyone's cooking.

## Run it

```bash
bun install
bun run dev
```

Open the **Network** URL it prints on your phone (same Wi-Fi) for the real demo feel.

## Demo path (3 min)

1. **Onboarding** — name, pick the meal you prepped, tap any allergens.
2. **Swipe deck** — swipe right (♥) on what you want, left (✕) to pass.
3. **Match** — swiping right on a reciprocal cook fires the "It's a match!" reveal.
4. **Chat** — message them to coordinate the swap.

## How it works

- **All client-side.** The "network" is seeded data in `src/data/meals.ts`. No backend.
- **Deterministic allergen filter.** Pick allergens in onboarding and any meal
  containing them is removed from the deck entirely (`src/App.tsx`). It's a plain
  set intersection over a controlled vocabulary — nothing to misfire on stage. The
  guaranteed-match cards are allergen-free, so a match is always reachable.
- **Swipe physics** via `framer-motion` drag (`src/components/MealCard.tsx`), with
  ✕ / ♥ buttons that drive the same swipe.

## Build / deploy

```bash
bun run build   # typecheck + production bundle to dist/
```

`dist/` is fully static — drop it on Vercel, Netlify, or Cloudflare Pages.

## Stack

Vite + React 18 + TypeScript, framer-motion. That's it.
