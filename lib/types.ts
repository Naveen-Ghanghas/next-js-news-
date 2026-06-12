export type Category = string;

export interface CategoryListingItem {
  slug: Category;
  label: string;
  description: string;
}

export interface PostFrontmatter {
  title: string;
  excerpt: string;
  author: string;
  date: string;
  category: Category;
  tags: string[];
  coverImage: string;
  featured?: boolean;
  trending?: boolean;
  popular?: boolean;
}

export interface PostSummary extends PostFrontmatter {
  slug: string;
  readingTime: string;
}

export interface PostDetail extends PostSummary {
  content: React.ReactNode;
}
