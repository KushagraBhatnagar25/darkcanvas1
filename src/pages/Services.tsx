import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Store, ShoppingBag, Code, Shield, Users, BarChart2, TrendingUp, Sparkles } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: 'Enterprise Inventory Management',
      description: 'Advanced inventory management solutions for businesses of all sizes.',
      icon: Store,
      features: [
        'Real-time Inventory Tracking',
        'Multi-Location Management',
        'Smart Reordering System',
        'Barcode & QR Code Integration',
        'Automated Stock Alerts',
        'Custom Reporting & Analytics'
      ],
      href: '/solutions/inventory-management',
    },
    {
      title: 'POS & Retail Solutions',
      description: 'Modern point of sale systems that streamline your retail operations.',
      icon: ShoppingBag,
      features: [
        'Multi-Channel POS Integration',
        'Customer Loyalty Programs',
        'Sales Analytics',
        'Mobile POS Solutions',
        'Custom Receipt Templates',
        'Employee Management'
      ],
      href: '/solutions/pos-systems',
    },
    {
      title: 'Custom Software Development',
      description: 'Tailored software solutions that meet your unique business needs.',
      icon: Code,
      features: [
        'Web Application Development',
        'Mobile App Development',
        'API Integration',
        'Custom CRM Systems',
        'Enterprise Integration',
        'Scalable Architecture'
      ],
      href: '/solutions/custom-software',
    },
    {
      title: 'Business Intelligence',
      description: 'Data-driven insights to optimize your business operations.',
      icon: BarChart2,
      features: [
        'Custom Dashboards',
        'Real-time Analytics',
        'Predictive Analytics',
        'Data Visualization',
        'KPI Tracking',
        'Custom Reports'
      ],
      href: '/solutions/business-intelligence',
    },
    {
      title: 'Digital Transformation',
      description: 'Modernize your business with digital solutions.',
      icon: Sparkles,
      features: [
        'Cloud Migration',
        'Digital Workflows',
        'Automation Solutions',
        'Process Optimization',
        'Technology Consulting',
        'Change Management'
      ],
      href: '/solutions/digital-transformation',
    },
    {
      title: 'Security & Compliance',
      description: 'Protect your business with robust security solutions.',
      icon: Shield,
      features: [
        'Data Encryption',
        'Access Control',
        'Audit Trails',
        'Compliance Management',
        'Security Monitoring',
        'Disaster Recovery'
      ],
      href: '/solutions/security',
    },
  ];

  return (
    <div className="min-h-screen bg-dark-100">
      <div className="mx-auto max-w-7xl px-6 sm:px-12 pt-32 md:pt-40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Enterprise Software Solutions
          </h1>
          <p className="text-lg md:text-xl text-olive-light max-w-3xl mx-auto mb-12">
            Transform your business operations with our comprehensive suite of enterprise software solutions.
            From inventory management to custom software development, we provide tailored solutions that drive growth and efficiency.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-dark-200 hover:bg-dark-300 transition-colors rounded-2xl p-6"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-2 bg-olive/10 rounded-full">
                  <service.icon className="h-6 w-6 text-olive" />
                </div>
                <h3 className="text-xl font-semibold text-white">{service.title}</h3>
              </div>
              
              <p className="text-olive-light mb-8">{service.description}</p>
              
              <div className="space-y-2">
                {service.features.map((feature) => (
                  <p key={feature} className="flex items-center gap-2 text-olive-light">
                    <span className="h-1.5 w-1.5 rounded-full bg-olive" />
                    {feature}
                  </p>
                ))}
              </div>

              <Link
                to={service.href}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-olive hover:bg-olive-dark text-dark transition-colors mt-6"
              >
                Learn More
                <TrendingUp className="h-4 w-4" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-16 mb-32 bg-dark-200 rounded-2xl p-8 text-center"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Business?</h2>
          <p className="text-lg text-olive-light mb-8">
            Let's discuss how our enterprise solutions can help streamline your operations and drive growth.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-olive hover:bg-olive-dark text-dark transition-colors"
          >
            Get Started Today
            <Users className="h-5 w-5" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;
