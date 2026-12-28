import { EMAIL_LIMITS } from "../../shared/email-limits.js";
import type { IEmail } from "../../models/email-payload.model.js";

const EMAIL_PATTERN = /^[^\s@<>(),;:"\[\]\\]+@[^\s@<>(),;:"\[\]\\]+$/;
const CONTROL_CHARS = /\p{Cc}/u;

/** Rebuilds the payload from known fields. Returns null on bad input. */
export function parseEmail(input: unknown): IEmail | null {
    if (typeof input !== "object" || input === null) {
        return null;
    }

    const _raw = input as Record<string, unknown>;

    if (_raw.kind !== "chat" && _raw.kind !== "cv") {
        return null;
    }

    const _firstname = parseText(_raw.firstname, 1, EMAIL_LIMITS.name);
    const _lastname = parseText(_raw.lastname, 1, EMAIL_LIMITS.name);
    const _email = parseText(_raw.email, 1, EMAIL_LIMITS.email);
    const _company = parseText(_raw.company, _raw.kind === "cv" ? 1 : 0, EMAIL_LIMITS.company);
    const _reasons = parseReasons(_raw.reasons);
    const _message = parseMessage(_raw.message);

    if (_firstname === null || _lastname === null || _email === null || _company === null) {
        return null;
    }

    if (_reasons === null || _message === null || !EMAIL_PATTERN.test(_email)) {
        return null;
    }

    return {
        kind: _raw.kind,
        firstname: _firstname,
        lastname: _lastname,
        email: _email,
        company: _company,
        reasons: _reasons,
        message: _message,
    };
}

function parseText(value: unknown, min: number, max: number): string | null {
    if (typeof value !== "string" || CONTROL_CHARS.test(value)) {
        return null;
    }

    const _text = value.trim();

    return _text.length >= min && _text.length <= max ? _text : null;
}

function parseReasons(value: unknown): Array<string> | null {
    if (!Array.isArray(value) || value.length > EMAIL_LIMITS.reasonCount) {
        return null;
    }

    const _reasons: Array<string> = [];

    for (const item of value) {
        const _reason = parseText(item, 1, EMAIL_LIMITS.reason);

        if (_reason === null) {
            return null;
        }
        _reasons.push(_reason);
    }

    return _reasons;
}

function parseMessage(value: unknown): string | null {
    if (typeof value !== "string") {
        return null;
    }

    const _message = value.replace(/\r\n?/g, "\n").trim();

    if (CONTROL_CHARS.test(_message.replaceAll("\n", ""))) {
        return null;
    }

    return _message.length >= 1 && _message.length <= EMAIL_LIMITS.message ? _message : null;
}
