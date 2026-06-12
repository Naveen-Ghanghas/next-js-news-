import { SkeletonCard } from '@/components/skeleton-card';

export default function Loading() {
  return (
    <div className="space-y-8">
      <div className="h-8 w-52 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    </div>
  );
}
