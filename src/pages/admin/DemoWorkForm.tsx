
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

const demoWorkSchema = z.object({
  title: z.string().min(3, { message: "Title must be at least 3 characters" }),
  slug: z.string().min(3, { message: "Slug must be at least 3 characters" }),
  client: z.string().optional(),
  description: z.string().min(10, { message: "Description must be at least 10 characters" }),
  challenge: z.string().optional(),
  solution: z.string().optional(),
  results: z.string().optional(),
  technologies: z.string().optional(),
  image_url: z.string().optional(),
});

type DemoWorkFormValues = z.infer<typeof demoWorkSchema>;

const DemoWorkForm = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<DemoWorkFormValues>({
    resolver: zodResolver(demoWorkSchema),
    defaultValues: {
      title: "",
      slug: "",
      client: "",
      description: "",
      challenge: "",
      solution: "",
      results: "",
      technologies: "",
      image_url: "",
    },
  });

  const onSubmit = async (values: DemoWorkFormValues) => {
    setIsSubmitting(true);
    try {
      // Convert comma-separated technologies to array
      const technologies = values.technologies 
        ? values.technologies.split(",").map(tech => tech.trim()) 
        : [];

      const { error } = await supabase.from("demo_works").insert([
        {
          title: values.title,
          slug: values.slug,
          client: values.client || null,
          description: values.description,
          challenge: values.challenge || null,
          solution: values.solution || null,
          results: values.results || null,
          technologies: technologies,
          image_url: values.image_url || null,
        },
      ]);

      if (error) throw error;

      toast.success("Demo work created successfully!");
      navigate("/admin/demo-works");
    } catch (error: any) {
      toast.error(`Error creating demo work: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const generateSlug = () => {
    const title = form.watch("title");
    if (title) {
      const slug = title
        .toLowerCase()
        .replace(/[^\w\s]/gi, "")
        .replace(/\s+/g, "-");
      form.setValue("slug", slug);
    }
  };

  return (
    <>
      <Helmet>
        <title>Add New Demo Work | Admin Dashboard</title>
      </Helmet>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-olive">Add New Demo Work</h1>
            <p className="text-olive-light">Create a new case study or portfolio item.</p>
          </div>
          <Button variant="outline" onClick={() => navigate("/admin/demo-works")}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Demo Works
          </Button>
        </div>

        <div className="bg-dark-100 border border-olive/10 rounded-lg p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Title</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter title"
                        {...field}
                        onBlur={() => {
                          if (!form.getValues("slug")) {
                            generateSlug();
                          }
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="slug"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Slug</FormLabel>
                    <div className="flex gap-2">
                      <FormControl>
                        <Input placeholder="demo-work-slug" {...field} />
                      </FormControl>
                      <Button type="button" variant="outline" onClick={generateSlug}>
                        Generate
                      </Button>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="client"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Client (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="Client name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Overall description of the project"
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="challenge"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Challenge (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe the challenges faced"
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="solution"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Solution (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe your solution"
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="results"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Results (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe the outcomes and results"
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="technologies"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Technologies (Comma-separated)</FormLabel>
                    <FormControl>
                      <Input placeholder="React, Node.js, PostgreSQL" {...field} />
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
                    <FormLabel className="text-olive">Image URL (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="https://example.com/demo-work.jpg" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto">
                <Save className="mr-2 h-4 w-4" />
                {isSubmitting ? "Saving..." : "Save Demo Work"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </>
  );
};

export default DemoWorkForm;
