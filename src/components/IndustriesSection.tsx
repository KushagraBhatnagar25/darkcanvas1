import { useState } from "react";
import { 
  ArrowLeft, 
  ArrowRight, 
  HeartPulse, 
  ShoppingCart, 
  Building2, 
  Store, 
  Factory,
  Banknote,
  GraduationCap,
  Building,
  Home,
  Hospital,
  ShoppingBag,
  Warehouse
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const IndustriesSection = () => {
  const industries = [
    {
      id: 1,
      name: "Healthcare",
      description: "Digital solutions that improve patient care and streamline operations",
      icon: Hospital,
      features: ["Patient Management", "Appointment Scheduling", "Medical Records", "Telemedicine"],
    },
    {
      id: 2,
      name: "Retail",
      description: "Comprehensive retail management solutions for modern businesses",
      icon: Store,
      features: ["POS Systems", "Inventory Management", "Customer Analytics", "Loyalty Programs"],
    },
    {
      id: 3,
      name: "E-commerce",
      description: "Scalable online shopping platforms and inventory management",
      icon: ShoppingBag,
      features: ["Online Store", "Payment Gateway", "Order Management", "Shipping Integration"],
    },
    {
      id: 4,
      name: "Real Estate",
      description: "Property management and real estate solutions",
      icon: Home,
      features: ["Property Listings", "Tenant Management", "Maintenance Tracking", "Financial Reporting"],
    },
    {
      id: 5,
      name: "Manufacturing",
      description: "Process automation and supply chain optimization",
      icon: Factory,
      features: ["Production Planning", "Quality Control", "Asset Management", "Supply Chain"],
    },
    {
      id: 6,
      name: "Finance",
      description: "Secure platforms for financial services and banking operations",
      icon: Banknote,
      features: ["Payment Processing", "Financial Analytics", "Risk Management", "Compliance"],
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const itemsPerSlide = 3;
  const totalSlides = Math.ceil(industries.length / itemsPerSlide);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  const getCurrentIndustries = () => {
    const start = activeIndex * itemsPerSlide;
    return industries.slice(start, start + itemsPerSlide);
  };

  return (
    <section className="py-16 px-4 md:px-12 bg-dark-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Badge variant="outline" className="bg-dark-200 text-olive mb-3">Industries</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Industries we <span className="text-gradient-olive">serve</span>
          </h2>
          <p className="text-olive-light max-w-2xl mx-auto">
            Tailored solutions for diverse industries, helping businesses thrive in the digital age
          </p>
        </div>

        <div className="relative glass-card rounded-lg overflow-hidden">
          <div className="absolute top-1/2 left-4 transform -translate-y-1/2 z-10">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full bg-dark/50 border-olive/20 text-olive hover:bg-dark hover:text-olive-light"
              onClick={handlePrev}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </div>

          <div className="relative p-4 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
              {getCurrentIndustries().map((industry) => {
                const Icon = industry.icon;
                return (
                  <div
                    key={industry.id}
                    className="glass-card border-olive/10 hover:border-olive/30 transition-all p-4 md:p-6"
                  >
                    <div className="mb-4 text-olive">
                      <Icon size={32} />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-white">
                      {industry.name}
                    </h3>
                    <p className="text-olive-light text-sm mb-4">
                      {industry.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {industry.features.map((feature, index) => (
                        <Badge 
                          key={index} 
                          variant="outline" 
                          className="bg-dark-200 text-olive-light border-olive/20"
                        >
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="absolute top-1/2 right-4 transform -translate-y-1/2 z-10">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full bg-dark/50 border-olive/20 text-olive hover:bg-dark hover:text-olive-light"
              onClick={handleNext}
            >
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Indicators */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full ${
                  index === activeIndex ? "bg-olive" : "bg-olive/30"
                }`}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
