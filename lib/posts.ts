import 'server-only';

import fs from 'node:fs/promises';
import path from 'node:path';

import readingTime from 'reading-time';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';

import type { Category, PostDetail, PostFrontmatter, PostSummary } from '@/lib/types';

const CONTENT_DIR = path.join(process.cwd(), 'content', 'posts');
const FALLBACK_COVER =
  'https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1200&q=80';
const LARAVEL_BASE_URL = (
  process.env.LARAVEL_API_BASE_URL ??
  process.env.NEXT_PUBLIC_LARAVEL_API_BASE_URL ??
  'http://127.0.0.1:8000'
).replace(/\/$/, '');
const LARAVEL_ARTICLES_ENDPOINT = process.env.LARAVEL_ARTICLES_ENDPOINT ?? '/api/public/articles';
const LARAVEL_SINGLE_ARTICLE_ENDPOINT = process.env.LARAVEL_SINGLE_ARTICLE_ENDPOINT ?? '/api/public/articles/:slug';

type ApiNormalizedArticle = {
  summary: PostSummary;
  content: string;
};

function toBool(value: unknown) {
  if (typeof value === 'boolean') {
    return value;
  }
  if (typeof value === 'number') {
    return value === 1;
  }
  if (typeof value === 'string') {
    return ['1', 'true', 'yes', 'published'].includes(value.toLowerCase());
  }
  return false;
}

function toSafeDate(value: unknown) {
  if (typeof value === 'string' && !Number.isNaN(new Date(value).getTime())) {
    return value;
  }
  return new Date().toISOString().slice(0, 10);
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function toSafeCategory(value: unknown): Category {
  if (typeof value === 'object' && value !== null) {
    const slug = (value as Record<string, unknown>).slug;
    const name = (value as Record<string, unknown>).name;
    return toSafeCategory(slug ?? name);
  }

  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    if (!normalized) {
      return 'general';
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
    if (normalized === 'entertainment' || normalized === 'movies' || normalized === 'movie') {
      return 'entertainment';
    }

    return slugify(normalized);
  }

  return 'general';
}

function toSafeTags(value: unknown) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((tag) => {
      if (typeof tag === 'string') {
        return tag.trim();
      }
      if (typeof tag === 'object' && tag !== null) {
        const objectTag = tag as Record<string, unknown>;
        if (typeof objectTag.name === 'string') {
          return objectTag.name.trim();
        }
        if (typeof objectTag.slug === 'string') {
          return objectTag.slug.trim();
        }
      }
      return '';
    })
    .filter((tag): tag is string => tag.length > 0);
}

function normalizeImageUrl(value: unknown) {
  if (typeof value !== 'string' || !value.trim()) {
    return FALLBACK_COVER;
  }

  const image = value.trim();

  if (image.startsWith('http://') || image.startsWith('https://')) {
    return image;
  }
  if (image.startsWith('//')) {
    return `https:${image}`;
  }
  if (image.startsWith('/')) {
    return `${LARAVEL_BASE_URL}${image}`;
  }

  return image;
}

function normalizeFrontmatter(slug: string, data: Record<string, unknown>): PostFrontmatter {
  return {
    title: typeof data.title === 'string' && data.title.trim() ? data.title : slug.replace(/-/g, ' '),
    excerpt:
      typeof data.excerpt === 'string' && data.excerpt.trim()
        ? data.excerpt
        : 'Read the latest coverage from JanVarta.',
    author: typeof data.author === 'string' && data.author.trim() ? data.author : 'JanVarta Desk',
    date: toSafeDate(data.date),
    category: toSafeCategory(data.category),
    tags: toSafeTags(data.tags),
    coverImage: normalizeImageUrl(data.coverImage),
    featured: toBool(data.featured),
    trending: toBool(data.trending),
    popular: toBool(data.popular)
  };
}

function withReadingTime(slug: string, frontmatter: PostFrontmatter, rawContent: string): PostSummary {
  return {
    ...frontmatter,
    slug,
    readingTime: readingTime(rawContent).text
  };
}

function parseFrontmatterValue(rawValue: string): unknown {
  const value = rawValue.trim();
  if (!value) {
    return '';
  }

  if (value === 'true') {
    return true;
  }
  if (value === 'false') {
    return false;
  }

  const quotedMatch = value.match(/^["']([\s\S]*)["']$/);
  if (quotedMatch) {
    return quotedMatch[1];
  }

  if (value.startsWith('[') && value.endsWith(']')) {
    const inner = value.slice(1, -1).trim();
    if (!inner) {
      return [];
    }

    return inner
      .split(',')
      .map((item) => item.trim().replace(/^["']|["']$/g, ''))
      .filter((item) => item.length > 0);
  }

  return value;
}

function parseFrontmatter(raw: string) {
  if (!raw.startsWith('---')) {
    return { data: {} as Record<string, unknown>, content: raw };
  }

  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n?/);
  if (!match) {
    return { data: {} as Record<string, unknown>, content: raw };
  }

  const data: Record<string, unknown> = {};
  const frontmatterBlock = match[1];

  frontmatterBlock.split('\n').forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) {
      return;
    }

    const separatorIndex = trimmed.indexOf(':');
    if (separatorIndex <= 0) {
      return;
    }

    const key = trimmed.slice(0, separatorIndex).trim();
    const rawValue = trimmed.slice(separatorIndex + 1);
    data[key] = parseFrontmatterValue(rawValue);
  });

  return { data, content: raw.slice(match[0].length) };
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

  if (Array.isArray(record.articles)) {
    return record.articles.filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null);
  }

  return [];
}

function extractSingle(payload: unknown): Record<string, unknown> | null {
  if (typeof payload !== 'object' || payload === null) {
    return null;
  }

  const record = payload as Record<string, unknown>;

  if (typeof record.data === 'object' && record.data !== null && !Array.isArray(record.data)) {
    return record.data as Record<string, unknown>;
  }

  return record;
}

function normalizeApiArticle(raw: Record<string, unknown>): ApiNormalizedArticle | null {
  const title =
    (typeof raw.title === 'string' && raw.title.trim()) ||
    (typeof raw.title_en === 'string' && raw.title_en.trim()) ||
    (typeof raw.headline === 'string' && raw.headline.trim()) ||
    '';

  if (!title) {
    return null;
  }

  const content =
    (typeof raw.content === 'string' && raw.content) ||
    (typeof raw.content_en === 'string' && raw.content_en) ||
    (typeof raw.body === 'string' && raw.body) ||
    '';

  const excerpt =
    (typeof raw.excerpt === 'string' && raw.excerpt.trim()) ||
    (typeof raw.excerpt_en === 'string' && raw.excerpt_en.trim()) ||
    (typeof raw.summary === 'string' && raw.summary.trim()) ||
    content.slice(0, 180) ||
    'Read the latest coverage from JanVarta.';

  const slugValue =
    (typeof raw.slug === 'string' && raw.slug.trim()) ||
    (typeof raw.id === 'number' ? String(raw.id) : typeof raw.id === 'string' ? raw.id : '') ||
    slugify(title);

  const author =
    (typeof raw.author_name === 'string' && raw.author_name.trim()) ||
    (typeof raw.author === 'object' &&
    raw.author !== null &&
    typeof (raw.author as Record<string, unknown>).name === 'string'
      ? ((raw.author as Record<string, unknown>).name as string)
      : '') ||
    'JanVarta Desk';

  const date = toSafeDate(raw.published_at ?? raw.date ?? raw.created_at);
  const category = toSafeCategory(raw.category ?? raw.category_slug ?? raw.category_name);
  const tags = toSafeTags(raw.tags);
  const coverImage = normalizeImageUrl(raw.featured_image_url ?? raw.featured_image ?? raw.cover_image ?? raw.image);

  const readingTimeFromApi =
    typeof raw.reading_time === 'number'
      ? `${raw.reading_time} min read`
      : typeof raw.reading_time === 'string' && raw.reading_time.trim()
        ? raw.reading_time
        : readingTime(content || excerpt).text;

  return {
    summary: {
      slug: slugValue,
      title,
      excerpt,
      author,
      date,
      category,
      tags,
      coverImage,
      featured: toBool(raw.is_featured ?? raw.featured),
      trending: toBool(raw.is_trending ?? raw.trending),
      popular: toBool(raw.is_popular ?? raw.popular),
      readingTime: readingTimeFromApi
    },
    content: content || excerpt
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

async function getApiArticles(): Promise<ApiNormalizedArticle[]> {
  const payload = await fetchLaravelJson(LARAVEL_ARTICLES_ENDPOINT);
  if (!payload) {
    return [];
  }

  return extractCollection(payload).map(normalizeApiArticle).filter((item): item is ApiNormalizedArticle => item !== null);
}

async function getApiArticleBySlug(slug: string): Promise<ApiNormalizedArticle | null> {
  const singlePath = LARAVEL_SINGLE_ARTICLE_ENDPOINT.includes(':slug')
    ? LARAVEL_SINGLE_ARTICLE_ENDPOINT.replace(':slug', slug)
    : `${LARAVEL_SINGLE_ARTICLE_ENDPOINT.replace(/\/$/, '')}/${slug}`;
  const payload = await fetchLaravelJson(singlePath);

  if (payload) {
    const single = extractSingle(payload);
    if (single) {
      const normalized = normalizeApiArticle(single);
      if (normalized) {
        return normalized;
      }
    }
  }

  const articles = await getApiArticles();
  return articles.find((item) => item.summary.slug === slug) ?? null;
}

async function getPostFiles() {
  try {
    const files = await fs.readdir(CONTENT_DIR);
    return files.filter((file) => file.endsWith('.md') || file.endsWith('.mdx'));
  } catch {
    return [];
  }
}

async function getAllPostsFromFilesystem(): Promise<PostSummary[]> {
  const files = await getPostFiles();

  const posts = await Promise.all(
    files.map(async (file) => {
      const slug = file.replace(/\.mdx?$/, '');
      try {
        const filePath = path.join(CONTENT_DIR, file);
        const raw = await fs.readFile(filePath, 'utf-8');
        const { data, content } = parseFrontmatter(raw);
        return withReadingTime(slug, normalizeFrontmatter(slug, data as Record<string, unknown>), content);
      } catch {
        return null;
      }
    })
  );

  return posts
    .filter((post): post is PostSummary => post !== null)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

async function compilePostContent(source: string) {
  try {
    const { compileMDX } = await import('next-mdx-remote/rsc');
    const { content } = await compileMDX({
      source,
      options: {
        parseFrontmatter: false,
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [rehypeSlug]
        }
      }
    });

    return content;
  } catch {
    return source;
  }
}

async function getPostBySlugFromFilesystem(slug: string): Promise<PostDetail | null> {
  try {
    const fullPathMdx = path.join(CONTENT_DIR, `${slug}.mdx`);
    const fullPathMd = path.join(CONTENT_DIR, `${slug}.md`);

    let raw = '';

    try {
      raw = await fs.readFile(fullPathMdx, 'utf-8');
    } catch {
      raw = await fs.readFile(fullPathMd, 'utf-8');
    }

    const { content, data } = parseFrontmatter(raw);
    const frontmatter = normalizeFrontmatter(slug, data as Record<string, unknown>);
    const compiledContent = await compilePostContent(content);

    return {
      ...frontmatter,
      slug,
      content: compiledContent,
      readingTime: readingTime(content).text
    };
  } catch {
    return null;
  }
}

export async function getAllPosts(): Promise<PostSummary[]> {
  const apiArticles = await getApiArticles();
  if (apiArticles.length > 0) {
    return apiArticles
      .map((item) => item.summary)
      .sort((a, b) => +new Date(b.date) - +new Date(a.date));
  }

  return getAllPostsFromFilesystem();
}

export async function getFeaturedPost() {
  const posts = await getAllPosts();
  return posts.find((post) => post.featured) ?? posts[0];
}

export async function getTrendingPosts(limit = 6) {
  const posts = await getAllPosts();
  return posts.filter((post) => post.trending).slice(0, limit);
}

export async function getPopularPosts(limit = 5) {
  const posts = await getAllPosts();
  return posts.filter((post) => post.popular).slice(0, limit);
}

export async function getLatestPosts(limit = 6, page = 1) {
  const posts = await getAllPosts();
  const start = (page - 1) * limit;
  const end = start + limit;
  const pageItems = posts.slice(start, end);

  return {
    posts: pageItems,
    totalPages: Math.max(1, Math.ceil(posts.length / limit)),
    currentPage: page
  };
}

export async function getCategoryPosts(category: Category) {
  const posts = await getAllPosts();
  return posts.filter((post) => post.category === category);
}

export async function getRelatedPosts(slug: string, category: Category, limit = 3) {
  const posts = await getCategoryPosts(category);
  return posts.filter((post) => post.slug !== slug).slice(0, limit);
}

export async function searchPosts(query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return [];
  }

  const posts = await getAllPosts();
  return posts.filter((post) => {
    const haystack = [post.title, post.excerpt, post.tags.join(' '), post.author, post.category].join(' ').toLowerCase();
    return haystack.includes(normalized);
  });
}

export async function getTagCounts(limit = 10) {
  const posts = await getAllPosts();
  const map = new Map<string, number>();

  posts.forEach((post) => {
    post.tags.forEach((tag) => {
      map.set(tag, (map.get(tag) ?? 0) + 1);
    });
  });

  return Array.from(map.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export async function getPostBySlug(slug: string): Promise<PostDetail | null> {
  const apiArticle = await getApiArticleBySlug(slug);
  if (apiArticle) {
    const compiledContent = await compilePostContent(apiArticle.content);
    return {
      ...apiArticle.summary,
      content: compiledContent,
      readingTime: apiArticle.summary.readingTime
    };
  }

  return getPostBySlugFromFilesystem(slug);
}
