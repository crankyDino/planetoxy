# CI

## Objective
Test every PR; no deploy if tests fail.

## Implementation
- `ci.yml`: GitHub-hosted, no secrets, dummy env. PRs, non-master pushes, called by deploy.
- Blocking: tests, build. Report only: lint, type check.
- Deploy workflow: master + manual only. PR code never on self-hosted runner.
- Contract fixture `email-contract.json`, identical copy in moonbase.
- Commit hygiene job: blocks on AI attribution trailers (Co-Authored-By/Generated-with) in commit range.

## Known gap: `./$houdini` route types
`houdini-svelte` never writes the per-route `$houdini.d.ts` type file (used only by
`PageData` imports for type-checking, not at runtime) on a clean checkout — not via
`houdini generate`, `vite dev`, or `vite build`. Checked: tsconfig `rootDirs`, vite
plugin order, `$houdini` alias, `houdini.config.js` plugin registration — all correct
per houdini-svelte's docs. Checked: core/plugin version pairing (2.x/3.x is the
documented "latest" pairing, not a mismatch) and the native-binary postinstall bun
blocks by default (trusted it, binaries now install) — neither was the cause. Root
cause still unknown. Affects 5 of 6 `svelte-check` errors (3 "cannot find module", 2
cascading "implicit any"); suppressed with `@ts-expect-error` at each site pending a
real fix. The 6th error (`vite.config.ts` `maxParallelFileOps`) is unrelated.

## To-Do
- [x] CI workflow + deploy gate
- [x] Contract test
- [x] `@eslint/js`, ignore generated code
- [x] Clear 87 lint errors (see DOCS/lint-fixes.md)
- [ ] Root-cause `./$houdini` route type gap (see above); 1 unrelated `vite.config.ts` error
- [ ] Make lint + types blocking
- [ ] Branch protection
- [x] Deploy: no PR trigger, `master` ref only
- [x] Commit trailer check
- [ ] Secret scan + workflow lint
- [ ] Fork PR approval for self-hosted runner
