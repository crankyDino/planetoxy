/** Reads the request body as text. Returns null when it exceeds maxBytes. */
export async function readBody(request: Request, maxBytes: number): Promise<string | null> {
    if (!request.body) {
        return "";
    }

    const _decoder = new TextDecoder();
    let _size = 0;
    let _text = "";

    for await (const chunk of request.body) {
        _size += chunk.byteLength;

        if (_size > maxBytes) {
            return null;
        }
        _text += _decoder.decode(chunk, { stream: true });
    }

    return _text + _decoder.decode();
}
