'use client';

import { useId, useRef, useState, type FormEvent } from 'react';
import { enquiryText, INTERESTS, LIMITS, parseEnquiry, type Enquiry, type FieldErrors } from '@/lib/enquiry';
import { COMPANY } from '@/lib/site';

type State =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent' }
  | { kind: 'fallback'; mailto: string }
  | { kind: 'error'; message: string };

function mailtoFor(e: Enquiry): string {
  const subject = `Project enquiry — ${e.interest}`;
  return `mailto:${COMPANY.enquiryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(enquiryText(e))}`;
}

export function EnquiryForm({ initialInterest }: { initialInterest?: string }) {
  const uid = useId();
  const startedAt = useRef(Date.now());
  const [state, setState] = useState<State>({ kind: 'idle' });
  const [errors, setErrors] = useState<FieldErrors>({});
  const preset = INTERESTS.find((i) => i === initialInterest) ?? INTERESTS[0];

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const values = Object.fromEntries(fd.entries());
    const parsed = parseEnquiry(values);

    if (!parsed.ok) {
      setErrors(parsed.errors);
      const first = Object.keys(parsed.errors)[0];
      if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    setState({ kind: 'sending' });

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...parsed.data, website: values.website ?? '', elapsed: Date.now() - startedAt.current }),
      });
      if (res.ok) return setState({ kind: 'sent' });
      if (res.status === 422) {
        const body = (await res.json().catch(() => ({}))) as { fields?: FieldErrors };
        setErrors(body.fields ?? {});
        return setState({ kind: 'idle' });
      }
      if (res.status === 429) {
        return setState({ kind: 'error', message: 'Too many attempts from this connection. Please try again in a few minutes, or email us directly.' });
      }
      // Delivery is unavailable: hand the message to the visitor's own mail app instead of losing it.
      setState({ kind: 'fallback', mailto: mailtoFor(parsed.data) });
    } catch {
      setState({ kind: 'fallback', mailto: mailtoFor(parsed.data) });
    }
  }

  if (state.kind === 'sent') {
    return (
      <div className="note note--ok" role="status">
        <h2 className="h3">Received. Thank you.</h2>
        <p>Your enquiry is with us. We’ll reply to the email address you gave.</p>
      </div>
    );
  }

  if (state.kind === 'fallback') {
    return (
      <div className="note" role="status">
        <h2 className="h3">One more step</h2>
        <p>
          We couldn’t send this from the website just now. Your message is ready to go from your own mail app — nothing you
          typed has been lost.
        </p>
        <a className="btn" href={state.mailto}>
          Open in mail app <span className="arr" aria-hidden="true">→</span>
        </a>
        <p className="muted">
          Or write to <a href={`mailto:${COMPANY.enquiryEmail}`}>{COMPANY.enquiryEmail}</a>.
        </p>
      </div>
    );
  }

  const err = (k: keyof FieldErrors) =>
    errors[k] ? (
      <span className="err" id={`${uid}-${k}-err`}>
        {errors[k]}
      </span>
    ) : null;
  const aria = (k: keyof FieldErrors) => ({
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `${uid}-${k}-err` : undefined,
  });

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <fieldset className="field">
        <legend>What is this about?</legend>
        <div className="choices">
          {INTERESTS.map((i) => (
            <label key={i}>
              <input type="radio" name="interest" value={i} defaultChecked={i === preset} />
              {i}
            </label>
          ))}
        </div>
        {err('interest')}
      </fieldset>

      <div className="field-row">
        <div className="field">
          <label htmlFor={`${uid}-name`}>Your name</label>
          <input id={`${uid}-name`} name="name" type="text" autoComplete="name" maxLength={LIMITS.name} required {...aria('name')} />
          {err('name')}
        </div>
        <div className="field">
          <label htmlFor={`${uid}-email`}>Email</label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={LIMITS.email}
            required
            {...aria('email')}
          />
          {err('email')}
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor={`${uid}-company`}>Company (optional)</label>
          <input id={`${uid}-company`} name="company" type="text" autoComplete="organization" maxLength={LIMITS.company} />
        </div>
        <div className="field">
          <label htmlFor={`${uid}-phone`}>Phone (optional)</label>
          <input id={`${uid}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={LIMITS.phone} {...aria('phone')} />
          {err('phone')}
        </div>
      </div>

      <div className="field">
        <label htmlFor={`${uid}-message`}>What are you building?</label>
        <textarea id={`${uid}-message`} name="message" maxLength={LIMITS.message} required {...aria('message')} />
        {err('message')}
      </div>

      {/* Honeypot: hidden from people, irresistible to form-filling bots. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Leave this empty</label>
        <input id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {state.kind === 'error' ? (
        <p className="err" role="alert">
          {state.message}
        </p>
      ) : null}

      <div className="cta-row" style={{ alignItems: 'center' }}>
        <button type="submit" className="btn" disabled={state.kind === 'sending'}>
          {state.kind === 'sending' ? 'Sending…' : 'Send enquiry'} <span className="arr" aria-hidden="true">→</span>
        </button>
        <p className="muted" style={{ fontSize: '0.9rem', maxWidth: '36ch' }}>
          Used only to reply to you. See our <a href="/privacy">privacy note</a>.
        </p>
      </div>
    </form>
  );
}
