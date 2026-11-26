import { describe, it, expect } from "vitest";
import { sayHello } from "../src";
import { ERROR_MESSAGES } from "../src/assets/error-messages";

describe("testing sayHello fn", () => {
    it("should return 'Hello BOB' when 'sayHello(bob)' fn is called", () => {
        const result = sayHello("bob");
        expect(result).toBe("Hello BOB");
    });
    it("should throw an error if I provide a number", () => {
        expect(() => sayHello(12)).toThrow(ERROR_MESSAGES.NAME_MUST_BE_STRING);
    });
    it("should throw an error when given an object", () => {
        expect(() => sayHello({ name: "bob" })).toThrow(
            ERROR_MESSAGES.NAME_MUST_BE_STRING
        );
    });
});
