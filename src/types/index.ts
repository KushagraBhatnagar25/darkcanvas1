export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  featured_image: string;
  created_at: string;
  updated_at: string;
  views: number;
  comments_count: number;
  author?: {
    name: string;
  };
};