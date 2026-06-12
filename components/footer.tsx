import Image from 'next/image';
import Link from 'next/link';

import { getCategoryListing } from '@/lib/categories';
import { COMPANY_ITEMS, LEGAL_ITEMS, SITE_CONFIG } from '@/lib/constants';
import { getPopularPosts } from '@/lib/posts';
import { formatDate } from '@/lib/utils';

export async function Footer() {
  const [popularPosts, categories] = await Promise.all([getPopularPosts(3), getCategoryListing()]);
  const footerNavItems = [
    { href: '/', label: 'Home' },
    ...categories.map((category) => ({ href: `/category/${category.slug}`, label: category.label })),
    { href: '/search', label: 'Search' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' }
  ];

  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-100 text-slate-800 dark:border-slate-900 dark:bg-[#0b0d11] dark:text-slate-200">
      <div className="container mx-auto grid gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{SITE_CONFIG.name}</h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-300">{SITE_CONFIG.description}</p>
          <div className="mt-5 flex items-center gap-2">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-xs font-bold text-slate-600 transition hover:border-brand-primary hover:text-brand-primary dark:border-slate-700 dark:text-slate-200"
              aria-label="Facebook"
            >
              f
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-xs font-bold text-slate-600 transition hover:border-brand-primary hover:text-brand-primary dark:border-slate-700 dark:text-slate-200"
              aria-label="X"
            >
              x
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-xs font-bold text-slate-600 transition hover:border-brand-primary hover:text-brand-primary dark:border-slate-700 dark:text-slate-200"
              aria-label="YouTube"
            >
              yt
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-slate-900 dark:text-white">Popular News</h3>
          <div className="mt-4 space-y-4">
            {popularPosts.map((post) => (
              <article key={post.slug} className="group grid grid-cols-[72px_minmax(0,1fr)] gap-3">
                <Link href={`/article/${post.slug}`} className="relative block aspect-[4/3] overflow-hidden rounded-sm">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="72px"
                  />
                </Link>
                <div>
                  <Link
                    href={`/article/${post.slug}`}
                    className="line-clamp-2 text-sm font-semibold leading-5 text-slate-800 transition group-hover:text-brand-primary dark:text-slate-100"
                  >
                    {post.title}
                  </Link>
                  <p className="mt-1 text-xs uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400">{formatDate(post.date)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-slate-900 dark:text-white">Categories</h3>
          <div className="mt-4 grid gap-2">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                className="text-sm text-slate-600 transition hover:text-brand-primary dark:text-slate-300"
              >
                {category.label}
              </Link>
            ))}
            <Link href="/search" className="text-sm text-slate-600 transition hover:text-brand-primary dark:text-slate-300">
              Search
            </Link>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-slate-900 dark:text-white">Company</h3>
          <div className="mt-4 grid gap-2">
            {COMPANY_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-slate-600 transition hover:text-brand-primary dark:text-slate-300">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-slate-900 dark:text-white">Newsletter</h3>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Get top headlines, exclusive analysis and daily updates from our editors.
          </p>
          <form className="mt-4 space-y-2">
            <input
              type="email"
              placeholder="Email address"
              className="w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-primary focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
            <button
              type="submit"
              className="w-full rounded-sm bg-brand-primary px-3 py-2 text-sm font-semibold text-white transition hover:brightness-110"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-slate-200 dark:border-slate-800">
        <div className="container mx-auto flex flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-slate-500 dark:text-slate-400 md:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {footerNavItems.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-brand-primary">
                {item.label}
              </Link>
            ))}
            {LEGAL_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-brand-primary">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
