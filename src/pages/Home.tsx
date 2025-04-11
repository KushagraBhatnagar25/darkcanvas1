import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { TestConnection } from "@/components/TestConnection";

type Product = {
  id: string;
  name: string;
  description: string | null;
  price: number | null;
  image_url: string | null;
  created_at: string;
  updated_at: string;
};

type DemoWork = {
  id: string;
  title: string;
  slug: string;
  client: string | null;
  created_at: string;
  updated_at: string;
};

type Testimonial = {
  id: string;
  client_name: string;
  company: string | null;
  position: string | null;
  rating: number | null;
  content: string;
  created_at: string;
  updated_at: string;
};

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [demoWorks, setDemoWorks] = useState<DemoWork[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        // Fetch products
        const { data: productsData, error: productsError } = await supabase
          .from("products")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(4);

        if (productsError) throw productsError;

        // Fetch demo works
        const { data: demoWorksData, error: demoWorksError } = await supabase
          .from("demo_works")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(4);

        if (demoWorksError) throw demoWorksError;

        // Fetch testimonials
        const { data: testimonialsData, error: testimonialsError } = await supabase
          .from("testimonials")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(4);

        if (testimonialsError) throw testimonialsError;

        setProducts(productsData || []);
        setDemoWorks(demoWorksData || []);
        setTestimonials(testimonialsData || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const onSubmit = async (values: ContactFormValues) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("contact_submissions").insert([
        {
          name: values.name,
          email: values.email,
          subject: values.subject,
          message: values.message,
          is_read: false,
        },
      ]);

      if (error) throw error;

      toast.success("Message sent successfully!");
      form.reset();
    } catch (err) {
      toast.error("Failed to send message. Please try again.");
      console.error("Error submitting contact form:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-32 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-red-500">
          <h2 className="text-2xl font-bold mb-4">Error</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Home | Napps Dark Canvas</title>
      </Helmet>

      <div className="container mx-auto px-4 py-8">
        {/* Debug Section - Remove this in production */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Debug Data</h2>
          <TestConnection />
        </div>

        {/* Hero Section */}
        <section className="mb-16 text-center">
          <h1 className="text-4xl font-bold mb-4">Welcome to Napps Dark Canvas</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We create beautiful digital experiences and innovative solutions for your business.
          </p>
        </section>

        {/* Featured Projects Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {demoWorks.map((work) => (
              <Card key={work.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>{work.title}</CardTitle>
                  {work.client && (
                    <CardDescription>Client: {work.client}</CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">
                    View Project
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Products Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Our Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>{product.name}</CardTitle>
                  <CardDescription>
                    {product.price ? `$${product.price.toFixed(2)}` : "Price not set"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {product.image_url && (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-full h-48 object-cover rounded-md mb-4"
                    />
                  )}
                  <p className="text-sm text-gray-600">{product.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Client Testimonials</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>{testimonial.client_name}</CardTitle>
                  <CardDescription>
                    {testimonial.company && `${testimonial.company} - `}
                    {testimonial.position}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600">{testimonial.content}</p>
                  {testimonial.rating && (
                    <div className="mt-2">
                      Rating: {testimonial.rating}/5
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
          <Card className="max-w-2xl mx-auto">
            <CardContent className="pt-6">
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Name</label>
                    <Input
                      {...form.register("name")}
                      placeholder="Your name"
                    />
                    {form.formState.errors.name && (
                      <p className="text-sm text-red-500 mt-1">
                        {form.formState.errors.name.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Email</label>
                    <Input
                      {...form.register("email")}
                      type="email"
                      placeholder="your@email.com"
                    />
                    {form.formState.errors.email && (
                      <p className="text-sm text-red-500 mt-1">
                        {form.formState.errors.email.message}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Subject</label>
                  <Input
                    {...form.register("subject")}
                    placeholder="Subject"
                  />
                  {form.formState.errors.subject && (
                    <p className="text-sm text-red-500 mt-1">
                      {form.formState.errors.subject.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Message</label>
                  <Textarea
                    {...form.register("message")}
                    placeholder="Your message"
                    className="min-h-[150px]"
                  />
                  {form.formState.errors.message && (
                    <p className="text-sm text-red-500 mt-1">
                      {form.formState.errors.message.message}
                    </p>
                  )}
                </div>
                <Button type="submit" disabled={isSubmitting} className="w-full">
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </section>
      </div>
    </>
  );
} 