export interface PasswordRule {
  id: "length" | "special" | "numbers";
  ok: boolean;
}

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MIN_NUMBERS = 3;

export function checkPassword(password: string): PasswordRule[] {
  return [
    { id: "length", ok: password.length >= PASSWORD_MIN_LENGTH },
    { id: "special", ok: /[^A-Za-z0-9]/.test(password) },
    {
      id: "numbers",
      ok: (password.match(/\d/g) ?? []).length >= PASSWORD_MIN_NUMBERS,
    },
  ];
}

export const passwordOk = (password: string): boolean =>
  checkPassword(password).every((r) => r.ok);
