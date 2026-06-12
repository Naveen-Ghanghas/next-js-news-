'use client';

import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';

import type { PostSummary } from '@/lib/types';

interface TrendingNowStripProps {
  posts: PostSummary[];
}

export function TrendingNowStrip({ posts }: TrendingNowStripProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (posts.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % posts.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [posts.length]);

  useEffect(() => {
    if (activeIndex > posts.length - 1) {
      setActiveIndex(0);
    }
  }, [activeIndex, posts.length]);

  if (posts.length === 0) {
    return null;
  }

  const activePost = posts[activeIndex];
  const showControls = posts.length > 1;

  const goPrev = () => {
    setActiveIndex((current) => (current - 1 + posts.length) % posts.length);
  };

  const goNext = () => {
    setActiveIndex((current) => (current + 1) % posts.length);
  };

  return (
    <section className="overflow-hidden border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950/70">
      <div className="flex items-center gap-3 px-3 py-3 sm:px-4">
        <span className="inline-flex shrink-0 items-center rounded-sm bg-slate-900 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-white dark:bg-slate-100 dark:text-slate-900">
          Trending Now
        </span>

        <Link
          key={activePost.slug}
          href={`/article/${activePost.slug}`}
          className="min-w-0 flex-1 truncate text-sm font-semibold text-slate-800 transition hover:text-brand-primary dark:text-slate-100"
        >
          {activePost.title}
        </Link>

        {showControls ? (
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous trending article"
              className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-slate-300 text-slate-600 transition hover:border-brand-primary hover:text-brand-primary dark:border-slate-700 dark:text-slate-300"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next trending article"
              className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-slate-300 text-slate-600 transition hover:border-brand-primary hover:text-brand-primary dark:border-slate-700 dark:text-slate-300"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
