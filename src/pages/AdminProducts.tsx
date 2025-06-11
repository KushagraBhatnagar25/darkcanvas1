
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Package, Plus, Edit, Trash2, Search, FilterX, Import } from "lucide-react";
import { format } from "date-fns";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import EditProductForm from '@/components/EditProduct';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Product = {
  id: string;
  name: string;
  slug: string;
  price: number | null;
  created_at: string;
  updated_at: string;
};

const AdminProducts = () => {
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);


  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  // useEffect(() => {

  //   const fetchProducts = async () => {
  //     try {
  //       const supabaseAny = supabase as any;
  //       const { data, error } = await supabaseAny
  //         .from("products")
  //         .select("*")
  //         .order("created_at", { ascending: false });

  //       if (error) throw error;
  //       setProducts(data || []);
  //     } catch (error) {
  //       console.error("Error fetching products:", error);
  //       toast.error("Failed to load products");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   fetchProducts();
  // }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const supabaseAny = supabase as any;
      const { data, error } = await supabaseAny
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);


  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      const supabaseAny = supabase as any;
      const { error } = await supabaseAny.from("products").delete().eq("id", id);

      if (error) throw error;

      setProducts(products.filter((product) => product.id !== id));
      toast.success("Product deleted successfully");
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error("Failed to delete product");
    }
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.slug.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatPrice = (price: number | null) => {
    if (price === null) return "N/A";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  return (
    <>
      <Helmet>
        <title>Manage Products | Napps.in</title>
        <meta name="description" content="Manage products for Napps.in website" />
      </Helmet>

      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-olive mb-2">Manage Products</h1>
            <p className="text-olive-light">Create, edit and delete products for your website.</p>
          </div>
          <Button
            onClick={() => navigate("/admin/products/new")}
            className="bg-olive hover:bg-olive-dark text-dark whitespace-nowrap"
          >
            <Plus size={18} className="mr-2" /> New Product
          </Button>
        </div>

        <Card className="bg-dark-100 border-olive/10">
          <CardHeader>
            <CardTitle className="text-olive">Products</CardTitle>
            <CardDescription className="text-olive-light">
              You have {products.length} products in total.
            </CardDescription>
            <div className="flex items-center gap-2 mt-4">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-olive-light" />
                <Input
                  type="search"
                  placeholder="Search products..."
                  className="pl-8 bg-dark-200 border-olive/20 text-white"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              {searchTerm && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSearchTerm("")}
                  className="text-olive-light hover:text-olive"
                >
                  <FilterX size={18} />
                  <span className="sr-only">Clear search</span>
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8 text-olive-light">Loading products...</div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-8 text-olive-light">
                {searchTerm ? "No products found matching your search." : "No products found. Create your first one!"}
              </div>
            ) : (
              <div className="rounded-md border border-olive/10 overflow-hidden">
                <Table>
                  <TableHeader className="bg-dark-200">
                    <TableRow>
                      <TableHead className="text-olive w-[50%]">Name</TableHead>
                      <TableHead className="text-olive">Price</TableHead>
                      <TableHead className="text-olive">Date</TableHead>
                      <TableHead className="text-olive text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredProducts.map((product) => (
                      <TableRow key={product.id} className="border-olive/10 hover:bg-dark-200/80">
                        <TableCell className="font-medium text-white">
                          <div className="flex items-center">
                            <Package size={16} className="mr-2 text-olive" />
                            {product.name}
                          </div>
                          <div className="text-sm text-olive-light mt-1">
                            /{product.slug}
                          </div>
                        </TableCell>
                        <TableCell className="text-olive-light">
                          {formatPrice(product.price)}
                        </TableCell>
                        <TableCell className="text-olive-light">
                          {format(new Date(product.created_at), "MMM d, yyyy")}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            {/* <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => navigate(`/admin/products/edit/${product.id}`)}
                              className="h-8 w-8 text-olive-light hover:text-olive"
                            >
                              <Edit size={16} />
                              <span className="sr-only">Edit</span>
                            </Button> */}

                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setSelectedProductId(product.id)}
                              className="h-8 w-8 text-olive-light hover:text-olive"
                            >
                              <Edit size={16} />
                              <span className="sr-only">Edit</span>
                            </Button>


                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(product.id)}
                              className="h-8 w-8 text-red-500 hover:text-red-400">
                              <Trash2 size={16} />
                              <span className="sr-only">Delete</span>
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {selectedProductId && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className=" rounded-lg shadow-lg p-6 w-full max-w-md relative" style={{ backgroundColor: 'hsl(0, 0%, 9%);' }}>
            <button
              className="absolute top-2 right-2 text-black bg-gray-800"
              onClick={() => setSelectedProductId(null)}
            >
              ✕
            </button>
            <EditProductForm
              productId={selectedProductId}
              onClose={() => setSelectedProductId(null)}
              refreshProducts={fetchProducts}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default AdminProducts;
