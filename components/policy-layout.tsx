import Link from 'next/link';

import { SITE_CONFIG } from '@/lib/constants';

export type PolicySection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

interface PolicyLayoutProps {
  title: string;
  description: string;
  lastUpdated: string;
  sections: PolicySection[];
}

export function PolicyLayout({ title, description, lastUpdated, sections }: PolicyLayoutProps) {
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-50 via-white to-blue-50 px-6 py-10 text-slate-900 shadow-[0_20px_45px_-32px_rgba(15,23,42,0.45)] dark:border-slate-700/80 dark:bg-gradient-to-br dark:from-slate-950 dark:via-slate-900 dark:to-blue-950/70 dark:text-white dark:shadow-[0_24px_52px_-30px_rgba(2,6,23,0.95)] sm:px-10">
        <div className="pointer-events-none absolute inset-0 opacity-70 [background:radial-gradient(circle_at_top_right,rgba(37,99,235,0.22),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(245,158,11,0.2),transparent_40%)] dark:opacity-60 dark:[background:radial-gradient(circle_at_top_right,rgba(37,99,235,0.7),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(245,158,11,0.45),transparent_35%)]" />
        <div className="relative space-y-4">
          <nav className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-600 dark:text-slate-200/90">
            <Link href="/" className="transition hover:text-slate-900 dark:hover:text-white">
              Home
            </Link>
            <span>/</span>
            <span>{title}</span>
          </nav>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-brand-secondary dark:text-white sm:text-5xl">
            {title}
          </h1>
          <p className="max-w-3xl text-sm text-slate-700 dark:text-slate-100/90 sm:text-base">{description}</p>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-300">
            Last updated: {lastUpdated}
          </p>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          {sections.map((section) => (
            <article
              key={section.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900/75 sm:p-6"
            >
              <h2 className="text-xl font-semibold tracking-tight text-brand-secondary dark:text-white">{section.title}</h2>
              <div className="mt-3 space-y-3">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-7 text-slate-700 dark:text-slate-300">
                    {paragraph}
                  </p>
                ))}
              </div>
              {section.bullets?.length ? (
                <ul className="mt-4 space-y-2">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                      <span className="mt-2 inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>

        <aside className="space-y-4">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900/75">
            <h3 className="text-lg font-semibold text-brand-secondary dark:text-white">Need clarification?</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Write to our editorial and compliance desk and we will respond within one business day.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex rounded-xl bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
            >
              Contact Support
            </Link>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900/75">
            <h3 className="text-lg font-semibold text-brand-secondary dark:text-white">Quick links</h3>
            <div className="mt-3 grid gap-2 text-sm">
              <Link href="/about" className="text-slate-700 transition hover:text-brand-primary dark:text-slate-300">
                About Us
              </Link>
              <Link href="/privacy-policy" className="text-slate-700 transition hover:text-brand-primary dark:text-slate-300">
                Privacy Policy
              </Link>
              <Link href="/terms-of-use" className="text-slate-700 transition hover:text-brand-primary dark:text-slate-300">
                Terms of Use
              </Link>
              <Link href="/cookie-policy" className="text-slate-700 transition hover:text-brand-primary dark:text-slate-300">
                Cookie Policy
              </Link>
              <Link href="/editorial-policy" className="text-slate-700 transition hover:text-brand-primary dark:text-slate-300">
                Editorial Policy
              </Link>
              <Link href="/disclaimer" className="text-slate-700 transition hover:text-brand-primary dark:text-slate-300">
                Disclaimer
              </Link>
            </div>
          </section>

          <section className="rounded-2xl border border-blue-200/70 bg-blue-50/80 p-5 dark:border-blue-800/70 dark:bg-blue-950/35">
            <p className="text-sm leading-6 text-blue-900 dark:text-blue-100">
              All policies are managed by {SITE_CONFIG.name} and reviewed periodically to keep them current and clear.
            </p>
          </section>
        </aside>
      </section>
    </div>
  );
}
