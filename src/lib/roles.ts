export const roles = ["admin", "teacher", "student", "parent"] as const;

export type Role = (typeof roles)[number];

export function isRole(value: string): value is Role {
  return roles.includes(value as Role);
}
