/**
 * Contact form — stubbed endpoint.
 *
 * The form POSTs to /api/lead, which does not exist yet. A later prompt
 * will wire /api/lead through Firebase Hosting rewrites to a Cloud
 * Function that authenticates and forwards into SkyelineOS.
 *
 * Until then: the submit handler attempts the POST and, on any failure,
 * shows an honest error state with phone/email fallback. It must never
 * claim success for a lead that was not delivered.
 *
 * Voice register per /BRAND.md Page Voice Cheat Sheet: "Direct, calming.
 * Reduce anxiety." Field labels are spare; helper copy stays minimal.
 */

import { useState, type FormEvent } from 'react';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const BUDGETS = [
  'Under $1M',
  '$1M – $2M',
  '$2M – $3M',
  '$3M – $5M',
  '$5M+',
] as const;

const TIMELINES = [
  'Within 6 months',
  '6 – 12 months',
  '12 – 24 months',
  'Exploring',
] as const;

const LOT_STATES = [
  'I own the lot',
  'Under contract',
  'Still searching',
  'Tear-down / remodel',
] as const;

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
        return;
      }
      console.warn(`/api/lead returned ${response.status}; showing error state.`);
      setStatus('error');
    } catch (err) {
      console.warn('/api/lead network error; showing error state.', err);
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="border border-line p-10 md:p-14 bg-surface">
        <p className="font-sans text-xs uppercase text-muted" style={{ letterSpacing: 'var(--tracking-eyebrow)' }}>
          Received
        </p>
        <p className="font-display text-3xl mt-4">Thank you.</p>
        <p className="mt-4 text-muted max-w-md">
          We respond within one business day. If your project is time-sensitive,
          call us at 208-403-5905.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-8 text-sm uppercase tracking-[0.15em] text-foreground border-b border-gold pb-1 hover:text-gold transition-colors duration-200"
        >
          Send another
        </button>
      </div>
    );
  }

  const fieldClass =
    'w-full border-0 border-b border-line bg-transparent py-3 text-foreground placeholder:text-muted focus:border-gold focus:outline-none transition-colors duration-200';
  const labelClass = 'block font-sans text-xs uppercase text-muted mb-2';

  return (
    <form onSubmit={handleSubmit} className="space-y-8" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label htmlFor="name" className={labelClass} style={{ letterSpacing: 'var(--tracking-eyebrow)' }}>Name</label>
          <input id="name" name="name" type="text" required autoComplete="name" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass} style={{ letterSpacing: 'var(--tracking-eyebrow)' }}>Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass} style={{ letterSpacing: 'var(--tracking-eyebrow)' }}>Phone</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="budget" className={labelClass} style={{ letterSpacing: 'var(--tracking-eyebrow)' }}>Budget</label>
          <select id="budget" name="budget" required defaultValue="" className={fieldClass}>
            <option value="" disabled>Select…</option>
            {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="timeline" className={labelClass} style={{ letterSpacing: 'var(--tracking-eyebrow)' }}>Timeline</label>
          <select id="timeline" name="timeline" required defaultValue="" className={fieldClass}>
            <option value="" disabled>Select…</option>
            {TIMELINES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="lotStatus" className={labelClass} style={{ letterSpacing: 'var(--tracking-eyebrow)' }}>Lot Status</label>
          <select id="lotStatus" name="lotStatus" required defaultValue="" className={fieldClass}>
            <option value="" disabled>Select…</option>
            {LOT_STATES.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass} style={{ letterSpacing: 'var(--tracking-eyebrow)' }}>Message</label>
        <textarea id="message" name="message" rows={5} className={`${fieldClass} resize-y`} />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="bg-foreground text-on-dark px-10 py-4 text-sm uppercase tracking-[0.15em] hover:bg-gold transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === 'submitting' ? 'Sending…' : 'Send inquiry'}
        </button>
        {status === 'error' && (
          <div className="mt-6 border border-line bg-surface p-6" role="alert">
            <p className="font-display text-xl">Your message didn't go through.</p>
            <p className="mt-2 text-muted">
              The form isn't connected yet, so nothing was sent. Call us at{' '}
              <a href="tel:+12084035905" className="text-foreground border-b border-gold">208-403-5905</a>{' '}
              or email{' '}
              <a href="mailto:tyler@skyelinehomes.com" className="text-foreground border-b border-gold">tyler@skyelinehomes.com</a>{' '}
              and we'll respond within one business day.
            </p>
          </div>
        )}
      </div>
    </form>
  );
}
