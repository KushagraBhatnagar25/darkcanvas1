
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Users, Plus, Edit, Trash2, Search, FilterX, CheckCircle, XCircle } from "lucide-react";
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

type Client = {
  id: string;
  name: string;
  website: string | null;
  active: boolean;
  created_at: string;
  updated_at: string;
};

const AdminClients = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const supabaseAny = supabase as any;
        const { data, error } = await supabaseAny
          .from("clients")
          .select("*")
          .order("name", { ascending: true });

        if (error) throw error;
        setClients(data || []);
      } catch (error) {
        console.error("Error fetching clients:", error);
        toast.error("Failed to load clients");
      } finally {
        setLoading(false);
      }
    };

    fetchClients();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this client?")) return;

    try {
      const supabaseAny = supabase as any;
      const { error } = await supabaseAny.from("clients").delete().eq("id", id);

      if (error) throw error;

      setClients(clients.filter((client) => client.id !== id));
      toast.success("Client deleted successfully");
    } catch (error) {
      console.error("Error deleting client:", error);
      toast.error("Failed to delete client");
    }
  };

  const toggleClientStatus = async (id: string, currentStatus: boolean) => {
    try {
      const supabaseAny = supabase as any;
      const { error } = await supabaseAny
        .from("clients")
        .update({ active: !currentStatus, updated_at: new Date().toISOString() })
        .eq("id", id);

      if (error) throw error;

      setClients(
        clients.map((client) =>
          client.id === id ? { ...client, active: !currentStatus } : client
        )
      );
      
      toast.success(`Client ${!currentStatus ? "activated" : "deactivated"} successfully`);
    } catch (error) {
      console.error("Error updating client status:", error);
      toast.error("Failed to update client status");
    }
  };

  const filteredClients = clients.filter((client) =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (client.website && client.website.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <>
      <Helmet>
        <title>Manage Clients | Napps.in</title>
        <meta name="description" content="Manage clients for Napps.in website" />
      </Helmet>

      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-olive mb-2">Manage Clients</h1>
            <p className="text-olive-light">Create, edit and delete clients for your website.</p>
          </div>
          <Button 
            onClick={() => navigate("/admin/clients/new")} 
            className="bg-olive hover:bg-olive-dark text-dark whitespace-nowrap"
          >
            <Plus size={18} className="mr-2" /> New Client
          </Button>
        </div>

        <Card className="bg-dark-100 border-olive/10">
          <CardHeader>
            <CardTitle className="text-olive">Clients</CardTitle>
            <CardDescription className="text-olive-light">
              You have {clients.length} clients in total.
            </CardDescription>
            <div className="flex items-center gap-2 mt-4">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-olive-light" />
                <Input
                  type="search"
                  placeholder="Search clients..."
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
              <div className="text-center py-8 text-olive-light">Loading clients...</div>
            ) : filteredClients.length === 0 ? (
              <div className="text-center py-8 text-olive-light">
                {searchTerm ? "No clients found matching your search." : "No clients found. Create your first one!"}
              </div>
            ) : (
              <div className="rounded-md border border-olive/10 overflow-hidden">
                <Table>
                  <TableHeader className="bg-dark-200">
                    <TableRow>
                      <TableHead className="text-olive w-[40%]">Name</TableHead>
                      <TableHead className="text-olive">Website</TableHead>
                      <TableHead className="text-olive">Status</TableHead>
                      <TableHead className="text-olive text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredClients.map((client) => (
                      <TableRow key={client.id} className="border-olive/10 hover:bg-dark-200/80">
                        <TableCell className="font-medium text-white">
                          <div className="flex items-center">
                            <Users size={16} className="mr-2 text-olive" />
                            {client.name}
                          </div>
                        </TableCell>
                        <TableCell className="text-olive-light">
                          {client.website ? (
                            <a 
                              href={client.website.startsWith('http') ? client.website : `https://${client.website}`} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="hover:underline"
                            >
                              {client.website}
                            </a>
                          ) : (
                            "N/A"
                          )}
                        </TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              client.active
                                ? "bg-green-500/20 text-green-500"
                                : "bg-red-500/20 text-red-500"
                            }`}
                          >
                            {client.active ? "Active" : "Inactive"}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => toggleClientStatus(client.id, client.active)}
                              className={`h-8 w-8 ${
                                client.active
                                  ? "text-red-500 hover:text-red-400"
                                  : "text-green-500 hover:text-green-400"
                              }`}
                            >
                              {client.active ? (
                                <XCircle size={16} />
                              ) : (
                                <CheckCircle size={16} />
                              )}
                              <span className="sr-only">
                                {client.active ? "Deactivate" : "Activate"}
                              </span>
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => navigate(`/admin/clients/edit/${client.id}`)}
                              className="h-8 w-8 text-olive-light hover:text-olive"
                            >
                              <Edit size={16} />
                              <span className="sr-only">Edit</span>
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(client.id)}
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

export default AdminClients;
