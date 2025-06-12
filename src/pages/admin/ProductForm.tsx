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

const productSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  description: z.string().min(10, { message: "Description must be at least 10 characters" }),
  price: z.number().min(0, { message: "Price must be a positive number" }),
});

type ProductFormValues = z.infer<typeof productSchema>;

const ProductForm = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [images, setImages] = useState<string[]>([]);

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      description: "",
      price: 0,
    },
  });

const generateSlug = (name: string) =>
  name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

    
  // const onSubmit = async (values: ProductFormValues) => {
  //   setIsSubmitting(true);
  //   try {
  //     const { error } = await supabase.from("products").insert([
  //       {
  //         ...values,
  //         image_url: images,
  //       },
  //     ]);

  //     if (error) throw error;

  //     toast.success("Product created successfully!");
  //     navigate("/admin/products");
  //   } catch (error: any) {
  //     toast.error(`Error creating product: ${error.message}`);
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // };

  
const onSubmit = async (values: ProductFormValues) => {
  setIsSubmitting(true);
  try {
    const slug = generateSlug(values.name);
    const { error } = await supabase.from("products").insert([
      {
        ...values,
        slug, // 👈 add this
        image_url: images,
      },
    ]);

    if (error) throw error;

    toast.success("Product created successfully!");
    navigate("/admin/products");
  } catch (error: any) {
    toast.error(`Error creating product: ${error.message}`);
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <>
      <Helmet>
        <title>Add New Product | Admin Dashboard</title>
      </Helmet>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-olive">Add New Product</h1>
            <p className="text-olive-light">Create a new product for your store.</p>
          </div>
          <Button variant="outline" onClick={() => navigate("/admin/products")}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Products
          </Button>
        </div>

        <div className="bg-dark-100 border border-olive/10 rounded-lg p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter product name" {...field} />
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
                      <Input placeholder="Enter product description" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-olive">Price</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="Enter product price"
                        {...field}
                        onChange={(e) => field.onChange(parseFloat(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="space-y-2">
                <FormLabel className="text-olive">Product Images</FormLabel>
                <ImageUploader
                  folder="products"
                  maxFiles={5}
                  onUploadComplete={setImages}
                />
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto">
                <Save className="mr-2 h-4 w-4" />
                {isSubmitting ? "Saving..." : "Save Product"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </>
  );
};

export default ProductForm;
