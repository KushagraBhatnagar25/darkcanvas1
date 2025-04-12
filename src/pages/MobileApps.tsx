import { motion } from 'framer-motion';
import { Badge } from "@/components/ui/badge";
import { 
  MousePointerClick, 
  ArrowRight, 
  Globe, 
  Briefcase, 
  Award, 
  MessageSquare, 
  Calendar, 
  Clock, 
  MapPin, 
  TrendingUp, 
  ShieldCheck, 
  Code2, 
  Target, 
  Sparkles, 
  MessageCircle, 
  UserCheck, 
  UserPlus, 
  Users2, 
  Lock, 
  Search, 
  AlertCircle, 
  Phone, 
  PhoneCall, 
  Code, 
  Rocket, 
  Shield, 
  Users, 
  Layout, 
  Settings, 
  Zap, 
  Database, 
  BarChart2, 
  Download, 
  Upload, 
  User, 
  Globe2 
} from "lucide-react";
import { Helmet } from 'react-helmet-async';

const MobileApps = () => {
  const services = [
    {
      title: 'Native App Development',
      description: 'High-performance native apps for iOS and Android.',
      icon: Phone,
      features: [
        { text: 'Swift/Kotlin development', icon: Code },
        { text: 'Native UI components', icon: Layout },
        { text: 'Performance optimization', icon: Rocket },
        { text: 'Push notifications', icon: PhoneCall },
        { text: 'App Store optimization', icon: ShieldCheck }
      ],
    },
    {
      title: 'Cross-Platform Apps',
      description: 'Efficient development for multiple platforms.',
      icon: Globe,
      features: [
        { text: 'React Native', icon: Code2 },
        { text: 'Flutter', icon: Target },
        { text: 'Shared codebase', icon: Users2 },
        { text: 'Platform-specific UI', icon: Layout },
        { text: 'Performance optimization', icon: Rocket }
      ],
    },
    {
      title: 'Enterprise Solutions',
      description: 'Custom mobile solutions for businesses.',
      icon: Briefcase,
      features: [
        { text: 'Secure authentication', icon: Lock },
        { text: 'Data synchronization', icon: Database },
        { text: 'Offline capabilities', icon: Download },
        { text: 'Enterprise integration', icon: Upload },
        { text: 'Custom APIs', icon: Code }
      ],
    },
    {
      title: 'App Store Services',
      description: 'Comprehensive app store support and optimization.',
      icon: Globe2,
      features: [
        { text: 'App Store submission', icon: Upload },
        { text: 'ASO optimization', icon: Search },
        { text: 'Compliance checks', icon: Shield },
        { text: 'Update management', icon: Clock },
        { text: 'Analytics integration', icon: BarChart2 }
      ],
    },
  ];

  const developmentProcess = [
    {
      title: 'Discovery & Planning',
      description: 'Understanding your requirements and creating a detailed project plan.',
      icon: Target,
    },
    {
      title: 'Design & Prototyping',
      description: 'Creating user-friendly interfaces and interactive prototypes.',
      icon: Layout,
    },
    {
      title: 'Development & Testing',
      description: 'Building robust applications with thorough testing and quality assurance.',
      icon: Code,
    },
    {
      title: 'Launch & Support',
      description: 'App store submission and ongoing maintenance and support.',
      icon: Rocket,
    },
  ];

  const whyChooseUs = [
    {
      title: 'Expertise',
      description: 'Our team has extensive experience in mobile app development across various platforms.',
      icon: Users2,
    },
    {
      title: 'Quality',
      description: 'We deliver high-quality apps that meet your specifications and exceed expectations.',
      icon: Shield,
    },
    {
      title: 'Support',
      description: 'We provide comprehensive support throughout the development process and beyond.',
      icon: Users2,
    },
    {
      title: 'Innovation',
      description: 'We stay ahead of technology trends to deliver cutting-edge mobile solutions.',
      icon: Zap,
    },
  ];

  return (
    <>
      <Helmet>
        <title>Mobile App Development Services | Napps - Build Your App</title>
        <meta name="description" content="Expert mobile app development services for iOS and Android. Native and cross-platform app development with comprehensive app store support." />
        <meta name="keywords" content="mobile app development, ios app development, android app development, native app development, cross-platform apps, enterprise mobile solutions, app store optimization" />
        <meta property="og:title" content="Mobile App Development Services | Napps" />
        <meta property="og:description" content="Expert mobile app development services for iOS and Android. Native and cross-platform app development with comprehensive app store support." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Mobile App Development Services | Napps" />
        <meta name="twitter:description" content="Expert mobile app development services for iOS and Android. Native and cross-platform app development with comprehensive app store support." />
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
              <span>Mobile Apps</span>
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
              Mobile App Development
            </h1>
            
            <p className="text-lg text-olive-light mb-8 max-w-3xl mx-auto">
              We create innovative mobile applications that connect with your audience and drive business growth. From native iOS and Android apps to cross-platform solutions, we deliver high-quality mobile experiences.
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
                    
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature, featureIndex) => (
                        <Badge
                          key={feature.text}
                          variant="outline"
                          className="bg-dark-200/50 text-olive-light hover:bg-olive/10 transition-colors flex items-center gap-2"
                        >
                          <feature.icon className="w-4 h-4" />
                          {feature.text}
                        </Badge>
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
            <h2 className="text-3xl font-bold mb-4">Ready to Launch Your Mobile App?</h2>
            <p className="text-lg mb-6">Let's discuss how we can create a mobile app that meets your business goals.</p>
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-3 border border-white text-base font-medium rounded-md text-white bg-olive-light hover:bg-olive-dark transition-colors"
            >
              Get in Touch
              <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </motion.div>

          <div className="mt-16">
            <h2 className="text-2xl font-bold text-white mb-4">Our Development Process</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {developmentProcess.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-dark-200 rounded-lg p-6"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-olive/10 mb-4">
                    <step.icon className="text-olive w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-olive-light">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-bold text-white mb-4">Why Choose Us?</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {whyChooseUs.map((reason, index) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-dark-200 rounded-lg p-6"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-olive/10 mb-4">
                    <reason.icon className="text-olive w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{reason.title}</h3>
                  <p className="text-olive-light">{reason.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MobileApps;
