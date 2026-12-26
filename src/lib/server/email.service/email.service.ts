import type { IEmail } from "../../models/email-payload.model.js";
import { MOONBASE_API_KEY, MOONBASE_URL } from "$app/env/private";

export async function sendEmail(content: IEmail): Promise<Response> {
    const _url = `${MOONBASE_URL}/communication/send`;

    return fetch(_url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${MOONBASE_API_KEY}`,
        },
        body: JSON.stringify(content),
    });
}
