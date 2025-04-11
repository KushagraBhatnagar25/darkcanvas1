
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { 
  Mail, Search, FilterX, Eye, Trash2, 
  CheckCircle, XCircle, AlertCircle 
} from "lucide-react";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

type ContactSubmission = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  status: string;
  created_at: string;
  updated_at: string;
};

const AdminContacts = () => {
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedContact, setSelectedContact] = useState<ContactSubmission | null>(null);
  const [openDialog, setOpenDialog] = useState(false);

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const supabaseAny = supabase as any;
        const { data, error } = await supabaseAny
          .from("contact_submissions")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;
        setContacts(data || []);
      } catch (error) {
        console.error("Error fetching contacts:", error);
        toast.error("Failed to load contact submissions");
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this contact submission?")) return;

    try {
      const supabaseAny = supabase as any;
      const { error } = await supabaseAny.from("contact_submissions").delete().eq("id", id);

      if (error) throw error;

      setContacts(contacts.filter((contact) => contact.id !== id));
      toast.success("Contact submission deleted successfully");
    } catch (error) {
      console.error("Error deleting contact:", error);
      toast.error("Failed to delete contact submission");
    }
  };

  const updateContactStatus = async (id: string, status: string) => {
    try {
      const supabaseAny = supabase as any;
      const { error } = await supabaseAny
        .from("contact_submissions")
        .update({ status, updated_at: new Date().toISOString() })
        .eq("id", id);

      if (error) throw error;

      setContacts(
        contacts.map((contact) =>
          contact.id === id ? { ...contact, status } : contact
        )
      );
      
      if (selectedContact && selectedContact.id === id) {
        setSelectedContact({ ...selectedContact, status });
      }
      
      toast.success(`Contact marked as ${status}`);
    } catch (error) {
      console.error("Error updating contact status:", error);
      toast.error("Failed to update contact status");
    }
  };

  const viewContact = (contact: ContactSubmission) => {
    setSelectedContact(contact);
    setOpenDialog(true);
  };

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (contact.phone && contact.phone.includes(searchTerm)) ||
    contact.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "new":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-500/20 text-blue-500">
            <AlertCircle size={12} /> New
          </span>
        );
      case "replied":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500/20 text-green-500">
            <CheckCircle size={12} /> Replied
          </span>
        );
      case "spam":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-500/20 text-red-500">
            <XCircle size={12} /> Spam
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-olive/20 text-olive">
            {status}
          </span>
        );
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Submissions | Napps.in</title>
        <meta name="description" content="Manage contact form submissions for Napps.in website" />
      </Helmet>

      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-olive mb-2">Contact Submissions</h1>
          <p className="text-olive-light">Manage contact form submissions from your website.</p>
        </div>

        <Card className="bg-dark-100 border-olive/10">
          <CardHeader>
            <CardTitle className="text-olive">Contact Submissions</CardTitle>
            <CardDescription className="text-olive-light">
              You have {contacts.length} contact submissions in total.
            </CardDescription>
            <div className="flex items-center gap-2 mt-4">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-olive-light" />
                <Input
                  type="search"
                  placeholder="Search contacts..."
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
              <div className="text-center py-8 text-olive-light">Loading contact submissions...</div>
            ) : filteredContacts.length === 0 ? (
              <div className="text-center py-8 text-olive-light">
                {searchTerm ? "No contact submissions found matching your search." : "No contact submissions found."}
              </div>
            ) : (
              <div className="rounded-md border border-olive/10 overflow-hidden">
                <Table>
                  <TableHeader className="bg-dark-200">
                    <TableRow>
                      <TableHead className="text-olive w-[30%]">Name</TableHead>
                      <TableHead className="text-olive w-[25%]">Email</TableHead>
                      <TableHead className="text-olive">Status</TableHead>
                      <TableHead className="text-olive">Date</TableHead>
                      <TableHead className="text-olive text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredContacts.map((contact) => (
                      <TableRow key={contact.id} className="border-olive/10 hover:bg-dark-200/80">
                        <TableCell className="font-medium text-white">
                          <div className="flex items-center">
                            <Mail size={16} className="mr-2 text-olive" />
                            {contact.name}
                          </div>
                        </TableCell>
                        <TableCell className="text-olive-light">
                          <a
                            href={`mailto:${contact.email}`}
                            className="hover:underline"
                          >
                            {contact.email}
                          </a>
                        </TableCell>
                        <TableCell>
                          {getStatusBadge(contact.status)}
                        </TableCell>
                        <TableCell className="text-olive-light">
                          {format(new Date(contact.created_at), "MMM d, yyyy")}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => viewContact(contact)}
                              className="h-8 w-8 text-olive-light hover:text-olive"
                            >
                              <Eye size={16} />
                              <span className="sr-only">View</span>
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(contact.id)}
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

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="sm:max-w-lg bg-dark-100 text-white border-olive/20">
          <DialogHeader>
            <DialogTitle className="text-olive">Contact Details</DialogTitle>
            <DialogDescription className="text-olive-light">
              View details of the contact submission.
            </DialogDescription>
          </DialogHeader>
          
          {selectedContact && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium text-olive-light mb-1">Name</h4>
                  <p className="text-white">{selectedContact.name}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-olive-light mb-1">Email</h4>
                  <p className="text-white">
                    <a href={`mailto:${selectedContact.email}`} className="hover:underline">
                      {selectedContact.email}
                    </a>
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-olive-light mb-1">Phone</h4>
                  <p className="text-white">
                    {selectedContact.phone ? (
                      <a href={`tel:${selectedContact.phone}`} className="hover:underline">
                        {selectedContact.phone}
                      </a>
                    ) : (
                      "N/A"
                    )}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-olive-light mb-1">Date</h4>
                  <p className="text-white">
                    {format(new Date(selectedContact.created_at), "MMM d, yyyy 'at' h:mm a")}
                  </p>
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-medium text-olive-light mb-2">Message</h4>
                <div className="p-3 bg-dark-200 rounded-md text-white whitespace-pre-wrap">
                  {selectedContact.message}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-olive-light mb-2">Current Status</h4>
                <div className="flex items-center">
                  {getStatusBadge(selectedContact.status)}
                </div>
              </div>
            </div>
          )}
          
          <DialogFooter className="flex flex-col sm:flex-row gap-2 sm:justify-between sm:space-x-0">
            <div className="flex gap-2">
              {selectedContact && selectedContact.status !== "new" && (
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => updateContactStatus(selectedContact.id, "new")}
                  className="border-blue-500/50 text-blue-500 hover:bg-blue-500/10"
                >
                  <AlertCircle size={16} className="mr-2" />
                  Mark as New
                </Button>
              )}
              {selectedContact && selectedContact.status !== "replied" && (
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => updateContactStatus(selectedContact.id, "replied")}
                  className="border-green-500/50 text-green-500 hover:bg-green-500/10"
                >
                  <CheckCircle size={16} className="mr-2" />
                  Mark as Replied
                </Button>
              )}
              {selectedContact && selectedContact.status !== "spam" && (
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => updateContactStatus(selectedContact.id, "spam")}
                  className="border-red-500/50 text-red-500 hover:bg-red-500/10"
                >
                  <XCircle size={16} className="mr-2" />
                  Mark as Spam
                </Button>
              )}
            </div>
            <Button 
              variant="default" 
              onClick={() => setOpenDialog(false)}
              className="bg-olive hover:bg-olive-dark text-dark"
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AdminContacts;
