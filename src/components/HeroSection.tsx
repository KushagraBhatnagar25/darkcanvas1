import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MousePointerClick, ArrowRight, ChevronRight, Store, ShoppingBag, Hospital, Home } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const industries = [
    { name: "Retail", icon: Store },
    { name: "E-commerce", icon: ShoppingBag },
    { name: "Healthcare", icon: Hospital },
    { name: "Real Estate", icon: Home }
  ];

  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-28 px-6 md:px-12 overflow-hidden relative">
      {/* Background elements */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-olive/5 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-olive/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <Badge variant="outline" className="bg-dark-200 text-olive mb-6 py-1.5 px-4 flex items-center gap-2">
            <MousePointerClick size={14} />
            <span>Enterprise Software Solutions</span>
          </Badge>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
            Transforming Businesses with <span className="text-gradient-olive">Strategic Software</span> Solutions
          </h1>
          
          <p className="text-lg text-olive-light mb-8 max-w-3xl">
            Napps.in is your trusted partner in enterprise software development, 
            creating tailored solutions including advanced inventory management systems 
            with POS that drive efficiency, growth, and innovation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link to="/contact" className="block">
              <Button className="bg-olive hover:bg-olive-dark text-dark px-6 py-6 font-medium text-base">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/services" className="block">
              <Button variant="outline" className="border-olive text-olive hover:bg-olive/10 py-6">
                Our Services
                <ChevronRight className="ml-1 h-5 w-5" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 w-full">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <div 
                  key={index} 
                  className="p-4 glass-card rounded-lg border border-olive/10"
                >
                  <div className="flex flex-col items-center gap-2">
                    <div className="p-3 rounded-full bg-olive/10">
                      <Icon className="h-5 w-5 text-olive" />
                    </div>
                    <p className="text-olive font-medium">{industry.name}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
