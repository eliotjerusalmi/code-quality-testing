import { describe, expect, it } from "vitest";
import { sayHello } from "../src";
import { ERROR_MESSAGES } from "../src/assets/error-messages";
import { createUser, findUserByEmail } from "../src/users";

const alice = { avatar: "alice.png", email: "alice@example.com", name: "Alice" };
const bob = { avatar: "bob.png", email: "bob@example.com", name: "Bob" };
const users = [alice, bob];

describe("matchers", () => {
  it("toBe: compares primitive values strictly", () => {
    expect(sayHello("alice")).toBe("Hello ALICE");
  });

  it("toEqual: compares object contents, not references", () => {
    expect(createUser(alice)).toEqual({
      avatar: "alice.png",
      email: "alice@example.com",
      name: "Alice",
    });
  });

  it("toThrow: checks that a function throws the expected error", () => {
    expect(() => sayHello(123)).toThrow(ERROR_MESSAGES.stringError);
  });

  it("toMatchObject: checks only a subset of the properties", () => {
    expect(createUser(bob)).toMatchObject({ name: "Bob" });
  });

  it("toBeNull: returns null when no user has that email", () => {
    expect(findUserByEmail(users, "nobody@example.com")).toBeNull();
  });

  it("toHaveProperty: checks that a key exists (and optionally its value)", () => {
    const user = createUser(alice);
    expect(user).toHaveProperty("email");
    expect(user).toHaveProperty("name", "Alice");
  });

  it("toHaveLength: checks the length of an array or a string", () => {
    expect(users).toHaveLength(2);
    expect(sayHello("bob")).toHaveLength(9); // "Hello BOB"
  });

  it("toContain: checks an item in an array or a substring in a string", () => {
    expect(users).toContain(alice);
    expect(sayHello("bob")).toContain("BOB");
  });
});
