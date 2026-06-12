import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  eyebrow?: string;
  align?: 'center' | 'left';
  actions?: ReactNode;
}

export function PageHeader({ title, subtitle, eyebrow, align = 'center', actions }: PageHeaderProps) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white px-6 py-14 shadow-md dark:border-slate-800 dark:bg-slate-900/80 sm:px-10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/55 to-transparent" />
      <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-100/65 blur-3xl dark:bg-blue-500/15" />
      <div className="pointer-events-none absolute -left-20 -bottom-24 h-72 w-72 rounded-full bg-amber-100/60 blur-3xl dark:bg-amber-500/10" />

      <div className={`relative mx-auto flex max-w-3xl flex-col gap-4 ${alignClass}`}>
        {eyebrow ? (
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">{eyebrow}</p>
        ) : null}
        <h1 className="text-4xl font-bold leading-tight tracking-tight text-brand-secondary dark:text-white sm:text-5xl">
          {title}
        </h1>
        <p className="max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">{subtitle}</p>
        {actions ? <div className="mt-2 flex flex-wrap gap-3">{actions}</div> : null}
      </div>
    </section>
  );
}
