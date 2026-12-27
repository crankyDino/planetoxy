/// <reference types="bun" />
import { describe, expect, test } from "bun:test";
import { parseEmail } from "./email.validation";
import examples from "./testdata/email-contract.json";

// moonbase holds an identical copy: application/routes/testdata/email-contract.json
describe("moonbase contract", () => {
    test.each(examples)("$kind request is sent unchanged", (example) => {
        expect(parseEmail(example) as unknown).toEqual(example);
    });
});
