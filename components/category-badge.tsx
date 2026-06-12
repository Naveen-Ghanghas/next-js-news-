import Link from 'next/link';

import { getCategoryLabel } from '@/lib/constants';
import type { Category } from '@/lib/types';

interface CategoryBadgeProps {
  category: Category;
}

export function CategoryBadge({ category }: CategoryBadgeProps) {
  return (
    <Link
      href={`/category/${category}`}
      className="inline-flex rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-primary transition hover:bg-brand-primary hover:text-white"
    >
      {getCategoryLabel(category)}
    </Link>
  );
}
