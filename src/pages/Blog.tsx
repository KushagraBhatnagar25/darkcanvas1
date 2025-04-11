import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/lib/supabase";
import { ArrowLeft, Calendar, Eye, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import type { Blog } from "@/types";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";

export default function Blog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchBlog() {
      try {
        if (!id) {
          throw new Error("Blog ID is required");
        }

        // First, update the view count
        const { error: updateError } = await supabase.rpc('increment_blog_views', {
          blog_id: id
        });

        if (updateError) {
          console.error("Error updating view count:", updateError);
        }

        // Then fetch the blog data
        const { data, error } = await supabase
          .from("blogs")
          .select("*")
          .eq("id", id)
          .single();

        if (error) throw error;
        if (!data) throw new Error("Blog post not found");

        setBlog(data);
      } catch (err) {
        console.error("Error fetching blog:", err);
        setError(err instanceof Error ? err.message : "Failed to fetch blog post");
        toast.error("Failed to load blog post");
        navigate("/blogs");
      } finally {
        setLoading(false);
      }
    }

    fetchBlog();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark">
        <Navbar />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <Loader2 className="w-8 h-8 animate-spin text-olive" />
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen bg-dark">
        <Navbar />
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] gap-4">
          <p className="text-red-500">{error || "Blog post not found"}</p>
          <Link to="/blogs">
            <Button variant="outline" className="border-olive/20 text-olive hover:bg-olive/10">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blogs
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      <Helmet>
        <title>{blog.title} | Napps.in Blog</title>
        <meta name="description" content={blog.excerpt || blog.title} />
        <meta property="og:title" content={blog.title} />
        <meta property="og:description" content={blog.excerpt || blog.title} />
        {blog.featured_image && (
          <meta property="og:image" content={blog.featured_image} />
        )}
      </Helmet>

      <div className="pt-32 pb-16 px-6 md:px-12">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <Link to="/blogs">
              <Button variant="outline" className="mb-8 border-olive/20 text-olive hover:bg-olive/10">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Blogs
              </Button>
            </Link>

            <article className="glass-card border-olive/10 p-8">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{blog.title}</h1>
              
              <div className="flex items-center gap-4 text-sm text-olive-light/70 mb-8">
                <div className="flex items-center gap-2">
                  <Calendar size={14} />
                  <span>
                    {format(new Date(blog.created_at), "MMMM d, yyyy")}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Eye size={14} />
                  <span>{blog.views || 0} views</span>
                </div>
              </div>

              {blog.featured_image && (
                <div className="aspect-video rounded-lg overflow-hidden mb-8">
                  <img
                    src={blog.featured_image}
                    alt={blog.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div 
                className="prose prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: blog.content }}
              />
            </article>
          </div>
        </div>
      </div>
    </div>
  );
} 