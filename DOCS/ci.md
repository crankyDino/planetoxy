# CI

## Objective
Test every PR; no deploy if tests fail.

## Implementation
- `ci.yml`: GitHub-hosted, no secrets, dummy env. PRs, non-master pushes, called by deploy.
- Blocking: tests, build. Report only: lint, type check.
- Deploy workflow: master + manual only. PR code never on self-hosted runner.
- Contract fixture `email-contract.json`, identical copy in moonbase.
- Commit hygiene job: blocks on AI attribution trailers (Co-Authored-By/Generated-with) in commit range.

## To-Do
- [x] CI workflow + deploy gate
- [x] Contract test
- [x] `@eslint/js`, ignore generated code
- [x] Clear 87 lint errors (see DOCS/lint-fixes.md)
- [ ] Clear 7 type errors (now 1 — `vite.config.ts` `maxParallelFileOps`)
- [ ] Make lint + types blocking
- [ ] Branch protection
- [x] Deploy: no PR trigger, `master` ref only
- [x] Commit trailer check
- [ ] Secret scan + workflow lint
- [ ] Fork PR approval for self-hosted runner
