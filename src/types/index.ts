export type Blog = {
  id: string;
  title: string;
  content: string;
  excerpt: string | null;
  featured_image: string | null;
  published: boolean;
  published_at: string | null;
  slug: string;
  created_at: string;
  updated_at: string;
  views?: number;
}; 