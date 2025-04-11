import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { BlogCard } from "./BlogCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Blog } from "@/types";

export function BlogsSection() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        setLoading(true);
        setError(null);

        const { data, error } = await supabase
          .from("blogs")
          .select("*")
          .eq("published", true)
          .order("published_at", { ascending: false })
          .limit(6);

        if (error) throw error;

        setBlogs(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
        console.error("Error fetching blogs:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchBlogs();
  }, []);

  if (loading) {
    return (
      <section className="py-16 px-6 md:px-12 bg-dark-100">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Latest <span className="text-gradient-olive">Blog Posts</span>
            </h2>
            <p className="text-olive-light max-w-2xl mx-auto">
              Stay updated with our latest insights and articles
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-dark-200 border border-olive/10 rounded-lg overflow-hidden animate-pulse">
                <div className="aspect-video bg-dark-300" />
                <div className="p-6">
                  <div className="h-6 bg-dark-300 rounded w-3/4 mb-4" />
                  <div className="h-4 bg-dark-300 rounded w-full mb-2" />
                  <div className="h-4 bg-dark-300 rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-16 px-6 md:px-12 bg-dark-100">
        <div className="container mx-auto">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Latest <span className="text-gradient-olive">Blog Posts</span>
            </h2>
            <p className="text-red-500">Error: {error}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-6 md:px-12 bg-dark-100">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Latest <span className="text-gradient-olive">Blog Posts</span>
          </h2>
          <p className="text-olive-light max-w-2xl mx-auto">
            Stay updated with our latest insights and articles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blogs.map((blog) => (
            <BlogCard
              key={blog.id}
              id={blog.id}
              title={blog.title}
              excerpt={blog.excerpt || ""}
              featured_image={blog.featured_image}
              published_at={blog.published_at}
              slug={blog.slug}
              views={blog.views}
            />
          ))}
        </div>

        <div className="text-center">
          <Link to="/blogs">
            <Button className="bg-olive hover:bg-olive-dark text-dark">
              View All Posts
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
} 