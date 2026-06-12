import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ArticleCard } from '@/components/article-card';
import { SectionHeader } from '@/components/section-header';
import { TrendingTags } from '@/components/trending-tags';
import { getCategoryListing } from '@/lib/categories';
import { getCategoryPosts, getTagCounts } from '@/lib/posts';
import type { CategoryListingItem } from '@/lib/types';

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

async function resolveCategory(slug: string): Promise<CategoryListingItem | null> {
  const categories = await getCategoryListing();
  return categories.find((category) => category.slug === slug) ?? null;
}

export async function generateStaticParams() {
  const categories = await getCategoryListing();
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await resolveCategory(slug);

  if (!category) {
    return { title: 'Category Not Found' };
  }

  return {
    title: `${category.label} News`,
    description: category.description,
    alternates: {
      canonical: `/category/${category.slug}`
    },
    openGraph: {
      title: `${category.label} News`,
      description: category.description,
      url: `/category/${category.slug}`
    }
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = await resolveCategory(slug);

  if (!category) {
    notFound();
  }

  const [posts, tags] = await Promise.all([getCategoryPosts(category.slug), getTagCounts(8)]);

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
      <section>
        <SectionHeader title={`${category.label} Coverage`} subtitle={category.description} />

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {posts.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
        <TrendingTags tags={tags} />
      </aside>
    </div>
  );
}
