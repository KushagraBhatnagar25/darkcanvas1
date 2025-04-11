
import { useState, useEffect } from "react";

const StatsSection = () => {
  const stats = [
    { value: 80, label: "Project Completion Rate", suffix: "%" },
    { value: 50, label: "Operating Cost Reduction", suffix: "%" },
    { value: 90, label: "Business Workflow Efficiency", suffix: "%" },
  ];

  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setAnimated(true);
  }, []);

  return (
    <section className="py-12 px-6 md:px-12">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="glass-card rounded-lg p-8 text-center transform transition duration-500 hover:translate-y-[-5px]"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              <div className="text-5xl font-bold mb-2 text-olive">
                {animated ? stat.value : 0}
                {stat.suffix}
              </div>
              <div className="text-lg text-olive-light">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
