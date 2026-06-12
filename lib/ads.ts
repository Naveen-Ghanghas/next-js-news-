import 'server-only';

import { cache } from 'react';

const LARAVEL_BASE_URL = (
  process.env.LARAVEL_API_BASE_URL ??
  process.env.NEXT_PUBLIC_LARAVEL_API_BASE_URL ??
  'http://127.0.0.1:8000'
).replace(/\/$/, '');

const LARAVEL_ADS_ENDPOINT = process.env.LARAVEL_ADS_ENDPOINT ?? '/api/ads/placements';

export type NormalizedAdPlacement = {
  placement: string;
  title: string;
  description: string;
  ctaText: string;
  ctaUrl: string;
  badge: string;
  stat: string | null;
};

function toBool(value: unknown) {
  if (typeof value === 'boolean') {
    return value;
  }
  if (typeof value === 'number') {
    return value === 1;
  }
  if (typeof value === 'string') {
    return ['1', 'true', 'yes', 'active', 'published'].includes(value.toLowerCase());
  }
  return false;
}

function toStringValue(value: unknown) {
  return typeof value === 'string' ? value.trim() : '';
}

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

  if (Array.isArray(record.placements)) {
    return record.placements.filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null);
  }

  return [];
}

function normalizePlacement(item: Record<string, unknown>): NormalizedAdPlacement | null {
  const placement =
    toStringValue(item.placement) ||
    toStringValue(item.slot) ||
    toStringValue(item.position) ||
    toStringValue(item.key) ||
    'inline';

  const title =
    toStringValue(item.title) ||
    toStringValue(item.headline) ||
    toStringValue(item.name) ||
    'Promote your brand to engaged readers';

  const description =
    toStringValue(item.description) ||
    toStringValue(item.subtitle) ||
    toStringValue(item.body) ||
    'Run native placements across top stories, category pages, and newsletter touchpoints with premium visibility.';

  const ctaText = toStringValue(item.cta_text) || toStringValue(item.button_text) || 'Advertise With JanVarta';
  const ctaUrl = toStringValue(item.cta_url) || toStringValue(item.url) || toStringValue(item.link) || '/contact?topic=advertise';
  const badge = toStringValue(item.badge) || toStringValue(item.label) || 'Sponsored';
  const stat = toStringValue(item.stat) || toStringValue(item.meta) || null;

  const enabled = toBool(item.is_active ?? item.active ?? item.enabled ?? item.status ?? true);
  if (!enabled) {
    return null;
  }

  return {
    placement: placement.toLowerCase(),
    title,
    description,
    ctaText,
    ctaUrl,
    badge,
    stat
  };
}

const fetchAdPlacements = cache(async () => {
  const url = LARAVEL_ADS_ENDPOINT.startsWith('http://') || LARAVEL_ADS_ENDPOINT.startsWith('https://')
    ? LARAVEL_ADS_ENDPOINT
    : `${LARAVEL_BASE_URL}${LARAVEL_ADS_ENDPOINT.startsWith('/') ? '' : '/'}${LARAVEL_ADS_ENDPOINT}`;

  try {
    const response = await fetch(url, { next: { revalidate: 300 } });
    if (!response.ok) {
      return [] as NormalizedAdPlacement[];
    }

    const payload = await response.json();
    return extractCollection(payload).map(normalizePlacement).filter((item): item is NormalizedAdPlacement => item !== null);
  } catch {
    return [] as NormalizedAdPlacement[];
  }
});

export async function getAdPlacement(placement: 'inline' | 'sidebar'): Promise<NormalizedAdPlacement | null> {
  const placements = await fetchAdPlacements();
  if (placements.length === 0) {
    return null;
  }

  const matchers =
    placement === 'sidebar'
      ? ['sidebar', 'home-sidebar', 'homepage-sidebar', 'right-rail', 'rail']
      : ['inline', 'home-inline', 'homepage-inline', 'mid-content', 'feed'];

  const match = placements.find((item) => matchers.some((matcher) => item.placement.includes(matcher)));
  return match ?? placements[0] ?? null;
}
