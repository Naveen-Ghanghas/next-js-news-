import type { Metadata } from 'next';

import { ArticleCard } from '@/components/article-card';
import { SearchForm } from '@/components/search-form';
import { SectionHeader } from '@/components/section-header';
import { searchPosts } from '@/lib/posts';

export const metadata: Metadata = {
  title: 'Search',
  description: 'Search stories across JanVarta categories, tags, and authors.'
};

type SearchPageProps = {
  searchParams?: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const query = resolvedSearchParams.q?.trim() ?? '';
  const results = query ? await searchPosts(query) : [];

  return (
    <div className="space-y-8">
      <SectionHeader title="Search" subtitle="Find articles by keyword, topic, or author." />
      <SearchForm defaultValue={query} />

      {query ? (
        <div>
          <p className="mb-5 text-sm text-slate-600 dark:text-slate-400">
            {results.length} result{results.length === 1 ? '' : 's'} for <span className="font-semibold">“{query}”</span>
          </p>
          {results.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
              No articles matched your query. Try another keyword or use a broader term.
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((post) => (
                <ArticleCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          Start typing in the search box to discover articles.
        </div>
      )}
    </div>
  );
}
