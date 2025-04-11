
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="pt-28 pb-16 md:pt-40 md:pb-24 px-6 md:px-12">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="order-2 md:order-1 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
            Transform Your Business with{" "}
            <span className="text-gradient-olive">Strategic Software</span> Solutions
          </h1>
          <p className="text-lg md:text-xl text-olive-light mb-8 max-w-xl">
            Your partner in enterprise software development that elevates your business with tailored SaaS solutions and strategic implementation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="bg-olive hover:bg-olive-dark text-dark px-6 py-6 font-medium text-base">
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" className="border-olive text-olive hover:bg-olive/10 py-6">
              Learn More
            </Button>
          </div>
        </div>
        <div className="order-1 md:order-2 flex justify-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <div className="relative rounded-full w-64 h-64 md:w-80 md:h-80 overflow-hidden border-4 border-olive/20 bg-dark-200">
            <img 
              src="/lovable-uploads/3eac95a6-27f7-4907-a264-854de14e7c9c.png" 
              alt="Professional software expert" 
              className="absolute top-0 left-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
