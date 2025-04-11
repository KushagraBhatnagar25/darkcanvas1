
import { 
  Code, 
  Database, 
  LineChart, 
  Shield, 
  Smartphone, 
  Cloud,
  ShoppingCart,
  Globe
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const ServicesSection = () => {
  const services = [
    {
      title: "Custom Web Development",
      description: "Tailored web applications designed for your specific business needs and scalability requirements.",
      icon: Code,
    },
    {
      title: "Mobile App Development",
      description: "Cross-platform and native mobile applications that work seamlessly across all devices.",
      icon: Smartphone,
    },
    {
      title: "Inventory Management",
      description: "Advanced systems to track, manage, and optimize your inventory with real-time analytics.",
      icon: Database,
    },
    {
      title: "Point of Sale (POS)",
      description: "Streamlined checkout processes with integrated payment solutions and inventory tracking.",
      icon: ShoppingCart,
    },
    {
      title: "E-commerce Solutions",
      description: "Complete online shopping platforms with secure payment gateways and inventory management.",
      icon: Globe,
    },
    {
      title: "Cloud Infrastructure",
      description: "Secure, scalable, and reliable cloud solutions for growing businesses.",
      icon: Cloud,
    },
    {
      title: "Data Analytics",
      description: "Transform your raw data into actionable insights with advanced analytics tools.",
      icon: LineChart,
    },
    {
      title: "Cybersecurity",
      description: "Protect your digital assets with enterprise-grade security solutions and protocols.",
      icon: Shield,
    },
  ];

  return (
    <section id="services" className="py-20 px-6 md:px-12">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="bg-dark-200 text-olive mb-3">Our Services</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Comprehensive <span className="text-gradient-olive">Software Solutions</span>
          </h2>
          <p className="text-olive-light max-w-2xl mx-auto">
            Our suite of enterprise-grade software services designed to transform 
            your business processes and drive growth
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="glass-card rounded-lg p-6 transition-all duration-300 hover:border-olive/40 hover:shadow-lg hover:shadow-olive/5"
            >
              <div className="mb-4 text-olive p-3 bg-dark-200 rounded-full inline-block">
                <service.icon size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">{service.title}</h3>
              <p className="text-olive-light text-sm">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
