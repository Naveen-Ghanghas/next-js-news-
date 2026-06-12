import Link from 'next/link';

interface PaginationProps {
  basePath: string;
  currentPage: number;
  totalPages: number;
}

export function Pagination({ basePath, currentPage, totalPages }: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const prev = currentPage - 1;
  const next = currentPage + 1;

  return (
    <div className="mt-8 flex items-center justify-center gap-2">
      <Link
        href={prev > 1 ? `${basePath}?page=${prev}` : basePath}
        aria-disabled={currentPage === 1}
        className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-700 transition hover:border-brand-primary hover:text-brand-primary aria-disabled:pointer-events-none aria-disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
      >
        Previous
      </Link>

      <span className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
        Page {currentPage} of {totalPages}
      </span>

      <Link
        href={`${basePath}?page=${next}`}
        aria-disabled={currentPage === totalPages}
        className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-700 transition hover:border-brand-primary hover:text-brand-primary aria-disabled:pointer-events-none aria-disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
      >
        Next
      </Link>
    </div>
  );
}
