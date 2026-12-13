export type PasswordRequirement = {
  id: string;
  label: string;
  test: (password: string) => boolean;
};

const count = (password: string, pattern: RegExp) => password.match(pattern)?.length ?? 0;

export const PASSWORD_REQUIREMENTS: PasswordRequirement[] = [
  { id: "length", label: "At least 16 characters", test: (pw) => pw.length >= 16 },
  { id: "uppercase", label: "At least 5 uppercase letters", test: (pw) => count(pw, /[A-Z]/g) >= 5 },
  { id: "lowercase", label: "At least 2 lowercase letters", test: (pw) => count(pw, /[a-z]/g) >= 2 },
  { id: "dashes", label: "At least 3 dashes (-)", test: (pw) => count(pw, /-/g) >= 3 },
  { id: "numbers", label: "At least 2 numbers", test: (pw) => count(pw, /[0-9]/g) >= 2 },
  {
    id: "special",
    label: "At least 3 other special characters",
    test: (pw) => count(pw, /[^A-Za-z0-9\s-]/g) >= 3,
  },
];

export type Strength = {
  score: 0 | 1 | 2 | 3 | 4;
  label: "Weak" | "Moderate" | "Strong" | "Very Strong" | "Military Grade";
  ok: boolean;
  unmet: PasswordRequirement[];
};

export function passwordStrength(password: string): Strength {
  const unmet = PASSWORD_REQUIREMENTS.filter((requirement) => !requirement.test(password));
  const met = PASSWORD_REQUIREMENTS.length - unmet.length;
  const score = Math.min(4, Math.floor((met * 4) / PASSWORD_REQUIREMENTS.length)) as Strength["score"];
  const label = ["Weak", "Moderate", "Strong", "Very Strong", "Military Grade"][score]! as Strength["label"];
  return { score, label, ok: unmet.length === 0, unmet };
}
