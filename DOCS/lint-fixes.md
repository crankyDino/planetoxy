# Lint fixes

## Objective
Clear the 87 lint errors + 1 warning tracked in DOCS/ci.md so lint can be made blocking.

## Implementation
- No behavior change. Dead code removed, types tightened, svelte each-blocks keyed.
- Stage by area to keep diffs reviewable.

## To-Do
- [x] Stage 1: unused vars/imports (client.ts, navbar, dialog.handler, form.handler, models, routes)
- [x] Stage 2: svelte each-key warnings (carousel, archive, blog listings)
- [x] Stage 3: `any` types (models, util, routes)
- [x] Stage 4: var/let/const + misc (terminal/matrix.ts, terminal.ts)
- [x] Stage 5: ts-expect-error avoided via real fixes, useless escapes, wrapper types, no-unsafe-function-type
- [x] Stage 6: contact-dialog.svelte specific errors (unused ignore, expression, unused vars)
- [x] Stage 7: re-run `bun run lint`, confirm 0 errors; tick DOCS/ci.md

## Result
- 87 errors + 1 warning -> 0.
- Deleted 2 dead/orphaned files found along the way: `article-banner.model.ts`, `blog/[article]/__page.svelte` (not a `+page`, unreferenced).
- Fixing `archive/+page.svelte`'s `as any` each-cast and `matrix.ts`'s `Function` type surfaced latent `svelte-check` type errors (null/undefined narrowing, setInterval return type) that the loose types had been hiding; fixed those too. `bun run check` errors: 2 -> 1 (remaining one is `vite.config.ts`'s `maxParallelFileOps`, pre-existing and out of scope here).
- No behavior change; `bun run test` (30/30) and `bun run build` still pass throughout.
