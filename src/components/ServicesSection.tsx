
import { 
  Code, 
  Database, 
  LineChart, 
  Shield, 
  Smartphone, 
  Cloud 
} from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      title: "Web Development",
      description: "Custom web applications designed for your business needs and scalability",
      icon: Code,
    },
    {
      title: "Mobile Solutions",
      description: "Cross-platform mobile applications that work on all devices seamlessly",
      icon: Smartphone,
    },
    {
      title: "Cloud Infrastructure",
      description: "Secure and scalable cloud solutions for growing businesses",
      icon: Cloud,
    },
    {
      title: "Data Analytics",
      description: "Turn your data into actionable insights with advanced analytics",
      icon: LineChart,
    },
    {
      title: "Cybersecurity",
      description: "Protect your digital assets with enterprise-grade security solutions",
      icon: Shield,
    },
    {
      title: "Database Solutions",
      description: "Optimized database architecture for performance and reliability",
      icon: Database,
    },
  ];

  return (
    <section id="services" className="py-16 px-6 md:px-12">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-4 text-center text-white">What we <span className="text-gradient-olive">Offer</span></h2>
        <p className="text-xl text-olive-light text-center mb-12 max-w-3xl mx-auto">
          Our comprehensive suite of software services designed to transform your business
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="glass-card rounded-lg p-6 transition-all duration-300 hover:border-olive/40 hover:shadow-lg hover:shadow-olive/10"
            >
              <div className="mb-4 text-olive p-3 bg-dark-200 rounded-md inline-block">
                <service.icon size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">{service.title}</h3>
              <p className="text-olive-light">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
