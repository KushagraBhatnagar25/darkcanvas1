-- Add views column to blogs table
ALTER TABLE blogs
ADD COLUMN IF NOT EXISTS views INTEGER DEFAULT 0;

-- Create function to increment views
CREATE OR REPLACE FUNCTION increment_blog_views(blog_id UUID)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    UPDATE blogs
    SET views = views + 1
    WHERE id = blog_id;
END;
$$;
