'use client';

import { FormEvent, useState } from 'react';

export function NewsletterCard() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubscribed(true);
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-brand-secondary p-6 text-white shadow-soft dark:border-slate-700">
      <h3 className="text-lg font-semibold">Daily Brief Newsletter</h3>
      <p className="mt-2 text-sm text-slate-200">
        Join readers getting sharp summaries in technology, business, and sports.
      </p>

      {subscribed ? (
        <div className="mt-4 rounded-xl border border-emerald-300/40 bg-emerald-500/20 px-4 py-3 text-sm text-emerald-100">
          Subscribed successfully. Next brief lands tomorrow morning.
        </div>
      ) : (
        <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
          <input
            type="email"
            required
            placeholder="you@company.com"
            className="w-full rounded-xl border border-slate-400/40 bg-white/10 px-4 py-2 text-sm placeholder:text-slate-300 focus:border-brand-accent focus:outline-none"
          />
          <button
            type="submit"
            className="w-full rounded-xl bg-brand-accent px-4 py-2 text-sm font-semibold text-slate-900 transition hover:brightness-95"
          >
            Subscribe
          </button>
        </form>
      )}
    </section>
  );
}
