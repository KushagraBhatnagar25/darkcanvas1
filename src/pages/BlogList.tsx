import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/lib/supabase";
import { BlogCard } from "@/components/BlogCard";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Blog } from "@/types";
import Navbar from "@/components/Navbar";

const ITEMS_PER_PAGE = 9;

export default function BlogList() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        setLoading(true);
        setError(null);

        // First, get the total count
        const { count } = await supabase
          .from("blogs")
          .select("*", { count: "exact", head: true })
          .eq("published", true);

        if (count) {
          setTotalPages(Math.ceil(count / ITEMS_PER_PAGE));
        }

        // Then fetch the paginated data
        const { data, error } = await supabase
          .from("blogs")
          .select("*")
          .eq("published", true)
          .order("published_at", { ascending: false })
          .range(
            (currentPage - 1) * ITEMS_PER_PAGE,
            currentPage * ITEMS_PER_PAGE - 1
          );

        if (error) throw error;
        setBlogs(data || []);
      } catch (err) {
        console.error("Error fetching blogs:", err);
        setError(err instanceof Error ? err.message : "Failed to fetch blogs");
      } finally {
        setLoading(false);
      }
    }

    fetchBlogs();
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      <Helmet>
        <title>Blog | Napps.in</title>
        <meta name="description" content="Read our latest blog posts about software development, technology, and business insights." />
      </Helmet>

      <div className="pt-32 pb-16 px-6 md:px-12">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-8">
            <Link to="/">
              <Button variant="outline" className="border-olive/20 text-olive hover:bg-olive/10">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-white">Blog Posts</h1>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(ITEMS_PER_PAGE)].map((_, i) => (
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
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-500 mb-4">{error}</p>
              <Button onClick={() => window.location.reload()}>Try Again</Button>
            </div>
          ) : (
            <>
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

              {totalPages > 1 && (
                <div className="flex justify-center gap-2">
                  <Button
                    variant="outline"
                    className="border-olive/20 text-olive hover:bg-olive/10"
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <span className="flex items-center px-4 text-olive-light">
                    Page {currentPage} of {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    className="border-olive/20 text-olive hover:bg-olive/10"
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
} 