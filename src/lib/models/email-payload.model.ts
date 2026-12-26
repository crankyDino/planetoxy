export interface IEmail {
    kind: "chat" | "cv",
    firstname: string,
    lastname: string,
    email: string,
    company: string,
    reasons: Array<string>,
    message: string
}
