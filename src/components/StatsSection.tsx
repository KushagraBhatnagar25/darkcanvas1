
import { useState, useEffect } from "react";
import { CheckCircle, Clock, Code, Users } from "lucide-react";

const StatsSection = () => {
  const stats = [
    { 
      value: 95, 
      label: "Client Satisfaction", 
      suffix: "%",
      icon: CheckCircle 
    },
    { 
      value: 50, 
      label: "Operating Cost Reduction", 
      suffix: "%",
      icon: Clock
    },
    { 
      value: 25, 
      label: "Projects Completed", 
      suffix: "+",
      icon: Code
    },
    { 
      value: 150, 
      label: "Happy Clients", 
      suffix: "+",
      icon: Users
    }
  ];

  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setAnimated(true);
  }, []);

  return (
    <section className="py-16 px-6 md:px-12 bg-dark-200">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="glass-card rounded-lg p-6 text-center transition duration-500 hover:border-olive/30"
            >
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 rounded-full bg-olive/10 flex items-center justify-center text-olive">
                  <stat.icon size={24} />
                </div>
              </div>
              <div className="text-4xl font-bold mb-2 text-white">
                {animated ? stat.value : 0}{stat.suffix}
              </div>
              <div className="text-olive-light">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
