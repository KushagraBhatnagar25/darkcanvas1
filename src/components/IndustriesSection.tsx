
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const IndustriesSection = () => {
  const industries = [
    {
      id: 1,
      name: "Healthcare",
      description: "Digital solutions that improve patient care and streamline operations",
      image: "bg-dark-200",
    },
    {
      id: 2,
      name: "Finance",
      description: "Secure platforms for financial services and banking operations",
      image: "bg-dark-200",
    },
    {
      id: 3,
      name: "Education",
      description: "Learning management systems and educational technology",
      image: "bg-dark-200",
    },
    {
      id: 4,
      name: "E-commerce",
      description: "Scalable online shopping platforms and inventory management",
      image: "bg-dark-200",
    },
    {
      id: 5,
      name: "Manufacturing",
      description: "Process automation and supply chain optimization",
      image: "bg-dark-200",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? industries.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === industries.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-16 px-6 md:px-12">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center text-white">
          Industries we <span className="text-gradient-olive">serve</span>
        </h2>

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

          <div className="relative h-[300px] md:h-[400px]">
            <div className={`${industries[activeIndex].image} absolute inset-0 flex items-center p-8 md:p-12`}>
              <div className="max-w-lg">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">
                  {industries[activeIndex].name}
                </h3>
                <p className="text-olive-light text-lg">
                  {industries[activeIndex].description}
                </p>
              </div>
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
            {industries.map((_, index) => (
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
