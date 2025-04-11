
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { AlertCircle, Plus, Trash2, Mail } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";

const AdminUsers = () => {
  const [loading, setLoading] = useState(true);
  const [admins, setAdmins] = useState<any[]>([]);
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isAddingAdmin, setIsAddingAdmin] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAdmins();
    fetchCurrentUser();
  }, []);

  const fetchCurrentUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setCurrentUser(user);
  };

  const fetchAdmins = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const { data: { users }, error } = await supabase.auth.admin.listUsers();
      
      if (error) {
        throw error;
      }
      
      setAdmins(users || []);
    } catch (error) {
      console.error("Error fetching admins:", error);
      setError("Failed to load admin users. You may not have sufficient permissions.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddAdmin = async () => {
    if (!newAdminEmail) {
      toast.error("Please enter an email address");
      return;
    }

    setIsAddingAdmin(true);
    setError(null);
    
    try {
      const { data, error } = await supabase.functions.invoke("admin-invite", {
        body: { email: newAdminEmail, currentUserEmail: currentUser?.email }
      });

      if (error) {
        throw error;
      }

      if (data.error) {
        throw new Error(data.error);
      }

      toast.success(`Invitation sent to ${newAdminEmail}`);
      setNewAdminEmail("");
      setIsAddDialogOpen(false);
      fetchAdmins();
      
    } catch (error) {
      console.error("Error adding admin:", error);
      toast.error(error.message || "Failed to add admin user");
    } finally {
      setIsAddingAdmin(false);
    }
  };

  const handleDeleteAdmin = async (userId: string) => {
    if (!window.confirm("Are you sure you want to delete this admin?")) {
      return;
    }

    try {
      const { error } = await supabase.auth.admin.deleteUser(userId);
      
      if (error) {
        throw error;
      }
      
      toast.success("Admin user deleted");
      fetchAdmins();
    } catch (error) {
      console.error("Error deleting admin:", error);
      toast.error("Failed to delete admin user");
    }
  };

  return (
    <>
      <Helmet>
        <title>Admin Users | Napps.in</title>
      </Helmet>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">Admin Users</h1>
          <Button 
            onClick={() => setIsAddDialogOpen(true)}
            className="bg-olive hover:bg-olive-dark"
          >
            <Plus size={18} className="mr-2" /> Add Admin
          </Button>
        </div>

        <Separator className="bg-olive/20" />

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <Card className="bg-dark-300 border-olive/20">
          <CardHeader>
            <CardTitle className="text-olive">Manage Admin Users</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-4 text-olive-light">Loading admins...</div>
            ) : admins.length === 0 ? (
              <div className="text-center py-4 text-olive-light">No admin users found</div>
            ) : (
              <div className="space-y-4">
                {admins.map((admin) => (
                  <div 
                    key={admin.id} 
                    className="flex items-center justify-between p-4 rounded-md bg-dark-100 border border-olive/10"
                  >
                    <div>
                      <div className="font-medium text-white">{admin.email}</div>
                      <div className="text-sm text-olive-light">
                        Last sign in: {admin.last_sign_in_at ? new Date(admin.last_sign_in_at).toLocaleString() : 'Never'}
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="border-olive/20 text-olive hover:bg-dark-300"
                        onClick={() => {
                          // Future: implement resending invitation
                          toast.info("Resend invitation coming soon");
                        }}
                      >
                        <Mail size={16} className="mr-2" /> Resend
                      </Button>
                      <Button 
                        size="sm" 
                        variant="destructive"
                        onClick={() => handleDeleteAdmin(admin.id)}
                        disabled={admin.id === currentUser?.id}
                      >
                        <Trash2 size={16} className="mr-2" /> Remove
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="bg-dark-300 border-olive/20 text-white">
          <DialogHeader>
            <DialogTitle className="text-olive">Add New Admin</DialogTitle>
            <DialogDescription className="text-olive-light">
              Enter the email address of the new admin. They will receive an invitation with login credentials.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm text-olive-light">Email Address</label>
              <Input
                id="email"
                type="email"
                value={newAdminEmail}
                onChange={(e) => setNewAdminEmail(e.target.value)}
                placeholder="admin@example.com"
                className="bg-dark-100 border-olive/20 text-white"
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleAddAdmin} 
                disabled={isAddingAdmin}
                className="bg-olive hover:bg-olive-dark text-dark-100"
              >
                {isAddingAdmin ? "Sending..." : "Send Invitation"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AdminUsers;
