import type { LucideIcon } from 'lucide-react';

interface InfoCardProps {
  icon: LucideIcon;
  title: string;
  value: string;
  href?: string;
}

export function InfoCard({ icon: Icon, title, value, href }: InfoCardProps) {
  const content = (
    <>
      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">{title}</p>
        <p className="mt-1 text-sm font-medium leading-6 text-slate-800 dark:text-slate-100">{value}</p>
      </div>
    </>
  );

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/80">
      {href ? (
        <a
          href={href}
          className="flex items-start gap-3"
          target={href.startsWith('https') ? '_blank' : undefined}
          rel={href.startsWith('https') ? 'noreferrer' : undefined}
        >
          {content}
        </a>
      ) : (
        <div className="flex items-start gap-3">{content}</div>
      )}
    </article>
  );
}
