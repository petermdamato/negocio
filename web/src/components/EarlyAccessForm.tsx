import { FormEvent, useState } from 'react';

import styles from './widgets.module.css';

type Props = { className?: string };

export default function EarlyAccessForm({ className }: Props) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'err'>('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus('loading');
    setMessage('');

    const endpoint = import.meta.env.VITE_EARLY_ACCESS_ENDPOINT?.trim();
    if (!endpoint) {
      setStatus('ok');
      setMessage(
        'Demo mode: set VITE_EARLY_ACCESS_ENDPOINT to your API or form endpoint (e.g. Formspree, Supabase Edge Function) to collect signups.',
      );
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name: name || undefined, source: 'negocio-web' }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('ok');
      setMessage('You are on the list. We will be in touch.');
      setEmail('');
      setName('');
    } catch {
      setStatus('err');
      setMessage('Something went wrong. Try again or email us directly.');
    }
  }

  return (
    <section className={[styles.card, className].filter(Boolean).join(' ')}>
      <h2 className={styles.cardTitle}>Early access</h2>
      <p className={styles.lede}>
        Join the waitlist for Negocio — AI-guided education and job decisions, with Negosh as your
        assistant.
      </p>
      <form className={styles.form} onSubmit={onSubmit}>
        <div className={styles.field}>
          <label htmlFor="ea-email">Email</label>
          <input
            id="ea-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="ea-name">Name (optional)</label>
          <input
            id="ea-name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
          />
        </div>
        <button type="submit" className={styles.submit} disabled={status === 'loading'}>
          {status === 'loading' ? 'Submitting…' : 'Request early access'}
        </button>
      </form>
      {message ? (
        <p className={status === 'err' ? styles.formError : styles.formOk}>{message}</p>
      ) : null}
    </section>
  );
}
