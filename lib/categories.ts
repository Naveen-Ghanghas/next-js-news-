import 'server-only';

import { CATEGORY_META, getCategoryDescription, getCategoryLabel } from '@/lib/constants';
import type { CategoryListingItem } from '@/lib/types';

const LARAVEL_BASE_URL = (
  process.env.LARAVEL_API_BASE_URL ??
  process.env.NEXT_PUBLIC_LARAVEL_API_BASE_URL ??
  'http://127.0.0.1:8000'
).replace(/\/$/, '');
const LARAVEL_CATEGORIES_ENDPOINT = process.env.LARAVEL_CATEGORIES_ENDPOINT ?? '/api/categories';

const DEFAULT_CATEGORY_LIST: CategoryListingItem[] = Object.keys(CATEGORY_META).map((slug) => ({
  slug,
  label: getCategoryLabel(slug),
  description: getCategoryDescription(slug)
}));

function extractCollection(payload: unknown): Record<string, unknown>[] {
  if (Array.isArray(payload)) {
    return payload.filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null);
  }

  if (typeof payload !== 'object' || payload === null) {
    return [];
  }

  const record = payload as Record<string, unknown>;

  if (Array.isArray(record.data)) {
    return record.data.filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null);
  }

  if (
    typeof record.data === 'object' &&
    record.data !== null &&
    Array.isArray((record.data as Record<string, unknown>).data)
  ) {
    return ((record.data as Record<string, unknown>).data as unknown[]).filter(
      (item): item is Record<string, unknown> => typeof item === 'object' && item !== null
    );
  }

  if (Array.isArray(record.categories)) {
    return record.categories.filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null);
  }

  return [];
}

function toSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s_-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-');
}

function toSafeCategorySlug(value: unknown): string | null {
  if (typeof value === 'object' && value !== null) {
    const record = value as Record<string, unknown>;
    return toSafeCategorySlug(record.slug ?? record.name ?? record.title);
  }

  if (typeof value !== 'string') {
    return null;
  }

  const normalized = value.trim().toLowerCase();
  if (!normalized) {
    return null;
  }

  if (normalized === 'tech' || normalized === 'technology') {
    return 'tech';
  }
  if (normalized === 'business') {
    return 'business';
  }
  if (normalized === 'sports' || normalized === 'sport') {
    return 'sports';
  }
  if (normalized === 'entertainment' || normalized === 'movie' || normalized === 'movies') {
    return 'entertainment';
  }

  return toSlug(normalized);
}

function normalizeCategory(raw: Record<string, unknown>): CategoryListingItem | null {
  const slug = toSafeCategorySlug(raw.slug ?? raw.name ?? raw.title);
  if (!slug) {
    return null;
  }

  const apiLabel = [raw.name, raw.title, raw.slug].find(
    (value): value is string => typeof value === 'string' && value.trim().length > 0
  );
  const apiDescription =
    typeof raw.description === 'string' && raw.description.trim().length > 0 ? raw.description.trim() : null;

  return {
    slug,
    label: apiLabel ? apiLabel.trim() : getCategoryLabel(slug),
    description: apiDescription ?? getCategoryDescription(slug)
  };
}

async function fetchLaravelJson(endpoint: string) {
  const url = endpoint.startsWith('http://') || endpoint.startsWith('https://')
    ? endpoint
    : `${LARAVEL_BASE_URL}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`;

  try {
    const response = await fetch(url, { next: { revalidate: 60 } });
    if (!response.ok) {
      return null;
    }

    try {
      return await response.json();
    } catch {
      return null;
    }
  } catch {
    return null;
  }
}

export async function getCategoryListing(): Promise<CategoryListingItem[]> {
  const payload = await fetchLaravelJson(LARAVEL_CATEGORIES_ENDPOINT);
  if (!payload) {
    return DEFAULT_CATEGORY_LIST;
  }

  const seen = new Set<string>();
  const categories: CategoryListingItem[] = [];

  for (const item of extractCollection(payload)) {
    const normalized = normalizeCategory(item);
    if (!normalized || seen.has(normalized.slug)) {
      continue;
    }

    seen.add(normalized.slug);
    categories.push(normalized);
  }

  return categories.length > 0 ? categories : DEFAULT_CATEGORY_LIST;
}
