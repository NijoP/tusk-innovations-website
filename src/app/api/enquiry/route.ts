import { NextResponse, type NextRequest } from 'next/server';
import { enquiryText, parseEnquiry, singleLine } from '@/lib/enquiry';
import { COMPANY, SITE_URL } from '@/lib/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BODY_BYTES = 16 * 1024;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 2500;

/**
 * Best-effort limiter. Serverless instances do not share memory, so this slows
 * a single abusive client rather than guaranteeing a global ceiling. Pair it
 * with the platform firewall for hard limits.
 */
const hits = new Map<string, number[]>();

function limited(key: string, now: number): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return false;
}

function clientKey(req: NextRequest): string {
  const fwd = req.headers.get('x-forwarded-for');
  return (fwd?.split(',')[0] ?? req.headers.get('x-real-ip') ?? 'unknown').trim().slice(0, 64);
}

/** Only accept posts that come from our own pages. */
function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return false;
  let host: string;
  try {
    host = new URL(origin).host;
  } catch {
    return false;
  }
  const allowed = new Set([new URL(SITE_URL).host, req.headers.get('host') ?? '']);
  if (process.env.VERCEL_URL) allowed.add(process.env.VERCEL_URL);
  return allowed.has(host);
}

function json(body: Record<string, unknown>, status: number, extra?: Record<string, string>) {
  return NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store', ...extra } });
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return json({ error: 'forbidden' }, 403);
  if (!req.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    return json({ error: 'unsupported_media_type' }, 415);
  }

  const raw = await req.text();
  if (Buffer.byteLength(raw, 'utf8') > MAX_BODY_BYTES) return json({ error: 'payload_too_large' }, 413);

  let payload: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) throw new Error('shape');
    payload = parsed as Record<string, unknown>;
  } catch {
    return json({ error: 'invalid_json' }, 400);
  }

  // Bots fill the hidden field or submit instantly. Answer as if it worked.
  const elapsed = typeof payload.elapsed === 'number' ? payload.elapsed : 0;
  if (singleLine(payload.website, 200) !== '' || elapsed < MIN_FILL_MS) return json({ ok: true }, 200);

  const result = parseEnquiry(payload);
  if (!result.ok) return json({ error: 'invalid', fields: result.errors }, 422);

  if (limited(clientKey(req), Date.now())) {
    return json({ error: 'rate_limited' }, 429, { 'Retry-After': String(WINDOW_MS / 1000) });
  }

  const apiKey = process.env.RESEND_API_KEY;
  // Enquiries always go to the company inbox; the env vars exist only to override it.
  const to = process.env.ENQUIRY_TO || COMPANY.enquiryEmail;
  const from = process.env.ENQUIRY_FROM || 'Tusk Website <enquiries@tuskinnovations.in>';
  if (!apiKey) {
    // Delivery is not configured: tell the client to use the mail-client fallback.
    return json({ error: 'delivery_unavailable' }, 503);
  }

  const e = result.data;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: e.email,
        subject: `Website enquiry — ${e.interest} — ${e.company || e.name}`,
        text: enquiryText(e),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error('enquiry delivery failed', res.status);
      return json({ error: 'delivery_unavailable' }, 502);
    }
  } catch (err) {
    console.error('enquiry delivery error', err instanceof Error ? err.name : 'unknown');
    return json({ error: 'delivery_unavailable' }, 502);
  }

  return json({ ok: true }, 200);
}
