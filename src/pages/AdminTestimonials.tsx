
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { MessageSquare, Star, Plus, Edit, Trash2, Search, FilterX } from "lucide-react";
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

type Testimonial = {
  id: string;
  client_name: string;
  company: string | null;
  position: string | null;
  rating: number | null;
  created_at: string;
  updated_at: string;
};

const AdminTestimonials = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const supabaseAny = supabase as any;
        const { data, error } = await supabaseAny
          .from("testimonials")
          .select("*")
          .order("display_order", { ascending: true });

        if (error) throw error;
        setTestimonials(data || []);
      } catch (error) {
        console.error("Error fetching testimonials:", error);
        toast.error("Failed to load testimonials");
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this testimonial?")) return;

    try {
      const supabaseAny = supabase as any;
      const { error } = await supabaseAny.from("testimonials").delete().eq("id", id);

      if (error) throw error;

      setTestimonials(testimonials.filter((testimonial) => testimonial.id !== id));
      toast.success("Testimonial deleted successfully");
    } catch (error) {
      console.error("Error deleting testimonial:", error);
      toast.error("Failed to delete testimonial");
    }
  };

  const filteredTestimonials = testimonials.filter((testimonial) =>
    testimonial.client_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (testimonial.company && testimonial.company.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const renderStars = (rating: number | null) => {
    if (!rating) return "N/A";
    
    return (
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={14}
            className={i < rating ? "text-yellow-500 fill-yellow-500" : "text-olive-light"}
          />
        ))}
      </div>
    );
  };

  return (
    <>
      <Helmet>
        <title>Manage Testimonials | Napps.in</title>
        <meta name="description" content="Manage testimonials for Napps.in website" />
      </Helmet>

      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-olive mb-2">Manage Testimonials</h1>
            <p className="text-olive-light">Create, edit and delete testimonials for your website.</p>
          </div>
          <Button 
            onClick={() => navigate("/admin/testimonials/new")} 
            className="bg-olive hover:bg-olive-dark text-dark whitespace-nowrap"
          >
            <Plus size={18} className="mr-2" /> New Testimonial
          </Button>
        </div>

        <Card className="bg-dark-100 border-olive/10">
          <CardHeader>
            <CardTitle className="text-olive">Testimonials</CardTitle>
            <CardDescription className="text-olive-light">
              You have {testimonials.length} testimonials in total.
            </CardDescription>
            <div className="flex items-center gap-2 mt-4">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-olive-light" />
                <Input
                  type="search"
                  placeholder="Search testimonials..."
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
              <div className="text-center py-8 text-olive-light">Loading testimonials...</div>
            ) : filteredTestimonials.length === 0 ? (
              <div className="text-center py-8 text-olive-light">
                {searchTerm ? "No testimonials found matching your search." : "No testimonials found. Create your first one!"}
              </div>
            ) : (
              <div className="rounded-md border border-olive/10 overflow-hidden">
                <Table>
                  <TableHeader className="bg-dark-200">
                    <TableRow>
                      <TableHead className="text-olive w-[40%]">Client</TableHead>
                      <TableHead className="text-olive">Position/Company</TableHead>
                      <TableHead className="text-olive">Rating</TableHead>
                      <TableHead className="text-olive text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTestimonials.map((testimonial) => (
                      <TableRow key={testimonial.id} className="border-olive/10 hover:bg-dark-200/80">
                        <TableCell className="font-medium text-white">
                          <div className="flex items-center">
                            <MessageSquare size={16} className="mr-2 text-olive" />
                            {testimonial.client_name}
                          </div>
                        </TableCell>
                        <TableCell className="text-olive-light">
                          {testimonial.position ? `${testimonial.position}` : ""}
                          {testimonial.position && testimonial.company ? " at " : ""}
                          {testimonial.company ? `${testimonial.company}` : ""}
                          {!testimonial.position && !testimonial.company && "N/A"}
                        </TableCell>
                        <TableCell>
                          {renderStars(testimonial.rating)}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => navigate(`/admin/testimonials/edit/${testimonial.id}`)}
                              className="h-8 w-8 text-olive-light hover:text-olive"
                            >
                              <Edit size={16} />
                              <span className="sr-only">Edit</span>
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(testimonial.id)}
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

export default AdminTestimonials;
