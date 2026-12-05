export type Strength = { score: 0 | 1 | 2 | 3 | 4; label: string; ok: boolean };

/** Scores a password 0–4. Accepted when at least 8 chars and score >= 3 ("Good"). */
export function passwordStrength(pw: string): Strength {
  let s = 0;
  if (pw.length >= 8) s++;
  if (pw.length >= 12) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  if (pw.length < 8) s = Math.min(s, 1);
  const score = Math.min(4, s) as Strength["score"];
  const label = ["Very weak", "Weak", "Fair", "Good", "Strong"][score]!;
  return { score, label, ok: pw.length >= 8 && score >= 3 };
}
