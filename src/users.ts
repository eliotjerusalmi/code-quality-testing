export type User = {
  avatar: string;
  email: string;
  name: string;
};

export function createUser(input: User) {
  return {
    avatar: input.avatar,
    email: input.email,
    name: input.name,
  };
}

export function findUserByEmail(users: User[], email: string): User | null {
  return users.find((user) => user.email === email) ?? null;
}
