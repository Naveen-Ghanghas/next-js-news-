import type { Category } from '@/lib/types';
import { sentenceCase } from '@/lib/utils';

export const SITE_CONFIG = {
  name: 'JanVarta',
  description: 'A modern, fast, and thoughtful publication covering technology, business, sports, and entertainment.',
  url: 'https://janvarta.example.com',
  defaultOG: '/api/og'
};

export const CATEGORY_META: Record<
  Category,
  {
    label: string;
    description: string;
  }
> = {
  tech: {
    label: 'Tech',
    description: 'AI, product launches, software engineering, and startup culture.'
  },
  business: {
    label: 'Business',
    description: 'Markets, founder stories, policy shifts, and strategy insights.'
  },
  sports: {
    label: 'Sports',
    description: 'Performance stories, match analysis, and sporting business trends.'
  },
  entertainment: {
    label: 'Entertainment',
    description: 'Movies, streaming, celebrity business, and cultural trend analysis.'
  }
};

export function getCategoryLabel(category: string) {
  const mapped = CATEGORY_META[category]?.label;
  if (mapped) {
    return mapped;
  }

  return sentenceCase(category.replace(/[-_]+/g, ' ').trim()) || 'General';
}

export function getCategoryDescription(category: string) {
  const mapped = CATEGORY_META[category]?.description;
  if (mapped) {
    return mapped;
  }

  const label = getCategoryLabel(category);
  return `${label} updates, analysis, and latest stories from JanVarta.`;
}

export const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/category/tech', label: 'Tech' },
  { href: '/category/business', label: 'Business' },
  { href: '/category/sports', label: 'Sports' },
  { href: '/category/entertainment', label: 'Entertainment' },
  { href: '/search', label: 'Search' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' }
];

export const COMPANY_ITEMS = [
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
  { href: '/editorial-policy', label: 'Editorial Policy' }
];

export const LEGAL_ITEMS = [
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms-of-use', label: 'Terms of Use' },
  { href: '/cookie-policy', label: 'Cookie Policy' },
  { href: '/disclaimer', label: 'Disclaimer' }
];
