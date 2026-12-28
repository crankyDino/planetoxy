# Request CV Dialog

## Objective
"Request CV" button opens dialog like "Let's chat".

## Implementation
- Reuse `ContactDialog`, `variant` prop: `chat` (default) | `cv`.
- `cv`: no reason chips, required `Company name`, message field labelled `Reason`.
- Subject: `cv-request - <company>`. Body: company + reason.
- Per-variant element ids (two dialogs on one page).
- Validation: every field group must pass, not just last.

## To-Do
- [x] Dialog variant + button wiring
- [x] Email subject/body for `cv`
- [x] Validate all groups
- [x] Verify build + rendered markup
- [ ] Manual browser test
