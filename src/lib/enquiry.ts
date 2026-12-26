/**
 * Enquiry validation shared by the browser form and the Node API route.
 * The server never trusts the client's copy of these checks; it runs them again.
 */

export const INTERESTS = [
  'Hardware design & embedded engineering',
  'AI agents for sales & operations',
  'Complete product development',
  'Electronics Agent Kit',
  'Something else',
] as const;

export type Interest = (typeof INTERESTS)[number];

export interface Enquiry {
  name: string;
  email: string;
  company: string;
  phone: string;
  interest: Interest;
  message: string;
}

export type FieldErrors = Partial<Record<keyof Enquiry, string>>;

export const LIMITS = { name: 100, email: 254, company: 120, phone: 30, message: 4000 } as const;

const EMAIL = /^[^\s@<>()[\],;:"\\]+@[^\s@<>()[\],;:"\\]+\.[^\s@<>()[\],;:"\\]{2,}$/;
const PHONE = /^[+()\-.\s\d]{6,30}$/;

/** Collapse control characters so a value can never break out of a mail header. */
export function singleLine(value: unknown, max: number): string {
  if (typeof value !== 'string') return '';
  // eslint-disable-next-line no-control-regex
  return value.replace(/[\u0000-\u001F\u007F\u2028\u2029]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
}

export function multiLine(value: unknown, max: number): string {
  if (typeof value !== 'string') return '';
  // eslint-disable-next-line no-control-regex
  return value.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000B-\u001F\u007F]+/g, '').trim().slice(0, max);
}

export function parseEnquiry(input: unknown): { ok: true; data: Enquiry } | { ok: false; errors: FieldErrors } {
  const raw = (typeof input === 'object' && input !== null ? input : {}) as Record<string, unknown>;
  const errors: FieldErrors = {};

  const name = singleLine(raw.name, LIMITS.name);
  const email = singleLine(raw.email, LIMITS.email).toLowerCase();
  const company = singleLine(raw.company, LIMITS.company);
  const phone = singleLine(raw.phone, LIMITS.phone);
  const message = multiLine(raw.message, LIMITS.message);
  const interest = INTERESTS.find((i) => i === raw.interest);

  if (name.length < 2) errors.name = 'Please tell us your name.';
  if (!EMAIL.test(email)) errors.email = 'Enter a valid email address so we can reply.';
  if (phone && !PHONE.test(phone)) errors.phone = 'Use digits, spaces and + only.';
  if (!interest) errors.interest = 'Choose the closest option.';
  if (message.length < 20) errors.message = 'A sentence or two about the project helps us reply usefully.';

  if (Object.keys(errors).length > 0 || !interest) return { ok: false, errors };
  return { ok: true, data: { name, email, company, phone, interest, message } };
}

/** Plain-text body used for both the delivered email and the mailto fallback. */
export function enquiryText(e: Enquiry): string {
  return [
    `Interest: ${e.interest}`,
    `Name: ${e.name}`,
    `Company: ${e.company || '—'}`,
    `Email: ${e.email}`,
    `Phone: ${e.phone || '—'}`,
    '',
    e.message,
  ].join('\n');
}
