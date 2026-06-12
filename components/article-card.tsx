import Image from 'next/image';
import Link from 'next/link';

import type { PostSummary } from '@/lib/types';
import { formatDate } from '@/lib/utils';

import { CategoryBadge } from './category-badge';

interface ArticleCardProps {
  post: PostSummary;
}

export function ArticleCard({ post }: ArticleCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900/70">
      <Link href={`/article/${post.slug}`} className="block">
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={false}
          />
        </div>
      </Link>

      <div className="space-y-3 p-5">
        <CategoryBadge category={post.category} />

        <Link href={`/article/${post.slug}`} className="block">
          <h3 className="line-clamp-2 text-lg font-semibold tracking-tight text-brand-secondary transition group-hover:text-brand-primary dark:text-white">
            {post.title}
          </h3>
        </Link>

        <p className="line-clamp-3 text-sm text-slate-600 dark:text-slate-300">{post.excerpt}</p>

        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>{post.author}</span>
          <span>
            {formatDate(post.date)} • {post.readingTime}
          </span>
        </div>
      </div>
    </article>
  );
}
