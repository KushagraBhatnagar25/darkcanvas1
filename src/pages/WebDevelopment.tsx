import { motion } from 'framer-motion';
import { Badge } from "@/components/ui/badge";
import { MousePointerClick, ArrowRight, Code, Layout, Phone, Tablet, Monitor, Rocket, Shield, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from 'react-helmet-async';

const WebDevelopment = () => {
  const features = [
    {
      title: 'Responsive Design',
      description: 'We create websites that look great on all devices, from mobile phones to desktop computers.',
      icon: Phone,
    },
    {
      title: 'Modern UI/UX',
      description: 'Our designs focus on user experience and intuitive interfaces that make your website easy to use.',
      icon: Layout,
    },
    {
      title: 'Performance Optimization',
      description: 'We optimize your website for fast loading times and excellent performance metrics.',
      icon: Rocket,
    },
    {
      title: 'Security',
      description: 'Your website is protected with the latest security measures and best practices.',
      icon: Shield,
    },
    {
      title: 'Scalability',
      description: 'We build architectures that can grow with your business and handle increasing traffic.',
      icon: Monitor,
    },
    {
      title: 'SEO Optimization',
      description: 'Our development practices ensure your website is optimized for search engines.',
      icon: Tablet,
    },
  ];

  return (
    <>
      <Helmet>
        <title>Web Development Services | Napps - Modern Web Solutions</title>
        <meta name="description" content="Professional web development services including responsive design, performance optimization, and security. Build modern, scalable websites with Napps." />
        <meta name="keywords" content="web development, responsive design, UI/UX design, performance optimization, website security, scalable web solutions" />
        <meta property="og:title" content="Web Development Services | Napps" />
        <meta property="og:description" content="Professional web development services including responsive design, performance optimization, and security. Build modern, scalable websites with Napps." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Web Development Services | Napps" />
        <meta name="twitter:description" content="Professional web development services including responsive design, performance optimization, and security. Build modern, scalable websites with Napps." />
      </Helmet>

      <section className="py-20 md:py-32 px-6 md:px-12 overflow-hidden relative bg-dark-300">
        {/* Background elements */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-olive/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-olive/5 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <Badge variant="outline" className="bg-dark-200 text-olive mb-6 py-1.5 px-4 flex items-center gap-2">
              <MousePointerClick size={14} />
              <span>Web Development</span>
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
              Modern Web Development
            </h1>
            
            <p className="text-lg text-olive-light mb-8 max-w-3xl mx-auto">
              We create cutting-edge web applications that deliver exceptional user experiences and drive business growth.
            </p>
          </motion.div>

          <div className="mt-16">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-dark-200 p-6 rounded-lg border border-olive/10 hover:border-olive/30 transition-all"
                  >
                    <div className="flex flex-col items-center gap-4">
                      <div className="p-3 rounded-full bg-olive/10 group-hover:bg-olive/20 transition-colors">
                        <Icon className="h-6 w-6 text-olive" />
                      </div>
                      <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                      <p className="text-center text-olive-light">{feature.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-16 bg-olive rounded-lg p-8 text-center"
            >
              <h2 className="text-3xl font-bold mb-4 text-dark">Ready to Launch Your Web Project?</h2>
              <p className="text-lg mb-6 text-dark">Let's create something amazing together.</p>
              <Link to="/contact" className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-dark bg-white hover:bg-olive-light transition-colors">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-16"
            >
              <h2 className="text-3xl font-bold text-white mb-8">Our Development Process</h2>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-olive/10">
                    <Code className="h-6 w-6 text-olive" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">Requirement Analysis</h3>
                    <p className="text-olive-light">We work closely with you to understand your needs and goals.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-olive/10">
                    <Layout className="h-6 w-6 text-olive" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">Design & Development</h3>
                    <p className="text-olive-light">We create modern, responsive designs and implement them with best practices.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-olive/10">
                    <Shield className="h-6 w-6 text-olive" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">Testing & Security</h3>
                    <p className="text-olive-light">We ensure your website is secure and performs well under all conditions.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-olive/10">
                    <Users className="h-6 w-6 text-olive" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">Launch & Support</h3>
                    <p className="text-olive-light">We help you launch your website and provide ongoing support.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default WebDevelopment;
