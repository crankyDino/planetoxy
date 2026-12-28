# CI

## Objective
Test every PR; no deploy if tests fail.

## Implementation
- `ci.yml`: GitHub-hosted, no secrets, dummy env. PRs, non-master pushes, called by deploy.
- Blocking: tests, build. Report only: lint, type check.
- Deploy workflow: master + manual only. PR code never on self-hosted runner.
- Contract fixture `email-contract.json`, identical copy in moonbase.

## To-Do
- [x] CI workflow + deploy gate
- [x] Contract test
- [x] `@eslint/js`, ignore generated code
- [ ] Clear 87 lint errors
- [ ] Clear 7 type errors
- [ ] Make lint + types blocking
- [ ] Branch protection
