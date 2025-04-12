import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/lib/supabase";
import { Search, Grid, List, Star, DollarSign, Clock, Globe2, Code2, Shield, Users, BarChart2, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";

const ProductCard = ({ product, index }) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      key={product.id}
      className="glass-card border-olive/10 p-6 hover:border-olive/30 transition-all"
    >
      <div className="aspect-square relative rounded-lg overflow-hidden mb-6">
        <div className="relative w-full h-full">
          {!hasError && (
            <img
              src={product.image_url}
              alt={product.name || 'Product'}
              className="w-full h-full object-cover"
              onError={() => setHasError(true)}
            />
          )}
          {(hasError || !product.image_url) && (
            <div className="absolute inset-0 bg-dark/80 flex items-center justify-center">
              <div className="text-center">
                <Code2 className="w-16 h-16 text-olive/20 mx-auto" />
                <p className="text-olive/30 mt-2">No Image Available</p>
              </div>
            </div>
          )}
        </div>
        {product.is_featured && (
          <div className="absolute top-3 right-3">
            <Badge variant="destructive" className="bg-olive/10 border-olive/20 text-olive">
              Featured
            </Badge>
          </div>
        )}
      </div>
      <h3 className="text-xl font-semibold text-white mb-2">{product.name || 'Unnamed Product'}</h3>
      <div className="relative group">
        <p className="text-olive-light line-clamp-7 mb-4 group-hover:line-clamp-none transition-all duration-300">
          {product.description || 'No description available'}
        </p>
        {product.description && product.description.length > 100 && (
          <div className="absolute top-0 left-0 w-full h-full bg-dark/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
            <div className="absolute inset-0 flex items-center justify-center text-white">
              <p className="text-center max-w-2xl px-4">
                {product.description}
              </p>
            </div>
          </div>
        )}
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-olive">{formatCurrency(product.price || 0)}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4" />
          <span className="text-sm text-olive-light">
            {product.created_at ? new Date(product.created_at).toLocaleDateString() : 'N/A'}
          </span>
        </div>
      </div>
    </div>
  );
};

const ProductList = ({ product }) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      key={product.id}
      className="glass-card border-olive/10 p-6 hover:border-olive/30 transition-all"
    >
      <div className="flex items-start gap-6">
        <div className="aspect-square relative rounded-lg overflow-hidden w-48">
          <div className="relative w-full h-full">
            {!hasError && (
              <img
                src={product.image_url}
                alt={product.name || 'Product'}
                className="w-full h-full object-cover"
                onError={() => setHasError(true)}
              />
            )}
            {(hasError || !product.image_url) && (
              <div className="absolute inset-0 bg-dark/80 flex items-center justify-center">
                <div className="text-center">
                  <Code2 className="w-16 h-16 text-olive/20 mx-auto" />
                  <p className="text-olive/30 mt-2">No Image Available</p>
                </div>
              </div>
            )}
          </div>
          {product.is_featured && (
            <div className="absolute top-3 right-3">
              <Badge variant="destructive" className="bg-olive/10 border-olive/20 text-olive">
                Featured
              </Badge>
            </div>
          )}
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-white mb-2">{product.name || 'Unnamed Product'}</h3>
          <div className="relative group">
            <p className="text-olive-light line-clamp-7 mb-4 group-hover:line-clamp-none transition-all duration-300">
              {product.description || 'No description available'}
            </p>
            {product.description && product.description.length > 100 && (
              <div className="absolute top-0 left-0 w-full h-full bg-dark/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                <div className="absolute inset-0 flex items-center justify-center text-white">
                  <p className="text-center max-w-2xl px-4">
                    {product.description}
                  </p>
                </div>
              </div>
            )}
          </div>
          <div className="flex items-center gap-4 mb-4">
            <span className="font-semibold text-olive">{formatCurrency(product.price || 0)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span className="text-sm text-olive-light">
              {product.created_at ? new Date(product.created_at).toLocaleDateString() : 'N/A'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;
        setProducts(data || []);
        setFilteredProducts(data || []);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError(err instanceof Error ? err.message : "Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    if (!products) return;

    const filtered = products.filter((product) => {
      if (!product) return false;
      const name = product.name?.toLowerCase() || "";
      const description = product.description?.toLowerCase() || "";
      return name.includes(searchTerm.toLowerCase()) || 
             description.includes(searchTerm.toLowerCase());
    });

    setFilteredProducts(filtered);
  }, [searchTerm, products]);

  const handleViewModeChange = (mode: 'grid' | 'list') => {
    setViewMode(mode);
  };

  return (
    <div className="min-h-screen bg-dark">
      <Helmet>
        <title>Digital Products | Napps.in</title>
        <meta name="description" content="Explore our collection of digital products and software solutions" />
      </Helmet>

      <div className="container mx-auto px-4 mt-114">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our Digital Products
            </h1>
            <p className="text-olive-light max-w-2xl">
              Discover our collection of innovative digital products and software solutions designed to help businesses grow and succeed.
            </p>
          </div>

          <div className="mb-8">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="flex-1 w-full">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-olive" />
                  <Input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-full"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className={`border-olive/20 text-olive hover:bg-olive/10 ${
                    viewMode === 'grid' ? 'bg-olive/10' : ''
                  }`}
                  onClick={() => handleViewModeChange('grid')}
                >
                  <Grid className="mr-2 h-4 w-4" />
                  Grid View
                </Button>
                <Button
                  variant="outline"
                  className={`border-olive/10 text-olive hover:bg-olive/10 ${
                    viewMode === 'list' ? 'bg-olive/10' : ''
                  }`}
                  onClick={() => handleViewModeChange('list')}
                >
                  <List className="mr-2 h-4 w-4" />
                  List View
                </Button>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-olive"></div>
            </div>
          ) : error ? (
            <div className="text-center text-red-500">
              <p>{error}</p>
              <Button
                onClick={() => window.location.reload()}
                className="mt-4 border-olive/20 text-olive hover:bg-olive/10"
              >
                Try Again
              </Button>
            </div>
          ) : (
            viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => (
                  <ProductCard product={product} index={index} />
                ))}
              </div>
            ) : (
              <div className="space-y-6">
                {filteredProducts.map((product, index) => (
                  <ProductList product={product} key={index} />
                ))}
              </div>
            )
          )}

          {filteredProducts.length === 0 && !loading && !error && (
            <div className="text-center text-olive-light py-8">
              <p>No products found matching "{searchTerm}"</p>
            </div>
          )}

          <div className="mt-12">
            <h2 className="text-2xl font-semibold text-white mb-6">
              Why Choose Our Products?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="glass-card border-olive/10 p-6 hover:border-olive/30 transition-all">
                <Shield className="w-6 h-6 text-olive mb-2" />
                <h3 className="font-semibold text-white mb-2">Secure</h3>
                <p className="text-olive-light">
                  Built with security in mind to protect your data and business.
                </p>
              </div>
              <div className="glass-card border-olive/10 p-6 hover:border-olive/30 transition-all">
                <Users className="w-6 h-6 text-olive mb-2" />
                <h3 className="font-semibold text-white mb-2">Support</h3>
                <p className="text-olive-light">
                  24/7 support and dedicated customer service team.
                </p>
              </div>
              <div className="glass-card border-olive/10 p-6 hover:border-olive/30 transition-all">
                <BarChart2 className="w-6 h-6 text-olive mb-2" />
                <h3 className="font-semibold text-white mb-2">Scalable</h3>
                <p className="text-olive-light">
                  Easily scale your business with our flexible solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
