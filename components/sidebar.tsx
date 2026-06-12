import Link from 'next/link';

import type { PostSummary } from '@/lib/types';
import { formatDate } from '@/lib/utils';

interface SidebarProps {
  posts: PostSummary[];
}

export function Sidebar({ posts }: SidebarProps) {
  return (
    <aside className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-brand-secondary dark:text-white">Popular Posts</h3>
        <span className="rounded-full bg-brand-accent/20 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
          Editors&apos; Picks
        </span>
      </div>

      <div className="space-y-4">
        {posts.map((post, index) => (
          <article key={post.slug} className="group border-b border-slate-100 pb-4 last:border-none last:pb-0 dark:border-slate-800">
            <div className="mb-1 text-xs font-semibold text-brand-primary">#{index + 1}</div>
            <Link
              href={`/article/${post.slug}`}
              className="text-sm font-semibold leading-snug text-slate-800 transition group-hover:text-brand-primary dark:text-slate-100"
            >
              {post.title}
            </Link>
            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{formatDate(post.date)}</div>
          </article>
        ))}
      </div>
    </aside>
  );
}
