/** In-memory sliding window limiter. */
export function createRateLimiter(limit: number, windowMs: number) {
    const _hits = new Map<string, Array<number>>();

    function prune(now: number): void {
        for (const [key, times] of _hits) {
            const _recent = times.filter((time) => now - time < windowMs);

            if (_recent.length === 0) {
                _hits.delete(key);
            } else {
                _hits.set(key, _recent);
            }
        }
    }

    function isAllowed(key: string, now: number = Date.now()): boolean {
        prune(now);
        const _times = _hits.get(key) ?? [];

        if (_times.length >= limit) {
            return false;
        }
        _hits.set(key, [..._times, now]);

        return true;
    }

    function size(): number {
        return _hits.size;
    }

    return { isAllowed, size };
}
