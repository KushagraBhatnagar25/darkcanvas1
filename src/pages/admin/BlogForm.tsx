import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/lib/supabase";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { ArrowLeft, Save } from "lucide-react";
import ImageUploader from "@/components/ImageUploader";
import RichTextEditor from "@/components/RichTextEditor";

const blogSchema = z.object({
  title: z.string().min(2, { message: "Title must be at least 2 characters" }),
  slug: z.string().min(2, { message: "Slug must be at least 2 characters" }),
  excerpt: z.string().min(10, { message: "Excerpt must be at least 10 characters" }),
  content: z.string().min(10, { message: "Content must be at least 10 characters" }),
  published: z.boolean().default(false),
});

type BlogFormValues = z.infer<typeof blogSchema>;

const BlogForm = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [featuredImage, setFeaturedImage] = useState<string[]>([]);
  const [contentImages, setContentImages] = useState<string[]>([]);

  const form = useForm<BlogFormValues>({
    resolver: zodResolver(blogSchema),
    defaultValues: {
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      published: false,
    },
  });

  const onSubmit = async (values: BlogFormValues) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("blogs").insert([
        {
          ...values,
          featured_image: featuredImage[0] || null,
          content_images: contentImages,
          published_at: values.published ? new Date().toISOString() : null,
        },
      ]);

      if (error) throw error;

      toast.success("Blog post created successfully!");
      navigate("/admin/blogs");
    } catch (error: any) {
      toast.error(`Error creating blog post: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Add New Blog Post | Admin Dashboard</title>
      </Helmet>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-olive">Add New Blog Post</h1>
            <p className="text-olive-light">Create a new blog post for your website.</p>
          </div>
          <Button variant="outline" onClick={() => navigate("/admin/blogs")}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blogs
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
                      <Input placeholder="Enter blog title" {...field} />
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
                    <FormControl>
                      <Input placeholder="Enter blog slug" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="excerpt"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Excerpt</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter blog excerpt" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="space-y-4">
                <div className="space-y-2">
                  <FormLabel className="text-olive">Cover Image</FormLabel>
                  <p className="text-sm text-olive-light">This will be the main image displayed on the blog listing and at the top of the post.</p>
                  <ImageUploader
                    folder="blog-featured"
                    maxFiles={1}
                    onUploadComplete={setFeaturedImage}
                  />
                </div>

                <div className="space-y-2">
                  <FormLabel className="text-olive">Content Images</FormLabel>
                  <p className="text-sm text-olive-light">These images can be used within your blog content. You can upload up to 10 images.</p>
                  <ImageUploader
                    folder="blog-content"
                    maxFiles={10}
                    onUploadComplete={setContentImages}
                  />
                </div>
              </div>

              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Content</FormLabel>
                    <FormControl>
                      <RichTextEditor
                        content={field.value}
                        onChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="published"
                render={({ field }) => (
                  <FormItem className="flex items-center space-x-2">
                    <FormControl>
                      <input
                        type="checkbox"
                        checked={field.value}
                        onChange={field.onChange}
                        className="h-4 w-4 rounded border-olive/20 text-olive focus:ring-olive"
                      />
                    </FormControl>
                    <FormLabel className="text-olive">Publish immediately</FormLabel>
                  </FormItem>
                )}
              />

              <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto">
                <Save className="mr-2 h-4 w-4" />
                {isSubmitting ? "Saving..." : "Save Blog Post"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </>
  );
};

export default BlogForm;
