
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import { FileText, Plus, Search, Edit, Trash2 } from "lucide-react";

const AdminBlogs = () => {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  
  useEffect(() => {
    fetchBlogs();
  }, []);
  
  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("blogs")
        .select("*")
        .order("created_at", { ascending: false });
      
      if (error) throw error;
      setBlogs(data || []);
    } catch (error: any) {
      console.error("Error fetching blogs:", error);
      toast.error(`Failed to load blogs: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };
  
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this blog post?")) return;
    
    try {
      const { error } = await supabase
        .from("blogs")
        .delete()
        .eq("id", id);
      
      if (error) throw error;
      
      toast.success("Blog post deleted successfully");
      fetchBlogs();
    } catch (error: any) {
      console.error("Error deleting blog:", error);
      toast.error(`Failed to delete blog post: ${error.message}`);
    }
  };
  
  const filteredBlogs = blogs.filter(blog => 
    blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    blog.slug.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (blog.excerpt && blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()))
  );
  
  return (
    <>
      <Helmet>
        <title>Manage Blogs | Admin Dashboard</title>
      </Helmet>
      
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-olive mb-2">Manage Blogs</h1>
            <p className="text-olive-light">Create, edit, and manage your blog posts.</p>
          </div>
          
          <Button asChild>
            <Link to="/admin/blogs/new">
              <Plus className="mr-2 h-4 w-4" /> Add New Blog
            </Link>
          </Button>
        </div>
        
        <div className="flex items-center border border-olive/10 rounded-lg bg-dark-100 px-3 h-10 w-full md:max-w-xs">
          <Search className="h-4 w-4 text-olive-light mr-2 flex-shrink-0" />
          <Input
            type="text"
            placeholder="Search blogs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border-0 bg-transparent h-9 focus-visible:ring-0 focus-visible:ring-offset-0 text-olive-light"
          />
        </div>
        
        <div className="border border-olive/10 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-dark-100">
                <TableRow>
                  <TableHead className="text-olive w-[300px]">Title</TableHead>
                  <TableHead className="text-olive">Status</TableHead>
                  <TableHead className="text-olive">Date</TableHead>
                  <TableHead className="text-olive text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8 text-olive-light">
                      Loading blogs...
                    </TableCell>
                  </TableRow>
                ) : filteredBlogs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8 text-olive-light">
                      {searchQuery ? "No blogs match your search" : "No blogs found. Create your first blog post!"}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredBlogs.map((blog) => (
                    <TableRow key={blog.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <FileText size={16} className="text-olive" />
                          <span>{blog.title}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            blog.published
                              ? "bg-green-500/20 text-green-500"
                              : "bg-yellow-500/20 text-yellow-500"
                          }`}
                        >
                          {blog.published ? "Published" : "Draft"}
                        </span>
                      </TableCell>
                      <TableCell>
                        {new Date(blog.created_at).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0" asChild>
                            <Link to={`/admin/blogs/edit/${blog.id}`}>
                              <span className="sr-only">Edit</span>
                              <Edit size={16} />
                            </Link>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-red-500"
                            onClick={() => handleDelete(blog.id)}
                          >
                            <span className="sr-only">Delete</span>
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminBlogs;
