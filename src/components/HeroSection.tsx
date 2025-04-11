
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MousePointerClick, ArrowRight, ChevronRight } from "lucide-react";

const HeroSection = () => {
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
            <Button className="bg-olive hover:bg-olive-dark text-dark px-6 py-6 font-medium text-base">
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" className="border-olive text-olive hover:bg-olive/10 py-6">
              Our Services
              <ChevronRight className="ml-1 h-5 w-5" />
            </Button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 w-full">
            {['Retail', 'E-commerce', 'Healthcare', 'Real Estate'].map((industry, index) => (
              <div key={index} className="p-4 glass-card rounded-lg">
                <p className="text-olive font-medium">{industry}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
