import { useEffect, useState, useRef, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/lib/supabase";
import { ArrowLeft, Calendar, Eye, Loader2, Share2, MessageSquare, ExternalLink } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import type { Blog } from "@/types";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";

export default function Blog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<Blog[]>([]);
  const [readingProgress, setReadingProgress] = useState(0);
  const articleRef = useRef<HTMLDivElement>(null);

  // Calculate reading time
  const calculateReadingTime = useCallback(() => {
    if (!blog?.content) return 0;
    const words = blog.content.split(/\s+/).length;
    return Math.ceil(words / 200); // Assuming 200 words per minute
  }, [blog]);

  // Update reading progress
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const article = articleRef.current;
          if (!article) return;
          
          const progress = (article.scrollTop / (article.scrollHeight - article.clientHeight)) * 100;
          setReadingProgress(Math.min(Math.max(progress, 0), 100));
        }
      },
      { threshold: 1 }
    );

    const article = articleRef.current;
    if (article) {
      observer.observe(article);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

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
          // Don't throw error here as we still want to show the blog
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

        // Fetch related posts
        const { data: related, error: relatedError } = await supabase
          .from("blogs")
          .select("*")
          .neq("id", id)
          .order("created_at", { ascending: false })
          .limit(3);

        if (!relatedError) {
          setRelatedPosts(related || []);
        }
      } catch (err) {
        console.error("Error fetching blog:", err);
        setError(err instanceof Error ? err.message : "Failed to load blog post");
        toast.error("Failed to load blog post");
        navigate("/blogs");
      } finally {
        setLoading(false);
      }
    }

    fetchBlog();
  }, [id, navigate]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: blog?.title,
        text: blog?.excerpt || blog?.title,
        url: window.location.href
      }).catch(console.error);
    } else {
      toast.info("Share functionality not available on this browser");
    }
  };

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
        <meta property="og:type" content="article" />
        <meta property="article:published_time" content={blog.created_at} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={blog.title} />
        <meta name="twitter:description" content={blog.excerpt || blog.title} />
      </Helmet>

      <div className="pt-32 pb-16">
        <div className="container mx-auto px-2">
          <div className="mx-auto">
            <div className="flex items-center justify-between mb-8">
              <Link to="/blogs">
                <Button variant="outline" className="border-olive/20 text-olive hover:bg-olive/10">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Blogs
                </Button>
              </Link>
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  className="border-olive/20 text-olive hover:bg-olive/10"
                  onClick={handleShare}
                >
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
                </Button>
                <Button
                  variant="outline"
                  className="border-olive/20 text-olive hover:bg-olive/10"
                  onClick={() => window.open(blog.featured_image, '_blank')}
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View Image
                </Button>
              </div>
            </div>

            <article ref={articleRef} className="glass-card border-olive/10 p-8">
              {/* Reading Progress */}
              <div className="mb-4">
                <div className="w-full h-1 bg-olive/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-olive transition-all duration-1000"
                    style={{ width: `${readingProgress}%` }}
                  />
                </div>
              </div>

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
                <div className="flex items-center gap-2">
                  <MessageSquare size={14} />
                  <span>{blog.comments_count || 0} comments</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs bg-olive/10 px-2 py-1 rounded-full">
                    {calculateReadingTime()} min read
                  </span>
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
                className="prose prose-invert max-w-none dark:prose-invert"
                dangerouslySetInnerHTML={{ __html: blog.content }}
              />
            </article>

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mt-12"
              >
                <h2 className="text-2xl font-bold text-white mb-6">Related Posts</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedPosts.map((post) => (
                    <motion.div
                      key={post.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      className="glass-card border-olive/10 p-4 hover:border-olive/30 transition-all"
                    >
                      <Link to={`/blog/${post.id}`} className="block">
                        <h3 className="text-xl font-semibold text-white mb-2">{post.title}</h3>
                        <p className="text-olive-light line-clamp-2">{post.excerpt}</p>
                        <div className="flex items-center gap-2 text-sm text-olive-light mt-2">
                          <Calendar size={12} />
                          <span>{format(new Date(post.created_at), "MMM d, yyyy")}</span>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}