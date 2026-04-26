import dns from "dns/promises";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type EmailCheck =
  | { valid: true }
  | { valid: false; reason: string };

export async function checkEmail(raw: unknown): Promise<EmailCheck> {
  if (typeof raw !== "string" || !EMAIL_RE.test(raw)) {
    return { valid: false, reason: "Enter a valid email address." };
  }
  const domain = raw.split("@")[1];
  try {
    const records = await dns.resolveMx(domain);
    if (records.length === 0) {
      return { valid: false, reason: "That email domain can't receive mail." };
    }
    return { valid: true };
  } catch {
    return { valid: false, reason: "That email domain doesn't exist." };
  }
}
