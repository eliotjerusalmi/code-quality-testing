import { ERROR_MESSAGES } from "./assets/error-messages.js";

export function sayHello(name) {
    if (typeof name !== "string") {
        throw new Error(ERROR_MESSAGES.NAME_MUST_BE_STRING);
    }
    return `Hello ${name.toUpperCase()}`;
}
