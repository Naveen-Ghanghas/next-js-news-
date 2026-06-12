import Link from 'next/link';

interface TrendingTagsProps {
  tags: { tag: string; count: number }[];
}

export function TrendingTags({ tags }: TrendingTagsProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-blue-50 to-orange-50 p-5 shadow-sm dark:border-slate-700 dark:from-slate-900 dark:to-slate-800">
      <h3 className="text-lg font-semibold text-brand-secondary dark:text-white">Trending Tags</h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((item) => (
          <Link
            key={item.tag}
            href={`/search?q=${encodeURIComponent(item.tag)}`}
            className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-medium text-blue-700 transition hover:border-brand-primary hover:bg-brand-primary hover:text-white dark:border-slate-600 dark:bg-slate-900 dark:text-blue-300"
          >
            #{item.tag}
            <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700 dark:bg-slate-700 dark:text-slate-200">
              {item.count}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
