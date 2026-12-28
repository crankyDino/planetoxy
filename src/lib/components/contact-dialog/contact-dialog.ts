import type { IEmail } from "#lib/models/email-payload.model.js";
import { get, writable } from "svelte/store";
import { resetForm, validateForm } from "#lib/handlers/form.handler/form.handler.js";
import { dialogState } from "#lib/handlers/dialog.handler/dialog.handler.js";
import { EMAIL_LIMITS } from "#lib/shared/email-limits.js";
import { PUBLIC_EMAILTO } from "$app/env/public";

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
<<<<<<< HEAD

    const res = await fetch('/api/email', {
      method: 'POST',
      body: JSON.stringify(payload),
      headers: { 'Content-Type': 'application/json' }
    });

    const { status } = await res.json();
    console.log(status);

    if (status !== 200) {
      console.warn("Failed to send email");

      return;
    }

    dialogState().close(dialog, form);
  })
}

/**
 * 
 * @param {HTMLFormElement}form 
 * @returns 
 */
function buildEmail(form: HTMLFormElement): { err: string | null; payload: IEmail | null } {
  const controls = Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input,textarea"));
  let fullname: IFullname = { firstname: "", lastname: "" };
  let contacts: IContact = { email: `${PUBLIC_EMAILTO}`, fullname: { firstname: "you", lastname: "yourself" } };
  let payload: IEmail = { contacts: [], message: "", subject: "", template: "" };
  let email: string = "";

  if (!controls) {
    return { err: "No controls found", payload: null };
  }

  controls.forEach((control) => {
    if (!control.labels) {
      return;
    }
=======
  })
}

function buildEmail(form: HTMLFormElement, variant: TContactVariant): IEmail {
  const _data = new FormData(form);

  function field(name: string): string {
    return toPlainText(String(_data.get(name) ?? ""));
  }
>>>>>>> 5e6058575e3294957051e4744aaf01e051f176a8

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
<<<<<<< HEAD

function buildTemplate(name: string, email: string, message: string, reasons?: string): string {
      return `
    <h1 style="color: white; margin: auto">
      <strong>${name}</strong> wants to contact you.
    </h1>

    <div style="color: white; margin: auto" class="content">
      <h4 style="color: #f16a24; font-size: 22px; margin: auto">Details</h4>
      <ul style="list-style: none; margin: auto">
        <li style="color: white; font-size: 16px">> Name : ${name}</li>
        <li style="color: white; font-size: 16px; text-decoration: none">
          > E-mail :
          <span style="color: #f16a24; text-decoration: none">${email}</span>
        </li>
        <li style="color: white; font-size: 16px">> Date Sent : ${new Date().toUTCString()}</li>
      </ul>
    </div>

    <div style="color: white; margin: auto" class="content">
      <h4 style="color: #f16a24; font-size: 22px; margin: auto">Subject</h4>
      <p style="color: white; font-size: 16px; margin: auto">${reasons}</p>
    </div>

    <div style="color: white; margin: auto" class="content">
      <h4 style="color: #f16a24; font-size: 22px; margin: auto">Message</h4>
      <p style="color: white; font-size: 16px; margin: auto">${message}</p>
    </div>

    <button
      style="
        padding: 0.8%;
        background-color: #f16a24;
        border: none;
        border-radius: 2px;
        margin: auto;
      "
    >
      <a
        style="
          text-decoration: none;
          font-size: 14px;
          letter-spacing: 1.6px;
          font-weight: bold;
          color: white;
        "
        href="mailto:${email}?subject=Re: ${reasons}"
      >
        Reply
      </a>
    </button>`
    }
=======
>>>>>>> 5e6058575e3294957051e4744aaf01e051f176a8
