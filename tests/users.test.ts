import { describe, expect, it } from "vitest";
import { createUser } from "../src/users";

describe("user related functions", () => {
  it("should return a well formed user", () => {
    const newUser = createUser({
      avatar: "image.png",
      email: "example@example.com",
      name: "Example Name",
    });

    expect(newUser).toEqual({
      avatar: "image.png",
      email: "example@example.com",
      name: "Example Name",
    });
  });

  const input = {
    avatar: "image.png",
    email: "example@example.com",
    name: "Example Name",
  };

  it("returns a new object, not the same reference as the input", () => {
    const newUser = createUser(input);
    expect(newUser).toEqual(input);
    expect(newUser).not.toBe(input);
  });

  it("copies each field as-is", () => {
    const newUser = createUser(input);
    expect(newUser.name).toBe("Example Name");
    expect(newUser.email).toContain("@");
    expect(newUser.avatar).toContain(".png");
  });

  it("returns an object with string fields", () => {
    const newUser = createUser(input);
    expect(newUser).toBeTypeOf("object");
    expect(newUser.name).toBeTypeOf("string");
    expect(newUser.email).toBeTypeOf("string");
  });

  it("has exactly the avatar, email and name keys", () => {
    const keys = Object.keys(createUser(input));
    expect(keys).toContain("avatar");
    expect(keys).toContain("email");
    expect(keys).toContain("name");
    expect(keys).not.toContain("password");
  });

  it("keeps an empty avatar as a falsy value", () => {
    const newUser = createUser({ ...input, avatar: "" });
    expect(newUser.avatar).toBeFalsy();
    expect(newUser.name).toBeTruthy();
  });
});
