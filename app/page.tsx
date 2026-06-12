import type { Metadata } from 'next';
import Link from 'next/link';
import { Fragment } from 'react';

import { AdSlot } from '@/components/ad-slot';
import { ArticleCard } from '@/components/article-card';
import { HeroSection } from '@/components/HeroSection';
import { Pagination } from '@/components/pagination';
import { SectionHeader } from '@/components/section-header';
import { Sidebar } from '@/components/sidebar';
import { TrendingTags } from '@/components/trending-tags';
import { getCategoryListing } from '@/lib/categories';
import { SITE_CONFIG } from '@/lib/constants';
import { getCategoryPosts, getFeaturedPost, getLatestPosts, getPopularPosts, getTagCounts, getTrendingPosts } from '@/lib/posts';
import type { CategoryListingItem, PostSummary } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Home',
  description: `Latest coverage in tech, business, sports, and entertainment from ${SITE_CONFIG.name}.`,
  openGraph: {
    title: `${SITE_CONFIG.name} Home`,
    description: `Latest coverage in tech, business, sports, and entertainment from ${SITE_CONFIG.name}.`,
    url: '/'
  }
};

function CategorySection({ category, posts }: { category: CategoryListingItem; posts: PostSummary[] }) {
  return (
    <section>
      <SectionHeader title={category.label} subtitle={category.description} />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {posts.slice(0, 3).map((post) => (
          <ArticleCard key={post.slug} post={post} />
        ))}
      </div>
      <div className="mt-4 text-right">
        <Link
          href={`/category/${category.slug}`}
          className="text-sm font-semibold text-brand-primary transition hover:text-blue-700"
        >
          Explore all {category.label} stories →
        </Link>
      </div>
    </section>
  );
}

type HomePageProps = {
  searchParams?: Promise<{ page?: string }>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const requestedPage = Number(resolvedSearchParams.page ?? '1');
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  const [featuredPost, trendingPosts, popularPosts, tags, categories, latest] = await Promise.all([
    getFeaturedPost(),
    getTrendingPosts(),
    getPopularPosts(),
    getTagCounts(10),
    getCategoryListing(),
    getLatestPosts(6, page)
  ]);
  const categorySections = await Promise.all(
    categories.map(async (category) => ({
      category,
      posts: await getCategoryPosts(category.slug)
    }))
  );

  if (!featuredPost) {
    return <div className="py-20 text-center text-slate-500">No posts found. Add markdown files to start.</div>;
  }

  const heroPool = Array.from(new Map([featuredPost, ...trendingPosts, ...popularPosts].map((post) => [post.slug, post])).values());
  const heroPosts = heroPool.slice(0, 5);
  const trendingSectionPosts = trendingPosts.length > 0 ? trendingPosts : heroPool.slice(0, 6);
  const adInsertIndex = categorySections.length > 1 ? 1 : 0;

  return (
    <div className="space-y-12">
      <section className="animate-fade-up">
        <HeroSection posts={heroPosts} />
      </section>

      <section className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-10">
          <section>
            <SectionHeader
              title="More Trending Stories"
              subtitle="What readers are following right now across policy, products, and performance."
            />
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {trendingSectionPosts.map((post) => (
                <ArticleCard key={post.slug} post={post} />
              ))}
            </div>
          </section>

          {categorySections.map(({ category, posts }, index) => (
            <Fragment key={category.slug}>
              <CategorySection category={category} posts={posts} />
              {index === adInsertIndex ? <AdSlot /> : null}
            </Fragment>
          ))}

          <section>
            <SectionHeader title="Latest Articles" subtitle="Chronological stream of every new article." />
            <div className="space-y-5">
              {latest.posts.map((post) => (
                <ArticleCard key={post.slug} post={post} />
              ))}
            </div>
            <Pagination basePath="/" currentPage={latest.currentPage} totalPages={latest.totalPages} />
          </section>
        </div>

        <div className="space-y-6">
          <Sidebar posts={popularPosts} />
          <AdSlot variant="sidebar" />
          <TrendingTags tags={tags} />
        </div>
      </section>
    </div>
  );
}
