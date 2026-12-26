/// <reference types="bun" />
import { describe, expect, test } from "bun:test";
import { createRateLimiter } from "./rate-limit";

describe("createRateLimiter", () => {
    test("blocks over the limit per key", () => {
        const _limiter = createRateLimiter(5, 1000);

        for (let hit = 0; hit < 5; hit++) {
            expect(_limiter.isAllowed("a", 0)).toBe(true);
        }
        expect(_limiter.isAllowed("a", 999)).toBe(false);
        expect(_limiter.isAllowed("b", 999)).toBe(true);
    });

    test("allows again after the window, blocked hits not counted", () => {
        const _limiter = createRateLimiter(1, 1000);

        expect(_limiter.isAllowed("a", 0)).toBe(true);
        expect(_limiter.isAllowed("a", 500)).toBe(false);
        expect(_limiter.isAllowed("a", 1000)).toBe(true);
    });

    test("prunes expired keys", () => {
        const _limiter = createRateLimiter(1, 1000);

        _limiter.isAllowed("a", 0);
        _limiter.isAllowed("b", 0);
        _limiter.isAllowed("c", 2000);

        expect(_limiter.size()).toBe(1);
    });
});
