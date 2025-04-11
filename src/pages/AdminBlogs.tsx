
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { FileText, Plus, Edit, Trash2, Search, FilterX } from "lucide-react";
import { format } from "date-fns";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Blog = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  published: boolean;
  created_at: string;
  updated_at: string;
};

const AdminBlogs = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const supabaseAny = supabase as any;
        const { data, error } = await supabaseAny
          .from("blogs")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;
        setBlogs(data || []);
      } catch (error) {
        console.error("Error fetching blogs:", error);
        toast.error("Failed to load blogs");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this blog post?")) return;

    try {
      const supabaseAny = supabase as any;
      const { error } = await supabaseAny.from("blogs").delete().eq("id", id);

      if (error) throw error;

      setBlogs(blogs.filter((blog) => blog.id !== id));
      toast.success("Blog post deleted successfully");
    } catch (error) {
      console.error("Error deleting blog:", error);
      toast.error("Failed to delete blog post");
    }
  };

  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog.slug.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Helmet>
        <title>Manage Blogs | Napps.in</title>
        <meta name="description" content="Manage blog posts for Napps.in website" />
      </Helmet>

      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-olive mb-2">Manage Blogs</h1>
            <p className="text-olive-light">Create, edit and delete blog posts for your website.</p>
          </div>
          <Button 
            onClick={() => navigate("/admin/blogs/new")} 
            className="bg-olive hover:bg-olive-dark text-dark whitespace-nowrap"
          >
            <Plus size={18} className="mr-2" /> New Blog Post
          </Button>
        </div>

        <Card className="bg-dark-100 border-olive/10">
          <CardHeader>
            <CardTitle className="text-olive">Blog Posts</CardTitle>
            <CardDescription className="text-olive-light">
              You have {blogs.length} blog posts in total.
            </CardDescription>
            <div className="flex items-center gap-2 mt-4">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-olive-light" />
                <Input
                  type="search"
                  placeholder="Search blog posts..."
                  className="pl-8 bg-dark-200 border-olive/20 text-white"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              {searchTerm && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSearchTerm("")}
                  className="text-olive-light hover:text-olive"
                >
                  <FilterX size={18} />
                  <span className="sr-only">Clear search</span>
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8 text-olive-light">Loading blog posts...</div>
            ) : filteredBlogs.length === 0 ? (
              <div className="text-center py-8 text-olive-light">
                {searchTerm ? "No blog posts found matching your search." : "No blog posts found. Create your first one!"}
              </div>
            ) : (
              <div className="rounded-md border border-olive/10 overflow-hidden">
                <Table>
                  <TableHeader className="bg-dark-200">
                    <TableRow>
                      <TableHead className="text-olive w-[50%]">Title</TableHead>
                      <TableHead className="text-olive">Status</TableHead>
                      <TableHead className="text-olive">Date</TableHead>
                      <TableHead className="text-olive text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredBlogs.map((blog) => (
                      <TableRow key={blog.id} className="border-olive/10 hover:bg-dark-200/80">
                        <TableCell className="font-medium text-white">
                          <div className="flex items-center">
                            <FileText size={16} className="mr-2 text-olive" />
                            {blog.title}
                          </div>
                          <div className="text-sm text-olive-light mt-1">
                            /{blog.slug}
                          </div>
                        </TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              blog.published
                                ? "bg-green-500/20 text-green-500"
                                : "bg-orange-500/20 text-orange-500"
                            }`}
                          >
                            {blog.published ? "Published" : "Draft"}
                          </span>
                        </TableCell>
                        <TableCell className="text-olive-light">
                          {format(new Date(blog.created_at), "MMM d, yyyy")}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => navigate(`/admin/blogs/edit/${blog.id}`)}
                              className="h-8 w-8 text-olive-light hover:text-olive"
                            >
                              <Edit size={16} />
                              <span className="sr-only">Edit</span>
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(blog.id)}
                              className="h-8 w-8 text-red-500 hover:text-red-400"
                            >
                              <Trash2 size={16} />
                              <span className="sr-only">Delete</span>
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default AdminBlogs;
