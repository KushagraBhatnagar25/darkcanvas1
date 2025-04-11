
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Briefcase, Plus, Edit, Trash2, Search, FilterX } from "lucide-react";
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

type DemoWork = {
  id: string;
  title: string;
  slug: string;
  client: string | null;
  created_at: string;
  updated_at: string;
};

const AdminDemoWorks = () => {
  const [demoWorks, setDemoWorks] = useState<DemoWork[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDemoWorks = async () => {
      try {
        const supabaseAny = supabase as any;
        const { data, error } = await supabaseAny
          .from("demo_works")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;
        setDemoWorks(data || []);
      } catch (error) {
        console.error("Error fetching demo works:", error);
        toast.error("Failed to load demo works");
      } finally {
        setLoading(false);
      }
    };

    fetchDemoWorks();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this demo work?")) return;

    try {
      const supabaseAny = supabase as any;
      const { error } = await supabaseAny.from("demo_works").delete().eq("id", id);

      if (error) throw error;

      setDemoWorks(demoWorks.filter((work) => work.id !== id));
      toast.success("Demo work deleted successfully");
    } catch (error) {
      console.error("Error deleting demo work:", error);
      toast.error("Failed to delete demo work");
    }
  };

  const filteredDemoWorks = demoWorks.filter((work) =>
    work.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (work.client && work.client.toLowerCase().includes(searchTerm.toLowerCase())) ||
    work.slug.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Helmet>
        <title>Manage Demo Works | Napps.in</title>
        <meta name="description" content="Manage demo works for Napps.in website" />
      </Helmet>

      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-olive mb-2">Manage Demo Works</h1>
            <p className="text-olive-light">Create, edit and delete demo works for your website.</p>
          </div>
          <Button 
            onClick={() => navigate("/admin/demo-works/new")} 
            className="bg-olive hover:bg-olive-dark text-dark whitespace-nowrap"
          >
            <Plus size={18} className="mr-2" /> New Demo Work
          </Button>
        </div>

        <Card className="bg-dark-100 border-olive/10">
          <CardHeader>
            <CardTitle className="text-olive">Demo Works</CardTitle>
            <CardDescription className="text-olive-light">
              You have {demoWorks.length} demo works in total.
            </CardDescription>
            <div className="flex items-center gap-2 mt-4">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-olive-light" />
                <Input
                  type="search"
                  placeholder="Search demo works..."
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
              <div className="text-center py-8 text-olive-light">Loading demo works...</div>
            ) : filteredDemoWorks.length === 0 ? (
              <div className="text-center py-8 text-olive-light">
                {searchTerm ? "No demo works found matching your search." : "No demo works found. Create your first one!"}
              </div>
            ) : (
              <div className="rounded-md border border-olive/10 overflow-hidden">
                <Table>
                  <TableHeader className="bg-dark-200">
                    <TableRow>
                      <TableHead className="text-olive w-[50%]">Title</TableHead>
                      <TableHead className="text-olive">Client</TableHead>
                      <TableHead className="text-olive">Date</TableHead>
                      <TableHead className="text-olive text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredDemoWorks.map((work) => (
                      <TableRow key={work.id} className="border-olive/10 hover:bg-dark-200/80">
                        <TableCell className="font-medium text-white">
                          <div className="flex items-center">
                            <Briefcase size={16} className="mr-2 text-olive" />
                            {work.title}
                          </div>
                          <div className="text-sm text-olive-light mt-1">
                            /{work.slug}
                          </div>
                        </TableCell>
                        <TableCell className="text-olive-light">
                          {work.client || "N/A"}
                        </TableCell>
                        <TableCell className="text-olive-light">
                          {format(new Date(work.created_at), "MMM d, yyyy")}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => navigate(`/admin/demo-works/edit/${work.id}`)}
                              className="h-8 w-8 text-olive-light hover:text-olive"
                            >
                              <Edit size={16} />
                              <span className="sr-only">Edit</span>
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(work.id)}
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

export default AdminDemoWorks;
