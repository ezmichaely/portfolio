# Multi-version portfolio (v1–v5 in one Next.js app)

## Intent
Every historical version of the portfolio lives in `main`, each at its own route
(`/v1` … `/v5`), each working, each built on shadcn-style components + Tailwind, TypeScript,
Next 16 / React 19. `/` is an index linking to all of them.

## Version map
| Route | Source | Notes |
|---|---|---|
| /v1 | old v1 + old v2 merged | purple gradient, Beaufort font; UI-polished |
| /v2 | old v3 | blue/yellow, ~100 SVG skill icons; UI-polished |
| /v3 | v4 minus three.js | cyberpunk, CSS-only hero and backdrop |
| /v4 | previous `main` | cyberpunk three.js; brighter hero |
| / (v5) | `src/versions/v5/page.tsx` | plain fast text page; reuses v4 theme/constants |

Old version branches were deleted (2026-12-20); history of the originals lives only in git objects/main history.

## Approach (chosen: port first, then convert)
Git-merging the branches is not possible (five different apps). Instead each version is copied
into its own folder and isolated:

- `src/versions/vN/` — all code of that version (components, constants, assets, hooks, lib, types, `tailwind.config.ts`).
  Imports use the alias `@/versions/vN/...`.
- `src/app/(vN)/layout.tsx` — that version's own ROOT layout (`<html>`, fonts, its `globals.css`).
  `src/app/(vN)/vN/page.tsx` (+ `error.tsx`, `not-found.tsx`, nested layout) — its routes. Separate root
  layouts mean CSS never leaks between versions.
- Tailwind 3.4, one config per version. Every CSS file that uses `@tailwind`/`@apply` starts with
  `@config "<relative path to src/versions/vN/tailwind.config.ts>";` (script: `scripts/add-tailwind-config.sh vN`).
  Tailwind `content` globs are limited to that version's folders.
- Static assets: `public/vN/...` for v1–v3 (v4/v5 keep the existing `public/img|design|pdf|svg|web`). The `~/*` alias maps to `public/*`.
- One shared `package.json` (union of deps). Do not edit it; ask the lead if a dep is missing.
- Reference implementation: v4 (`src/app/(v4)`, `src/versions/v4/tailwind.config.ts`, `src/versions/v4/assets/globals.css`).

## Conversion rules
1. Port, make it run, keep the design pixel-faithful.
2. TypeScript everywhere (no .js/.jsx), strict-clean.
3. shadcn-style primitives (`cva` + `cn`) in `src/versions/vN/components/ui` where a button/card/sheet/tabs/badge fits.
4. Replace CSS modules with Tailwind utilities when the result is equivalent. Keep a small CSS file only for what Tailwind can't express (keyframes, clip-path, complex gradients), with `@config`.
5. Remove dead code (NextUI refs, duplicate files like "Skills copy.tsx", commented-out blocks).

## Non-goals
Tailwind 4 migration, redesigns, new features, touching other versions' folders.

## Done means
`npm run build` passes with all routes, each route returns 200 and renders its design, no console errors from missing assets.
