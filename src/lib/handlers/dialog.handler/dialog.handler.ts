import { resetForm } from "../form.handler/form.handler";

export type TDialogState = "open" | "closed"

export function dialogState() {
    return {
        open,
        close,
    }
}

function open(dialog: HTMLDialogElement) {
    if (!dialog) {
        return;
    }
    dialog.showModal();
}

function close(dialog: HTMLDialogElement, form?: HTMLFormElement) {
    if (!dialog) {
        return;
    }
    dialog.close();

    if (!form) {
        return
    }
    resetForm(form);
}

