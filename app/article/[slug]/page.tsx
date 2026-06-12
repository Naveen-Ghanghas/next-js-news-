import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { CategoryBadge } from '@/components/category-badge';
import { ShareButtons } from '@/components/share-buttons';
import { getCategoryLabel, SITE_CONFIG } from '@/lib/constants';
import { getAllPosts, getPopularPosts, getPostBySlug, getRelatedPosts } from '@/lib/posts';
import { formatDate } from '@/lib/utils';

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Article Not Found'
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/article/${post.slug}`
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/article/${post.slug}`,
      type: 'article',
      images: [
        {
          url: post.coverImage,
          alt: post.title
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage]
    }
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const [relatedPosts, popularPosts] = await Promise.all([
    getRelatedPosts(post.slug, post.category, 4),
    getPopularPosts(5)
  ]);
  const articleUrl = `${SITE_CONFIG.url}/article/${post.slug}`;
  const sidebarPosts = (relatedPosts.length > 0 ? relatedPosts : popularPosts.filter((item) => item.slug !== post.slug)).slice(
    0,
    4
  );

  return (
    <article className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="space-y-8">
        <header className="space-y-5 border-b border-slate-200 pb-7 dark:border-slate-800">
          <nav className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
            <Link href="/" className="transition hover:text-brand-primary">
              Home
            </Link>
            <span>/</span>
            <Link href={`/category/${post.category}`} className="transition hover:text-brand-primary">
              {getCategoryLabel(post.category)}
            </Link>
          </nav>
          <CategoryBadge category={post.category} />
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-brand-secondary dark:text-white md:text-6xl">
            {post.title}
          </h1>
          <p className="max-w-3xl text-lg text-slate-600 dark:text-slate-300">{post.excerpt}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-slate-700 dark:text-slate-200">By {post.author}</span>
            <span>{formatDate(post.date)}</span>
            <span>{post.readingTime}</span>
          </div>
        </header>

        <div className="relative aspect-[16/9] overflow-hidden rounded-md border border-slate-200 shadow-soft dark:border-slate-800">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1200px) 100vw, 900px"
          />
        </div>

        <ShareButtons title={post.title} url={articleUrl} />

        <div className="article-prose prose prose-slate prose-lg max-w-none dark:prose-invert">{post.content}</div>

        {post.tags.length > 0 ? (
          <section className="border-t border-slate-200 pt-6 dark:border-slate-800">
            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">Tags</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/search?q=${encodeURIComponent(tag)}`}
                  className="rounded-sm border border-slate-300 px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-slate-700 transition hover:border-brand-primary hover:text-brand-primary dark:border-slate-700 dark:text-slate-300"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>

      <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
        <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="border-b border-slate-200 pb-3 text-sm font-bold uppercase tracking-[0.12em] text-slate-700 dark:border-slate-700 dark:text-slate-100">
            Don&apos;t Miss
          </h3>
          <div className="mt-4 space-y-4">
            {sidebarPosts.map((item) => (
              <article key={item.slug} className="group grid grid-cols-[96px_minmax(0,1fr)] gap-3">
                <Link href={`/article/${item.slug}`} className="relative block aspect-[4/3] overflow-hidden rounded-sm">
                  <Image
                    src={item.coverImage}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="96px"
                  />
                </Link>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-brand-primary">
                    {getCategoryLabel(item.category)}
                  </p>
                  <Link
                    href={`/article/${item.slug}`}
                    className="line-clamp-3 text-sm font-semibold leading-5 text-slate-800 transition group-hover:text-brand-primary dark:text-slate-100"
                  >
                    {item.title}
                  </Link>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{formatDate(item.date)}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="border-b border-slate-200 pb-3 text-sm font-bold uppercase tracking-[0.12em] text-slate-700 dark:border-slate-700 dark:text-slate-100">
            Stay Connected
          </h3>
          <div className="mt-4 space-y-2">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-sm bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <span>Facebook</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">12.4k</span>
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-sm bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <span>X</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">8.9k</span>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-sm bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <span>YouTube</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">34.2k</span>
            </a>
          </div>
        </section>
      </aside>
    </article>
  );
}
