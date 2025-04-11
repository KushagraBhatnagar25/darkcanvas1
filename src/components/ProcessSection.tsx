
import { 
  Lightbulb, 
  CodeSquare, 
  RotateCw, 
  Rocket,
  Shield, 
  BarChart 
} from "lucide-react";

const ProcessSection = () => {
  const steps = [
    {
      icon: Lightbulb,
      title: "Discover",
      description: "Understanding your needs and goals"
    },
    {
      icon: CodeSquare,
      title: "Design",
      description: "Creating prototypes & architectural plans"
    },
    {
      icon: Rocket,
      title: "Develop",
      description: "Building your custom solution"
    },
    {
      icon: RotateCw,
      title: "Deploy",
      description: "Launching and integrating your solution"
    },
    {
      icon: Shield,
      title: "Secure",
      description: "Implementing security protocols"
    },
    {
      icon: BarChart,
      title: "Scale",
      description: "Growing with your business needs"
    }
  ];

  return (
    <section className="py-16 px-6 md:px-12">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-4 text-center text-white">
          Innovative AI Consulting and Implementation for{" "}
          <span className="text-gradient-olive">Your Business</span>
        </h2>
        <p className="text-xl text-olive-light text-center mb-12 max-w-3xl mx-auto">
          Our proven methodology ensures successful software delivery and implementation
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-dark-200 border border-olive/20 flex items-center justify-center mb-4">
                <step.icon className="text-olive w-8 h-8 md:w-10 md:h-10" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white">{step.title}</h3>
              <p className="text-sm text-olive-light">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
