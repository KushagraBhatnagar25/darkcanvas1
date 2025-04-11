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
  company: z.string().optional(),
  position: z.string().optional(),
  content: z.string().min(10, { message: "Testimonial content must be at least 10 characters" }),
  rating: z.number().min(1).max(5).optional(),
  image_url: z.string().optional(),
  display_order: z.number().default(0),
});

type TestimonialFormValues = z.infer<typeof testimonialSchema>;

const TestimonialForm = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<TestimonialFormValues>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: {
      client_name: "",
      company: "",
      position: "",
      content: "",
      rating: 5,
      image_url: "",
      display_order: 0,
    },
  });

  const onSubmit = async (values: TestimonialFormValues) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("testimonials").insert([
        {
          client_name: values.client_name,
          company: values.company || null,
          position: values.position || null,
          content: values.content,
          rating: values.rating || null,
          image_url: values.image_url || null,
          display_order: values.display_order,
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
            <p className="text-olive-light">Create a new client testimonial.</p>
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

              <FormField
                control={form.control}
                name="company"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Company (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="Client's company" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="position"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Position (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="Client's position" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Testimonial Content</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="What the client said about your work"
                        className="min-h-[150px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="rating"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Rating (1-5)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={1}
                        max={5}
                        placeholder="5"
                        {...field}
                        onChange={(e) => field.onChange(parseInt(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="image_url"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Client Image URL (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="https://example.com/client.jpg" {...field} />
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
                    <FormLabel className="text-olive">Display Order</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="0"
                        {...field}
                        onChange={(e) => field.onChange(parseInt(e.target.value))}
                      />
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
