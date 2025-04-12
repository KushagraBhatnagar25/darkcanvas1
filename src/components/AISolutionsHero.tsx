import { Server, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const AISolutionsHero = () => {
  return (
    <section className="relative py-24 bg-dark-200">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center mb-8">
            <div className="bg-olive/10 p-2 rounded-full">
              <Server className="w-6 h-6 text-olive" />
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Transform Your Business with AI Solutions
          </h2>
          
          <p className="text-xl md:text-2xl text-olive-light mb-12 max-w-3xl mx-auto">
            Discover how our cutting-edge AI solutions can revolutionize your business operations across multiple industries.
          </p>

          <div className="flex flex-col md:flex-row justify-center gap-4">
            <Link to="/ai-solutions">
              <Button size="lg" className="bg-olive hover:bg-olive-dark text-white px-8 py-4 flex items-center gap-2">
                Explore AI Solutions
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            
            <Button
              variant="outline"
              size="lg"
              className="border-olive text-olive hover:bg-olive/10 px-8 py-4 flex items-center gap-2"
            >
              Learn More
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AISolutionsHero;
