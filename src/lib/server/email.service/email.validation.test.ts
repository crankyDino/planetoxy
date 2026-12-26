/// <reference types="bun" />
import { describe, expect, test } from "bun:test";
import { parseEmail } from "./email.validation";
import { readBody } from "./read-body";

const chat = {
    kind: "chat",
    firstname: "Bruce",
    lastname: "Wayne",
    email: "bruce@example.com",
    company: "",
    reasons: ["work"],
    message: "Hello",
};

describe("parseEmail", () => {
    test("accepts chat and cv", () => {
        expect(parseEmail(chat)).toEqual(chat as never);
        expect(parseEmail({ ...chat, kind: "cv", company: "Acme", reasons: [] })?.company).toBe("Acme");
    });

    test("drops unknown fields", () => {
        const _parsed = parseEmail({ ...chat, template: "<b>x</b>", contacts: [], subject: "x" });

        expect(_parsed).toEqual(chat as never);
    });

    test("trims and normalises newlines", () => {
        const _parsed = parseEmail({ ...chat, firstname: " Bruce ", message: "a\r\nb" });

        expect(_parsed?.firstname).toBe("Bruce");
        expect(_parsed?.message).toBe("a\nb");
    });

    test("accepts values at the limits", () => {
        const _input = {
            ...chat,
            firstname: "a".repeat(20),
            company: "a".repeat(50),
            reasons: Array(10).fill("a".repeat(40)),
            message: "a".repeat(240),
        };

        expect(parseEmail(_input)).not.toBeNull();
    });

    test.each([
        ["kind", "other"],
        ["firstname", ""],
        ["firstname", "a".repeat(21)],
        ["lastname", 5],
        ["lastname", "a\nb"],
        ["email", "Bruce <bruce@example.com>"],
        ["email", "a@example.com,b@example.com"],
        ["email", `${"a".repeat(250)}@x.co`],
        ["company", "a".repeat(51)],
        ["company", undefined],
        ["reasons", "work"],
        ["reasons", [""]],
        ["reasons", ["a".repeat(41)]],
        ["reasons", Array(11).fill("a")],
        ["message", "  "],
        ["message", "a\u0000b"],
        ["message", "a".repeat(241)],
    ])("rejects bad %s", (field, value) => {
        expect(parseEmail({ ...chat, [field]: value })).toBeNull();
    });

    test("requires company for cv", () => {
        expect(parseEmail({ ...chat, kind: "cv", company: " " })).toBeNull();
    });

    test("rejects non objects", () => {
        expect(parseEmail(null)).toBeNull();
        expect(parseEmail("x")).toBeNull();
        expect(parseEmail([])).toBeNull();
    });
});

describe("readBody", () => {
    function post(body: string): Request {
        return new Request("http://localhost", { method: "POST", body });
    }

    test("returns text within cap", async () => {
        expect(await readBody(post("héllo"), 16)).toBe("héllo");
    });

    test("returns null over cap", async () => {
        expect(await readBody(post("a".repeat(17)), 16)).toBeNull();
    });
});
