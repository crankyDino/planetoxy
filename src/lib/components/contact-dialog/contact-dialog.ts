import type { IEmail } from "#lib/models/email-payload.model.js";
import { get, writable } from "svelte/store";
import { resetForm, validateForm } from "#lib/handlers/form.handler/form.handler.js";
import { dialogState } from "#lib/handlers/dialog.handler/dialog.handler.js";
import { EMAIL_LIMITS } from "#lib/shared/email-limits.js";

function initChips() {
  const { subscribe, set, update } = writable(new Map<number, string>())
  let _nextId = 0;

  return {
    subscribe,
    createChip: (reason: string): boolean => {
      const _reason = toPlainText(reason);
      if (!_reason || _reason.length > EMAIL_LIMITS.reason || get({ subscribe }).size >= EMAIL_LIMITS.reasonCount) {
        return false;
      }
      update((c) => c.set(++_nextId, _reason));
      return true;
    },
    deleteChip: (id: number) => update((c) => { c.delete(id); return c }),
    popChip: () => update((c) => { c.delete(Array.from(c.keys()).pop()!); return c }),
    clear: () => set(new Map<number, string>())
  }
}
export const chips = initChips();

function toPlainText(value: string): string {
  return value.replaceAll("\t", " ").trim();
}

export function reset(form: HTMLFormElement): void {
  if (!form) {
    return;
  }
  resetForm(form);
  chips.clear();
}

export type TContactVariant = IEmail["kind"];

export function bindSubmit(form: HTMLFormElement, dialog: HTMLDialogElement, variant: TContactVariant): void {
  let _sending = false;

  validateForm(form, async (isValid) => {
    if (!isValid || _sending) { return; }
    const _payload = buildEmail(form, variant);

    _sending = true;
    try {
      const res = await fetch('/api/email', {
        method: 'POST',
        body: JSON.stringify(_payload),
        headers: { 'Content-Type': 'application/json' }
      });

      const { status } = await res.json();
      console.log(status);

      if (status !== 200) {
        console.warn("Failed to send email");

        return;
      }

      dialogState().close(dialog, form);
    } finally {
      _sending = false;
    }
  })
}

function buildEmail(form: HTMLFormElement, variant: TContactVariant): IEmail {
  const _data = new FormData(form);

  function field(name: string): string {
    return toPlainText(String(_data.get(name) ?? ""));
  }

  return {
    kind: variant,
    firstname: field("Firstname"),
    lastname: field("Lastname"),
    email: field("email"),
    company: variant === "cv" ? field("Company") : "",
    reasons: variant === "cv" ? [] : Array.from(get(chips).values()),
    message: field("message"),
  };
}
