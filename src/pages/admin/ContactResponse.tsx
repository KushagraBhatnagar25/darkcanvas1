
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { toast } from "sonner";
import { ArrowLeft, Save, AlertCircle } from "lucide-react";

const responseSchema = z.object({
  status: z.string(),
  notes: z.string().optional(),
});

type ResponseFormValues = z.infer<typeof responseSchema>;

const ContactResponse = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submission, setSubmission] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<ResponseFormValues>({
    resolver: zodResolver(responseSchema),
    defaultValues: {
      status: "new",
      notes: "",
    },
  });

  useEffect(() => {
    const fetchSubmission = async () => {
      try {
        if (!id) {
          setError("No submission ID provided");
          setLoading(false);
          return;
        }

        const { data, error: fetchError } = await supabase
          .from("contact_submissions")
          .select("*")
          .eq("id", id)
          .single();

        if (fetchError) {
          throw fetchError;
        }

        if (!data) {
          setError("Submission not found");
          setLoading(false);
          return;
        }

        setSubmission(data);
        form.reset({
          status: data.status || "new",
          notes: data.notes || "",
        });
      } catch (err: any) {
        setError(err.message || "Failed to fetch submission");
      } finally {
        setLoading(false);
      }
    };

    fetchSubmission();
  }, [id, form]);

  const onSubmit = async (values: ResponseFormValues) => {
    if (!id) return;
    
    setIsSubmitting(true);
    try {
      const { error: updateError } = await supabase
        .from("contact_submissions")
        .update({
          status: values.status,
          notes: values.notes,
          updated_at: new Date().toISOString(),
        })
        .eq("id", id);

      if (updateError) throw updateError;

      toast.success("Contact submission updated successfully!");
      navigate("/admin/contact-submissions");
    } catch (err: any) {
      toast.error(`Error updating submission: ${err.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-olive">Loading submission...</p>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive" className="my-6">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  return (
    <>
      <Helmet>
        <title>Contact Submission | Admin Dashboard</title>
      </Helmet>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-olive">Contact Submission</h1>
            <p className="text-olive-light">View and respond to contact form submission.</p>
          </div>
          <Button variant="outline" onClick={() => navigate("/admin/contact-submissions")}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Submissions
          </Button>
        </div>

        <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
          <div className="bg-dark-100 border border-olive/10 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-olive mb-4">Submission Details</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-olive-light">Name</h3>
                <p className="text-white">{submission?.name}</p>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-olive-light">Email</h3>
                <p className="text-white">{submission?.email}</p>
              </div>
              
              {submission?.phone && (
                <div>
                  <h3 className="text-sm font-medium text-olive-light">Phone</h3>
                  <p className="text-white">{submission?.phone}</p>
                </div>
              )}
              
              <div>
                <h3 className="text-sm font-medium text-olive-light">Message</h3>
                <p className="text-white whitespace-pre-wrap">{submission?.message}</p>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-olive-light">Submitted On</h3>
                <p className="text-white">
                  {new Date(submission?.created_at).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-dark-100 border border-olive/10 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-olive mb-4">Response</h2>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-olive">Status</FormLabel>
                      <Select 
                        onValueChange={field.onChange} 
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="new">New</SelectItem>
                          <SelectItem value="in-progress">In Progress</SelectItem>
                          <SelectItem value="contacted">Contacted</SelectItem>
                          <SelectItem value="resolved">Resolved</SelectItem>
                          <SelectItem value="archived">Archived</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-olive">Internal Notes</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Add notes about this submission..."
                          className="min-h-[150px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex space-x-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => window.location.href = `mailto:${submission?.email}`}
                  >
                    Email Response
                  </Button>
                  <Button type="submit" disabled={isSubmitting}>
                    <Save className="mr-2 h-4 w-4" />
                    {isSubmitting ? "Saving..." : "Save Changes"}
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactResponse;
