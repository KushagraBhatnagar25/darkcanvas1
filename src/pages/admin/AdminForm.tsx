import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { ArrowLeft, Save } from "lucide-react";

const adminSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  full_name: z.string().min(2, { message: "Full name must be at least 2 characters" }),
  role: z.string().default("admin"),
});

type AdminFormValues = z.infer<typeof adminSchema>;

const AdminForm = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<AdminFormValues>({
    resolver: zodResolver(adminSchema),
    defaultValues: {
      email: "",
      full_name: "",
      role: "admin",
    },
  });

  const onSubmit = async (values: AdminFormValues) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("admins").insert([
        {
          email: values.email,
          full_name: values.full_name,
          role: values.role,
        },
      ]);

      if (error) throw error;

      toast.success("Admin user created successfully!");
      navigate("/admin/admins");
    } catch (error: any) {
      toast.error(`Error creating admin user: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Add New Admin | Admin Dashboard</title>
      </Helmet>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-olive">Add New Admin</h1>
            <p className="text-olive-light">Create a new admin user for the dashboard.</p>
          </div>
          <Button variant="outline" onClick={() => navigate("/admin/admins")}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Admins
          </Button>
        </div>

        <div className="bg-dark-100 border border-olive/10 rounded-lg p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="admin@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="full_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Role</FormLabel>
                    <FormControl>
                      <Input value="admin" disabled {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto">
                <Save className="mr-2 h-4 w-4" />
                {isSubmitting ? "Saving..." : "Save Admin"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </>
  );
};

export default AdminForm;
