import Image from 'next/image';
import Link from 'next/link';

import { getCategoryLabel } from '@/lib/constants';
import type { PostSummary } from '@/lib/types';
import { cn, formatDate } from '@/lib/utils';

interface HomeBannerProps {
  posts: PostSummary[];
}

interface BannerCardProps {
  post: PostSummary;
  index: number;
  className: string;
}

function BannerCard({ post, index, className }: BannerCardProps) {
  return (
    <article className={cn('group relative min-h-[210px] overflow-hidden bg-slate-900', className)}>
      <Image
        src={post.coverImage}
        alt={post.title}
        fill
        priority={index === 0}
        className="object-cover transition duration-700 group-hover:scale-105"
        sizes={index === 0 ? '(max-width: 768px) 100vw, 58vw' : '(max-width: 768px) 100vw, 42vw'}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5">
        <span className="inline-flex rounded-sm bg-black/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
          {getCategoryLabel(post.category)}
        </span>

        <h2
          className={cn(
            'mt-3 font-bold leading-tight text-white',
            index === 0 ? 'text-3xl sm:text-4xl' : index === 1 ? 'text-2xl sm:text-3xl' : 'text-2xl'
          )}
        >
          {post.title}
        </h2>

        <p className="mt-3 text-xs font-medium text-slate-200">
          {post.author} • {formatDate(post.date)}
        </p>
      </div>

      <Link href={`/article/${post.slug}`} className="absolute inset-0 z-20" aria-label={post.title} />
    </article>
  );
}

export function HomeBanner({ posts }: HomeBannerProps) {
  const visiblePosts = posts.slice(0, 4);

  if (visiblePosts.length === 0) {
    return null;
  }

  const slotClasses = [
    'md:col-span-7 md:row-span-2 min-h-[460px]',
    'md:col-span-5 min-h-[230px]',
    'md:col-span-3 min-h-[230px]',
    'md:col-span-2 min-h-[230px]'
  ];

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-slate-200 dark:border-slate-800 dark:bg-slate-800 md:grid md:grid-cols-12 md:gap-1">
      {visiblePosts.map((post, index) => (
        <BannerCard key={post.slug} post={post} index={index} className={slotClasses[index] ?? 'md:col-span-4'} />
      ))}
    </section>
  );
}
