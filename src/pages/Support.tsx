import { motion } from 'framer-motion';
import { Badge } from "@/components/ui/badge";
import { MousePointerClick, ArrowRight, Phone, Mail, MessageSquare, Headphones, Clock, Shield, Users, Monitor, Code } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from 'react-helmet-async';

const Support = () => {
  const supportChannels = [
    {
      title: 'Email Support',
      description: 'Get help via email for non-urgent issues. Our support team will respond within 24 hours.',
      icon: Mail,
      contact: 'hello@napps.in'
    },
    {
      title: 'Phone Support',
      description: 'Speak directly with our support team for immediate assistance. Available during business hours.',
      icon: Phone,
      contact: '+91 9457425914'
    },
    {
      title: 'Live Chat',
      description: 'Get instant help through our live chat system. Available 24/7 for all customers.',
      icon: MessageSquare,
      contact: 'Click to chat'
    },
    {
      title: '24/7 Emergency Support',
      description: 'For critical issues that require immediate attention, use our emergency support line.',
      icon: Headphones,
      contact: '+91 9457425914'
    }
  ];

  const supportFeatures = [
    {
      title: 'Quick Response Time',
      description: 'Our average response time is less than 15 minutes for priority issues.',
      icon: Clock
    },
    {
      title: 'Expert Team',
      description: 'Our support team consists of certified professionals with years of experience.',
      icon: Shield
    },
    {
      title: 'Multi-Channel Support',
      description: 'Get help through email, phone, live chat, or ticket system.',
      icon: Users
    },
    {
      title: '24/7 Availability',
      description: 'We provide round-the-clock support for all our customers.',
      icon: Monitor
    },
    {
      title: 'Technical Expertise',
      description: 'Our team is proficient in web development, mobile apps, and cloud services.',
      icon: Code
    }
  ];

  return (
    <>
      <Helmet>
        <title>24/7 Support | Napps - Professional Technical Support</title>
        <meta name="description" content="Get professional technical support for web development, mobile apps, and cloud services. 24/7 availability with quick response times." />
        <meta name="keywords" content="technical support, web development support, 24/7 support, emergency support, customer service" />
        <meta property="og:title" content="24/7 Support | Napps" />
        <meta property="og:description" content="Get professional technical support for web development, mobile apps, and cloud services. 24/7 availability with quick response times." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="24/7 Support | Napps" />
        <meta name="twitter:description" content="Get professional technical support for web development, mobile apps, and cloud services. 24/7 availability with quick response times." />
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
              <span>Support</span>
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
              24/7 Technical Support
            </h1>
            
            <p className="text-lg text-olive-light mb-8 max-w-3xl mx-auto">
              Get professional technical support for all your web development and digital solutions needs. Our expert team is available 24/7 to help you with any issues.
            </p>
          </motion.div>

          <div className="mt-16">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              {supportChannels.map((channel, index) => {
                const Icon = channel.icon;
                return (
                  <motion.div
                    key={channel.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-dark-200 p-6 rounded-lg border border-olive/10 hover:border-olive/30 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-full bg-olive/10">
                        <Icon className="h-6 w-6 text-olive" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-white">{channel.title}</h2>
                        <p className="text-olive-light mb-2">{channel.description}</p>
                        <p className="text-olive-light font-medium">{channel.contact}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mt-16"
            >
              <h2 className="text-3xl font-bold text-white mb-8">Why Choose Our Support?</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {supportFeatures.map((feature, index) => {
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
                        <div className="p-3 rounded-full bg-olive/10">
                          <Icon className="h-6 w-6 text-olive" />
                        </div>
                        <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                        <p className="text-center text-olive-light">{feature.description}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-16 bg-olive rounded-lg p-8 text-center"
            >
              <h2 className="text-3xl font-bold mb-4 text-dark">Need Immediate Help?</h2>
              <p className="text-lg mb-6 text-dark">Contact our support team for quick assistance.</p>
              <Link to="/contact" className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-dark bg-white hover:bg-olive-light transition-colors">
                Contact Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Support;
