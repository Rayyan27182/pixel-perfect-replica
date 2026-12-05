export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** UK mobile or landline: 07xxx xxxxxx, 01/02/03 numbers, or +44 equivalents. */
export function isValidUkPhone(raw: string): boolean {
  const p = raw.replace(/[\s()-]/g, "").replace(/^\+44/, "0").replace(/^0044/, "0");
  return /^0[1237]\d{9}$/.test(p);
}

export const POSTCODE_RE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

/** True when the email's domain can receive mail (has MX records). */
export async function emailDomainExists(email: string): Promise<boolean> {
  const domain = email.split("@")[1] ?? "";
  try {
    const r = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=MX`);
    const j = await r.json();
    return j.Status === 0 && Array.isArray(j.Answer) && j.Answer.length > 0;
  } catch {
    return true; // don't block sign-up if the lookup service is down
  }
}

/** True when the UK postcode is a real, current postcode. */
export async function postcodeExists(postcode: string): Promise<boolean> {
  try {
    const r = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(postcode.trim())}/validate`);
    const j = await r.json();
    return j.result === true;
  } catch {
    return true;
  }
}
