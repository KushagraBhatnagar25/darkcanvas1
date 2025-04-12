import { motion } from 'framer-motion';
import { Badge } from "@/components/ui/badge";
import { MousePointerClick, ArrowRight, Briefcase, Award, MessageSquare, Calendar, Clock, MapPin, TrendingUp, ShieldCheck, Code2, Target, Sparkles, MessageCircle, UserCheck, UserPlus, Users2, Lock, Search, AlertCircle, Phone, PhoneCall, Globe, Code, Rocket, Shield, Users, Layout, Settings, Zap, Database, BarChart2, Download, Upload, User, Globe2 } from "lucide-react";
import { Helmet } from 'react-helmet-async';

const CaseStudies = () => {
  const caseStudies = [
    {
      title: 'E-commerce Platform Migration',
      category: 'Cloud Migration',
      icon: Globe,
      description: 'Successfully migrated a major e-commerce platform to AWS, resulting in 30% cost reduction and 50% performance improvement.',
      results: [
        { text: 'Reduced infrastructure costs by 30%', icon: BarChart2 },
        { text: 'Improved website performance by 50%', icon: Rocket },
        { text: 'Zero downtime during migration', icon: ShieldCheck },
        { text: 'Enhanced security measures', icon: Shield },
        { text: 'Scalable architecture for future growth', icon: TrendingUp },
      ],
      image: '/case-studies/ecommerce.jpg',
    },
    {
      title: 'AI-Powered Customer Support',
      category: 'AI Solutions',
      icon: MessageCircle,
      description: 'Developed an AI-powered chatbot that reduced customer support response time by 70% and improved customer satisfaction.',
      results: [
        { text: '70% reduction in response time', icon: Clock },
        { text: '95% customer satisfaction rate', icon: TrendingUp },
        { text: '24/7 customer support', icon: Globe2 },
        { text: 'Cost-effective solution', icon: BarChart2 },
        { text: 'Seamless integration', icon: Target },
      ],
      image: '/case-studies/ai-chatbot.jpg',
    },
    {
      title: 'Mobile App Development',
      category: 'Mobile Solutions',
      icon: Phone,
      description: 'Created a native mobile app for a fitness platform that increased user engagement by 150% and reduced app crashes by 90%.',
      results: [
        { text: '150% increase in user engagement', icon: TrendingUp },
        { text: '90% reduction in app crashes', icon: ShieldCheck },
        { text: 'Cross-platform compatibility', icon: Globe },
        { text: 'Push notification system', icon: MessageSquare },
        { text: 'Performance optimization', icon: Rocket },
      ],
      image: '/case-studies/mobile-app.jpg',
    },
    {
      title: 'Enterprise Resource Planning',
      category: 'Business Solutions',
      icon: Briefcase,
      description: 'Implemented a custom ERP system that streamlined business processes and reduced operational costs by 40%.',
      results: [
        { text: '40% reduction in operational costs', icon: BarChart2 },
        { text: '99.9% system uptime', icon: ShieldCheck },
        { text: 'Automated workflows', icon: Zap },
        { text: 'Real-time analytics', icon: BarChart2 },
        { text: 'Scalable architecture', icon: TrendingUp },
      ],
      image: '/case-studies/erp.jpg',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Case Studies | Napps - Our Success Stories</title>
        <meta name="description" content="Explore our success stories and case studies showcasing our expertise in cloud migration, AI solutions, mobile app development, and enterprise solutions." />
        <meta name="keywords" content="case studies, success stories, cloud migration, AI solutions, mobile apps, enterprise solutions" />
        <meta property="og:title" content="Case Studies | Napps" />
        <meta property="og:description" content="Explore our success stories and case studies showcasing our expertise in cloud migration, AI solutions, mobile app development, and enterprise solutions." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Case Studies | Napps" />
        <meta name="twitter:description" content="Explore our success stories and case studies showcasing our expertise in cloud migration, AI solutions, mobile app development, and enterprise solutions." />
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
              <span>Case Studies</span>
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
              Our Success Stories
            </h1>
            
            <p className="text-lg text-olive-light mb-8 max-w-3xl mx-auto">
              Explore our success stories and case studies that showcase our expertise in technology solutions.
            </p>
          </motion.div>

          <div className="mt-16">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4"
            >
              {caseStudies.map((study, index) => (
                <motion.div
                  key={study.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-dark-200 rounded-lg border border-olive/10 hover:border-olive/30 transition-all overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-olive/10 mb-4">
                      <study.icon className="text-olive w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{study.title}</h3>
                    <p className="text-olive-light mb-4">{study.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge
                        variant="outline"
                        className="bg-dark-200/50 text-olive-light hover:bg-olive/10 transition-colors"
                      >
                        {study.category}
                      </Badge>
                    </div>

                    <div className="flex flex-col gap-4">
                      {study.results.map((result, resultIndex) => (
                        <div key={result.text} className="flex items-center gap-2">
                          <result.icon className="w-4 h-4 text-olive" />
                          <span className="text-olive-light">{result.text}</span>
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
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
            <p className="text-lg mb-6">Let's discuss how we can help you achieve similar results.</p>
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-3 border border-white text-base font-medium rounded-md text-white bg-olive-light hover:bg-olive-dark transition-colors"
            >
              Get in Touch
              <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default CaseStudies;
