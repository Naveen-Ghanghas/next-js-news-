import Image from 'next/image';
import Link from 'next/link';

import type { PostSummary } from '@/lib/types';
import { formatDate } from '@/lib/utils';

import { CategoryBadge } from './category-badge';

interface FeaturedPostProps {
  post: PostSummary;
}

export function FeaturedPost({ post }: FeaturedPostProps) {
  return (
    <article className="grid gap-6 overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900 md:grid-cols-2 md:p-6">
      <Link href={`/article/${post.slug}`} className="relative block overflow-hidden rounded-2xl">
        <div className="absolute left-3 top-3 z-10 rounded-full bg-brand-accent px-3 py-1 text-xs font-bold text-slate-900">
          Featured
        </div>
        <div className="relative aspect-[4/3]">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            className="object-cover transition duration-500 hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </Link>

      <div className="flex flex-col justify-center">
        <CategoryBadge category={post.category} />
        <h1 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-brand-secondary dark:text-white md:text-3xl">
          <Link href={`/article/${post.slug}`} className="transition hover:text-brand-primary">
            {post.title}
          </Link>
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">{post.excerpt}</p>
        <div className="mt-5 text-sm text-slate-500 dark:text-slate-400">
          {post.author} • {formatDate(post.date)} • {post.readingTime}
        </div>
      </div>
    </article>
  );
}
