import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart3, 
  ShoppingCart, 
  Layers, 
  Smartphone, 
  Store, 
  Users, 
  Zap,
  ArrowRight
} from "lucide-react";

type Product = {
  id: string;
  name: string;
  description: string | null;
  price: number | null;
  image_url: string | null;
  created_at: string;
  updated_at: string;
};

const ProductSection = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const features = [
    { 
      icon: ShoppingCart, 
      title: "Point of Sale", 
      description: "User-friendly POS system with fast checkout and payment processing" 
    },
    { 
      icon: Layers, 
      title: "Inventory Management", 
      description: "Real-time tracking, automated reordering, and stock level optimization" 
    },
    { 
      icon: BarChart3, 
      title: "Analytics & Reporting", 
      description: "Comprehensive sales reports, inventory analytics, and business insights" 
    },
    { 
      icon: Smartphone, 
      title: "Mobile Access", 
      description: "Manage your business from anywhere with our mobile app" 
    },
    { 
      icon: Store, 
      title: "Multi-location Support", 
      description: "Manage inventory across multiple locations or warehouses" 
    },
    { 
      icon: Users, 
      title: "Customer Management", 
      description: "Track customer preferences, purchase history, and loyalty programs" 
    }
  ];

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        setError(null);

        const { data, error } = await supabase
          .from("products")//
          .select("*")
          .order("created_at", { ascending: false })
          .limit(4);

        if (error) throw error;

        setProducts(data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <section className="py-16 bg-dark-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="bg-dark-300 text-olive mb-3">Our Products</Badge>
            <h2 className="text-3xl font-bold text-olive mb-4">Featured Products</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="bg-dark-300 border-olive/10">
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-48 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-16 bg-dark-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="outline" className="bg-dark-300 text-olive mb-3">Our Products</Badge>
            <h2 className="text-3xl font-bold text-olive mb-4">Featured Products</h2>
          </div>
          <div className="text-red-500 text-center">Error: {error}</div>
        </div>
      </section>
    );
  }

  return (
    <section id="products" className="py-20 px-6 md:px-12 bg-dark-100">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/2 order-2 md:order-1">
            <Badge variant="outline" className="bg-dark-200 text-olive mb-4">Featured Product</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Advanced <span className="text-gradient-olive">Inventory Management</span> System with POS
            </h2>
            
            <p className="text-olive-light mb-8">
              Our comprehensive inventory management solution helps businesses streamline operations, 
              optimize stock levels, and boost sales with an integrated point-of-sale system. Built 
              for businesses of all sizes, from small retailers to enterprise operations.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="text-olive mt-1">
                    <feature.icon size={20} />
                  </div>
                  <div>
                    <h3 className="text-white font-medium mb-1">{feature.title}</h3>
                    <p className="text-olive-light text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-olive hover:bg-olive-dark text-dark">
                Request Demo
                <ArrowRight size={16} className="ml-2" />
              </Button>
              <Button variant="outline" className="border-olive text-olive hover:bg-olive/10">
                View Documentation
              </Button>
            </div>
          </div>
          
          <div className="w-full md:w-1/2 order-1 md:order-2 glass-card rounded-xl overflow-hidden p-6">
            <div className="aspect-video bg-dark-200 rounded-lg mb-4 overflow-hidden relative">
              {products[0]?.image_url ? (
                <img 
                  src={products[0].image_url} 
                  alt={products[0].name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-olive-light">
                  <Zap className="w-12 h-12 opacity-50" />
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4">
              {products.slice(1, 3).map((product, index) => (
                <div key={product.id} className="aspect-[4/3] bg-dark-200 rounded-lg overflow-hidden">
                  {product.image_url ? (
                    <img 
                      src={product.image_url} 
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-olive-light">
                      <Zap className="w-8 h-8 opacity-50" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
