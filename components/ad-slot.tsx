import Link from 'next/link';

import { getAdPlacement } from '@/lib/ads';
import { cn } from '@/lib/utils';

interface AdSlotProps {
  variant?: 'inline' | 'sidebar';
  className?: string;
}

function toSafeHref(value: string) {
  if (!value.trim()) {
    return '/contact?topic=advertise';
  }

  if (value.startsWith('/')) {
    return value;
  }

  if (value.startsWith('https://') || value.startsWith('http://') || value.startsWith('mailto:') || value.startsWith('tel:')) {
    return value;
  }

  return '/contact?topic=advertise';
}

export async function AdSlot({ variant = 'inline', className }: AdSlotProps) {
  const isSidebar = variant === 'sidebar';
  const ad = await getAdPlacement(variant);
  const title = ad?.title ?? 'Promote your brand to engaged readers';
  const description =
    ad?.description ??
    'Run native placements across top stories, category pages, and newsletter touchpoints with premium visibility.';
  const ctaText = ad?.ctaText ?? 'Advertise With JanVarta';
  const ctaUrl = toSafeHref(ad?.ctaUrl ?? '/contact?topic=advertise');
  const badge = ad?.badge ?? 'Sponsored';
  const stat = ad?.stat ?? 'Avg. 2.3m monthly impressions • Brand-safe formats';

  return (
    <section
      className={cn(
        'relative overflow-hidden rounded-2xl bg-white/90 p-5 shadow-[0_18px_48px_-28px_rgba(15,23,42,0.5)] ring-1 ring-slate-200/80 dark:bg-slate-900/85 dark:ring-slate-700/70 dark:shadow-[0_22px_52px_-30px_rgba(2,6,23,0.95)]',
        className
      )}
      aria-label="Sponsored content"
    >
      <div className="pointer-events-none absolute -top-14 right-0 h-36 w-36 rounded-full bg-blue-200/35 blur-2xl dark:bg-blue-500/20" />
      <div className="pointer-events-none absolute -bottom-12 left-0 h-32 w-32 rounded-full bg-amber-200/35 blur-2xl dark:bg-amber-500/20" />

      <div className="relative z-10">
        <span className="inline-flex rounded-full bg-brand-accent/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-amber-800 dark:text-amber-300">
          {badge}
        </span>
        <h3 className={cn('mt-3 font-semibold text-brand-secondary dark:text-white', isSidebar ? 'text-lg' : 'text-xl')}>
          {title}
        </h3>
        <p className={cn('mt-2 text-sm text-slate-600 dark:text-slate-300', isSidebar ? 'max-w-none' : 'max-w-2xl')}>
          {description}
        </p>

        <div className={cn('mt-4 flex gap-3', isSidebar ? 'flex-col' : 'flex-wrap items-center justify-between')}>
          {ctaUrl.startsWith('/') ? (
            <Link
              href={ctaUrl}
              className="inline-flex w-fit items-center rounded-xl bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
            >
              {ctaText}
            </Link>
          ) : (
            <a
              href={ctaUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center rounded-xl bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
            >
              {ctaText}
            </a>
          )}
          {!isSidebar ? (
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {stat}
            </span>
          ) : null}
        </div>
      </div>
    </section>
  );
}
