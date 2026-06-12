import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <p className="text-sm font-semibold uppercase tracking-wide text-brand-primary">404</p>
      <h1 className="mt-3 text-3xl font-bold text-brand-secondary dark:text-white">Page not found</h1>
      <p className="mt-3 text-slate-600 dark:text-slate-300">
        The page you requested does not exist or may have been moved.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        Back to homepage
      </Link>
    </section>
  );
}
