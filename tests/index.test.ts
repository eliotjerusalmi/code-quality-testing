import { describe, expect, it } from "vitest";
import { sayHello } from "../src";
import { ERROR_MESSAGES } from "../src/assets/error-messages";

describe("Hello to Bob", () => {
  it("returns 'Hello, Bob!' when sayHello is called with 'Bob'", () => {
    const result = sayHello("Bob");
    expect(result).toBe("Hello BOB");
  });

  it("returns a string", () => {
    expect(sayHello("Bob")).toBeTypeOf("string");
  });

  it("returns a truthy (non-empty) value", () => {
    expect(sayHello("Bob")).toBeTruthy();
  });

  it("contains the uppercased name, not the original one", () => {
    const result = sayHello("Bob");
    expect(result).toContain("BOB");
    expect(result).not.toContain("Bob");
  });

  it("does not throw when given a string", () => {
    expect(() => sayHello("Bob")).not.toThrow();
  });

  it("works with an empty string", () => {
    expect(sayHello("")).toBe("Hello ");
  });

  it("throws an error matching a pattern for a non-string", () => {
    expect(() => sayHello(42)).toThrow(/string/);
  });
});

it.each([
  [12, "a number"],
  [null, "this is a null"],
  [undefined, "undefined value"],
  [{ name: "test one" }, "object passed"],
  [["bob", "mary"], "array"],
])(
  `throws error: %s, %s. Error message: ${ERROR_MESSAGES.stringError}`,
  (input: unknown, _description: string) => {
    expect(() => sayHello(input as string)).toThrow(ERROR_MESSAGES.stringError);
  },
);
