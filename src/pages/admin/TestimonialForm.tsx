
import { useState } from "react";
import { useNavigate } from "react-router-dom";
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
import { ArrowLeft, Save } from "lucide-react";

const testimonialSchema = z.object({
  client_name: z.string().min(2, { message: "Client name must be at least 2 characters" }),
  position: z.string().optional(),
  company: z.string().optional(),
  content: z.string().min(10, { message: "Testimonial content must be at least 10 characters" }),
  rating: z.string().refine((val) => {
    const num = parseInt(val);
    return !isNaN(num) && num >= 1 && num <= 5;
  }, { message: "Rating must be between 1 and 5" }),
  image_url: z.string().optional(),
  display_order: z.string().optional(),
});

type TestimonialFormValues = z.infer<typeof testimonialSchema>;

const TestimonialForm = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<TestimonialFormValues>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: {
      client_name: "",
      position: "",
      company: "",
      content: "",
      rating: "5",
      image_url: "",
      display_order: "",
    },
  });

  const onSubmit = async (values: TestimonialFormValues) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("testimonials").insert([
        {
          client_name: values.client_name,
          position: values.position || null,
          company: values.company || null,
          content: values.content,
          rating: parseInt(values.rating),
          image_url: values.image_url || null,
          display_order: values.display_order ? parseInt(values.display_order) : null,
        },
      ]);

      if (error) throw error;

      toast.success("Testimonial created successfully!");
      navigate("/admin/testimonials");
    } catch (error: any) {
      toast.error(`Error creating testimonial: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Add New Testimonial | Admin Dashboard</title>
      </Helmet>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-olive">Add New Testimonial</h1>
            <p className="text-olive-light">Create a new client testimonial for your website.</p>
          </div>
          <Button variant="outline" onClick={() => navigate("/admin/testimonials")}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Testimonials
          </Button>
        </div>

        <div className="bg-dark-100 border border-olive/10 rounded-lg p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="client_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Client Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter client name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="position"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-olive">Position (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="CEO, Manager, etc." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-olive">Company (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="Company name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Testimonial Content</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Enter the testimonial text here..."
                        className="min-h-[150px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="rating"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-olive">Rating (1-5)</FormLabel>
                      <FormControl>
                        <Input type="number" min="1" max="5" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="display_order"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-olive">Display Order (Optional)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="1" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="image_url"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Client Image URL (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="https://example.com/avatar.jpg" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto">
                <Save className="mr-2 h-4 w-4" />
                {isSubmitting ? "Saving..." : "Save Testimonial"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </>
  );
};

export default TestimonialForm;
