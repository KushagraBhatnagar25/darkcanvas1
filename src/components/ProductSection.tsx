
import { Button } from "@/components/ui/button";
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

const ProductSection = () => {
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
              <div className="absolute inset-0 flex items-center justify-center text-olive-light">
                <Zap className="w-12 h-12 opacity-50" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[4/3] bg-dark-200 rounded-lg"></div>
              <div className="aspect-[4/3] bg-dark-200 rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
