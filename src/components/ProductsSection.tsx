
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const ProductsSection = () => {
  return (
    <section id="products" className="py-16 px-6 md:px-12 bg-dark-200">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center text-white">
          Our <span className="text-gradient-olive">Product</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold mb-4 text-white">AI-Powered <span className="text-olive">Analytics</span></h3>
            <p className="text-olive-light mb-6">
              An all-in-one platform for businesses to analyze data, visualize trends, and make data-driven decisions using advanced AI algorithms. Streamline operations and gain unprecedented insights into your business performance.
            </p>
            <div className="flex space-x-4 mb-6">
              <Button className="bg-transparent hover:bg-olive/10 text-olive border border-olive">
                Free Trial
              </Button>
              <Button className="bg-olive hover:bg-olive-dark text-dark">
                Get Demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-dark-100 p-4 rounded-md">
                <span className="block text-olive font-semibold">Real-time</span>
                <span className="text-sm text-olive-light">Analytics</span>
              </div>
              <div className="bg-dark-100 p-4 rounded-md">
                <span className="block text-olive font-semibold">Custom</span>
                <span className="text-sm text-olive-light">Dashboards</span>
              </div>
              <div className="bg-dark-100 p-4 rounded-md">
                <span className="block text-olive font-semibold">Smart</span>
                <span className="text-sm text-olive-light">Predictions</span>
              </div>
            </div>
          </div>
          <div className="glass-card p-4 rounded-lg">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-dark-100 rounded-md aspect-[4/3]"></div>
              <div className="bg-dark-100 rounded-md aspect-[4/3]"></div>
              <div className="bg-dark-100 rounded-md aspect-[4/3]"></div>
              <div className="bg-dark-100 rounded-md aspect-[4/3]"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
