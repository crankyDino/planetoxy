import { sendEmail } from "#lib/server/email.service/email.service.js";
import { parseEmail } from "#lib/server/email.service/email.validation.js";
import { readBody } from "#lib/server/email.service/read-body.js";
import { createRateLimiter } from "#lib/server/rate-limit/rate-limit.js";

const MAX_BODY_BYTES = 16 * 1024;
const limiter = createRateLimiter(5, 10 * 60 * 1000);

export async function POST({ request, getClientAddress }): Promise<Response> {
    if (!limiter.isAllowed(getClientAddress())) {
        return reply(429);
    }

    const _body = await readBody(request, MAX_BODY_BYTES);
    const _email = _body === null ? null : parseEmail(parseJson(_body));

    if (!_email) {
        return reply(400);
    }

    return reply(await forward(_email));
}

function parseJson(text: string): unknown {
    try {
        return JSON.parse(text);
    } catch {
        return null;
    }
}

async function forward(email: Parameters<typeof sendEmail>[0]): Promise<number> {
    try {
        const { status } = await sendEmail(email);

        if (status === 200 || status === 400) {
            return status;
        }
        console.error(`moonbase responded ${status}`);
    } catch (error) {
        console.error(error);
    }

    return 500;
}

function reply(status: number): Response {
    return Response.json({ status }, { status });
}
