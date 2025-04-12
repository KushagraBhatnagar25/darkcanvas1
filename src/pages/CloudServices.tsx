import { motion } from 'framer-motion';
import { Badge } from "@/components/ui/badge";
import { MousePointerClick, ArrowRight, Briefcase, Award, MessageSquare, Calendar, Clock, MapPin, TrendingUp, ShieldCheck, Code2, Target, Sparkles, MessageCircle, UserCheck, UserPlus, Users2, Lock, Search, AlertCircle, Phone, PhoneCall, Globe, Code, Rocket, Shield, Users, Layout, Settings, Zap, Database, BarChart2, Download, Upload, User, Globe2 } from "lucide-react";
import { Helmet } from 'react-helmet-async';

const CloudServices = () => {
  const services = [
    {
      title: 'Cloud Migration',
      description: 'Seamless transition to the cloud with minimal downtime.',
      icon: Globe,
      features: [
        { text: 'Infrastructure assessment', icon: Target },
        { text: 'Migration planning', icon: Calendar },
        { text: 'Data transfer', icon: Upload },
        { text: 'Performance optimization', icon: Rocket },
        { text: 'Post-migration support', icon: ShieldCheck },
      ],
    },
    {
      title: 'Infrastructure Management',
      description: 'Efficient management of your cloud resources.',
      icon: Layout,
      features: [
        { text: 'Resource optimization', icon: BarChart2 },
        { text: 'Cost management', icon: BarChart2 },
        { text: 'Performance monitoring', icon: TrendingUp },
        { text: 'Scalability planning', icon: TrendingUp },
        { text: 'Security compliance', icon: Shield },
      ],
    },
    {
      title: 'DevOps Implementation',
      description: 'Streamline your development and operations processes.',
      icon: Code2,
      features: [
        { text: 'CI/CD pipeline setup', icon: Target },
        { text: 'Automated testing', icon: Zap },
        { text: 'Infrastructure as Code', icon: Code },
        { text: 'Monitoring systems', icon: BarChart2 },
        { text: 'Continuous deployment', icon: Rocket },
      ],
    },
    {
      title: 'Cloud Security',
      description: 'Protect your cloud infrastructure and data.',
      icon: Shield,
      features: [
        { text: 'Security audits', icon: ShieldCheck },
        { text: 'Compliance management', icon: Shield },
        { text: 'Data encryption', icon: Lock },
        { text: 'Access control', icon: Users2 },
        { text: 'Security monitoring', icon: AlertCircle },
      ],
    },
  ];

  const benefits = [
    {
      title: 'Cost Efficiency',
      description: 'Reduce infrastructure costs while maintaining high performance.',
      icon: BarChart2,
    },
    {
      title: 'Scalability',
      description: 'Easily scale resources up or down based on demand.',
      icon: TrendingUp,
    },
    {
      title: 'Reliability',
      description: 'High availability and disaster recovery solutions.',
      icon: ShieldCheck,
    },
    {
      title: 'Security',
      description: 'Enterprise-grade security and compliance.',
      icon: Shield,
    },
  ];

  return (
    <>
      <Helmet>
        <title>Cloud Services | Napps - Enterprise Cloud Solutions</title>
        <meta name="description" content="Expert cloud services including migration, infrastructure management, DevOps implementation, and security solutions. We help businesses optimize their cloud resources and achieve maximum efficiency." />
        <meta name="keywords" content="cloud services, cloud migration, infrastructure management, DevOps, cloud security, AWS, Azure, cloud optimization" />
        <meta property="og:title" content="Cloud Services | Napps" />
        <meta property="og:description" content="Expert cloud services including migration, infrastructure management, DevOps implementation, and security solutions. We help businesses optimize their cloud resources and achieve maximum efficiency." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Cloud Services | Napps" />
        <meta name="twitter:description" content="Expert cloud services including migration, infrastructure management, DevOps implementation, and security solutions. We help businesses optimize their cloud resources and achieve maximum efficiency." />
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
              <span>Cloud Services</span>
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
              Enterprise Cloud Solutions
            </h1>
            
            <p className="text-lg text-olive-light mb-8 max-w-3xl mx-auto">
              We help businesses optimize their cloud infrastructure, improve efficiency, and ensure security with our comprehensive cloud services.
            </p>
          </motion.div>

          <div className="mt-16">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4"
            >
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-dark-200 rounded-lg border border-olive/10 hover:border-olive/30 transition-all overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-olive/10 mb-4">
                      <service.icon className="text-olive w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                    <p className="text-olive-light mb-4">{service.description}</p>
                    
                    <div className="flex flex-col gap-2">
                      {service.features.map((feature, featureIndex) => (
                        <div key={feature.text} className="flex items-center gap-2">
                          <feature.icon className="w-4 h-4 text-olive" />
                          <span className="text-olive-light">{feature.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-16 bg-olive rounded-lg p-8 text-center text-white"
          >
            <h2 className="text-3xl font-bold mb-4">Ready to Move to the Cloud?</h2>
            <p className="text-lg mb-6">Let's discuss how we can help you optimize your cloud infrastructure.</p>
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-3 border border-white text-base font-medium rounded-md text-white bg-olive-light hover:bg-olive-dark transition-colors"
            >
              Get in Touch
              <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </motion.div>

          <div className="mt-16">
            <h2 className="text-2xl font-bold text-white mb-4">Key Benefits</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-dark-200 rounded-lg p-6"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-olive/10 mb-4">
                    <benefit.icon className="text-olive w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                  <p className="text-olive-light">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CloudServices;
