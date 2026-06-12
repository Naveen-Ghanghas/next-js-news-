import Image from 'next/image';
import Link from 'next/link';

import { getCategoryLabel } from '@/lib/constants';
import type { PostSummary } from '@/lib/types';
import { formatDate } from '@/lib/utils';

interface HeroSectionProps {
  posts: PostSummary[];
}

function HeroCard({ post, priority = false, large = false }: { post: PostSummary; priority?: boolean; large?: boolean }) {
  return (
    <article
      className={`group overflow-hidden rounded-2xl bg-[#0F172A] shadow-[0_20px_52px_-30px_rgba(15,23,42,0.75)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_70px_-34px_rgba(15,23,42,0.85)] dark:shadow-[0_24px_58px_-30px_rgba(2,6,23,0.98)] dark:hover:shadow-[0_34px_76px_-36px_rgba(2,6,23,1)] ${
        large ? 'h-[300px] sm:h-[380px] lg:h-[520px]' : 'h-[180px] sm:h-[210px] lg:h-[248px]'
      }`}
      style={{ position: 'relative' }}
    >
      <Link href={`/article/${post.slug}`} className="block h-full w-full" aria-label={post.title}>
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          priority={priority}
          className="object-cover transition-all duration-500 group-hover:scale-105"
          sizes={large ? '(max-width: 1024px) 100vw, 62vw' : '(max-width: 1024px) 100vw, 31vw'}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/35 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 z-10 p-5 md:p-6">
          <span className="inline-flex items-center rounded-md bg-[#F59E0B] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#0F172A]">
            {getCategoryLabel(post.category)}
          </span>

          <h2
            className={`mt-3 font-bold leading-tight text-white ${
              large ? 'text-3xl sm:text-4xl md:text-5xl' : 'text-xl sm:text-2xl'
            }`}
          >
            {post.title}
          </h2>

          <p className="mt-3 text-xs font-medium text-slate-300">
            {post.author} • {formatDate(post.date)}
          </p>
        </div>
      </Link>
    </article>
  );
}

export function HeroSection({ posts }: HeroSectionProps) {
  const heroPosts = posts.slice(0, 5);

  if (heroPosts.length === 0) {
    return null;
  }

  const [featured, ...secondary] = heroPosts;
  const hasSecondary = secondary.length > 0;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">Top Stories</p>
      </div>

      <div className={`grid gap-4 ${hasSecondary ? 'lg:grid-cols-[1.8fr_1.2fr]' : ''}`}>
        <div>
          <HeroCard post={featured} priority large />
        </div>

        {hasSecondary ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {secondary.map((post) => (
              <HeroCard key={post.slug} post={post} />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
