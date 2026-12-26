# Email Security

## Objective
Browser can't choose recipient, subject or HTML. `/api/email` forwards only validated fields to moonbase, authenticated.

## Implementation
- Contract: `POST ${MOONBASE_URL}/communication/send`, `Authorization: Bearer <MOONBASE_API_KEY>`, body `{kind, firstname, lastname, email, company, reasons, message}`.
- Moonbase builds recipient, subject, HTML.
- Limits shared by UI + server: `src/lib/shared/email-limits.ts`.
- `/api/email`: 16KB body cap, rebuild body from known fields, bad input 400.
- Rate limit: 5 per 10 min per client IP, 429, in memory (resets on restart, per instance).
- Response `{status}` = HTTP status. Moonbase non 200/400 reported as 500.
- Client IP: `ADDRESS_HEADER=x-forwarded-for`, `XFF_DEPTH=1`. Assumes one reverse proxy appending `X-Forwarded-For`. **Unverified.** Header missing = 500.
- `MOONBASE_API_KEY`: static private env, inlined at build. GitHub secret of same name needed.
- Deploy with updated moonbase; old and new contracts incompatible.

## To-Do
- [x] Dialog sends contract fields only
- [x] API route: auth, validation, rate limit
- [x] Workflow env
- [x] Tests
- [ ] Verify reverse proxy headers
- [ ] End-to-end test against moonbase
