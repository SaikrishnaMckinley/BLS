import { randomBytes } from "node:crypto";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/** Human-friendly, unambiguous reference such as `DEMO-GIFT-7K4Q9M`. */
export function createReference(prefix: "GIFT" | "RSVP"): string {
  const bytes = randomBytes(6);
  let out = "";
  for (const b of bytes) out += ALPHABET[b % ALPHABET.length];
  return `DEMO-${prefix}-${out}`;
}
