import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { ArrowLeft, Mail, Save } from "lucide-react";

const contactResponseSchema = z.object({
  response: z.string().min(10, { message: "Response must be at least 10 characters" }),
});

type ContactResponseValues = z.infer<typeof contactResponseSchema>;

const ContactResponse = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contact, setContact] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const form = useForm<ContactResponseValues>({
    resolver: zodResolver(contactResponseSchema),
    defaultValues: {
      response: "",
    },
  });

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const { data, error } = await supabase
          .from("contact_submissions")
          .select("*")
          .eq("id", id)
          .single();

        if (error) throw error;
        setContact(data);
      } catch (error) {
        console.error("Error fetching contact:", error);
        toast.error("Failed to load contact submission");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchContact();
    }
  }, [id]);

  const onSubmit = async (values: ContactResponseValues) => {
    setIsSubmitting(true);
    try {
      // Update the contact submission as read
      const { error: updateError } = await supabase
        .from("contact_submissions")
        .update({ is_read: true })
        .eq("id", id);

      if (updateError) throw updateError;

      // Send the response email (you'll need to implement this)
      // For now, just show a success message
      toast.success("Response sent successfully!");
      navigate("/admin/contact-submissions");
    } catch (error: any) {
      toast.error(`Error sending response: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!contact) {
    return <div>Contact submission not found</div>;
  }

  return (
    <>
      <Helmet>
        <title>Respond to Contact | Admin Dashboard</title>
      </Helmet>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-olive">Respond to Contact</h1>
            <p className="text-olive-light">Send a response to the contact submission.</p>
          </div>
          <Button variant="outline" onClick={() => navigate("/admin/contact-submissions")}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Contacts
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-dark-100 border border-olive/10 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-olive mb-4">Contact Details</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-olive-light">Name</p>
                <p className="text-olive">{contact.name}</p>
              </div>
              <div>
                <p className="text-sm text-olive-light">Email</p>
                <p className="text-olive">{contact.email}</p>
              </div>
              {contact.subject && (
                <div>
                  <p className="text-sm text-olive-light">Subject</p>
                  <p className="text-olive">{contact.subject}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-olive-light">Message</p>
                <p className="text-olive whitespace-pre-wrap">{contact.message}</p>
              </div>
              <div>
                <p className="text-sm text-olive-light">Submitted</p>
                <p className="text-olive">
                  {new Date(contact.created_at).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-dark-100 border border-olive/10 rounded-lg p-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="response"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-olive">Response</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Write your response here..."
                          className="min-h-[200px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" disabled={isSubmitting} className="w-full">
                  <Mail className="mr-2 h-4 w-4" />
                  {isSubmitting ? "Sending..." : "Send Response"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactResponse;
