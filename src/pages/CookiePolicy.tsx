import { motion } from 'framer-motion';
import { Badge } from "@/components/ui/badge";
import { MousePointerClick, ArrowRight, Briefcase, Award, MessageSquare, Calendar, Clock, MapPin, TrendingUp, ShieldCheck, Code2, Target, Sparkles, MessageCircle, UserCheck, UserPlus, Users2, Lock, Search, AlertCircle, Phone, PhoneCall, Globe, Code, Rocket, Shield, Users, Layout, Settings, Zap, Database, BarChart2, Download, Upload, User, Globe2 } from "lucide-react";
import { Helmet } from 'react-helmet-async';

const CookiePolicy = () => {
  const sections = [
    {
      title: 'What are Cookies?',
      content: [
        'Cookies are small text files that are stored on your device when you visit websites. They help us provide you with a better browsing experience and allow us to understand how our website is being used.',
        'Cookies can be "persistent" or "session" cookies. Persistent cookies remain on your device until they expire or are deleted, while session cookies are deleted when you close your browser.',
      ],
    },
    {
      title: 'Types of Cookies We Use',
      content: [
        'Essential Cookies: These cookies are necessary for the website to function properly.',
        'Performance Cookies: These cookies help us understand how visitors interact with our website.',
        'Functional Cookies: These cookies enable enhanced functionality and personalization.',
        'Targeting Cookies: These cookies may be set through our site by our advertising partners.',
      ],
    },
    {
      title: 'Managing Cookies',
      content: [
        'You can manage cookies through your browser settings.',
        'You can also use our cookie consent tool to manage your preferences.',
        'Please note that disabling cookies may affect your ability to use certain features of our website.',
      ],
    },
    {
      title: 'Third Party Cookies',
      content: [
        'We use third-party services that may set cookies on your device.',
        'These include analytics services, social media platforms, and advertising networks.',
        'You can opt-out of these cookies through their respective privacy policies.',
      ],
    },
    {
      title: 'Changes to this Cookie Policy',
      content: [
        'We may update our Cookie Policy from time to time.',
        'Any changes will be posted on this page with a new effective date.',
        'We encourage you to review this policy periodically for any updates.',
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>Cookie Policy | Napps - Your Privacy Matters</title>
        <meta name="description" content="Learn about our cookie policy and how we use cookies to enhance your browsing experience while respecting your privacy." />
        <meta name="keywords" content="cookie policy, privacy, data protection, website cookies, user privacy" />
        <meta property="og:title" content="Cookie Policy | Napps" />
        <meta property="og:description" content="Learn about our cookie policy and how we use cookies to enhance your browsing experience while respecting your privacy." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Cookie Policy | Napps" />
        <meta name="twitter:description" content="Learn about our cookie policy and how we use cookies to enhance your browsing experience while respecting your privacy." />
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
              <span>Cookie Policy</span>
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
              Cookie Policy
            </h1>
            
            <p className="text-lg text-olive-light mb-8 max-w-3xl mx-auto">
              Learn about how we use cookies to enhance your browsing experience while respecting your privacy.
            </p>
          </motion.div>

          <div className="mt-16">
            <div className="space-y-12">
              {sections.map((section, index) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-dark-200 rounded-lg p-6"
                >
                  <h2 className="text-2xl font-bold text-white mb-4">{section.title}</h2>
                  <div className="space-y-4">
                    {section.content.map((item, itemIndex) => (
                      <p key={itemIndex} className="text-olive-light">
                        {item}
                      </p>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-16 bg-olive rounded-lg p-8 text-center text-white"
          >
            <h2 className="text-3xl font-bold mb-4">Have Questions?</h2>
            <p className="text-lg mb-6">Need more information about our cookie policy? Contact our privacy team.</p>
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-3 border border-white text-base font-medium rounded-md text-white bg-olive-light hover:bg-olive-dark transition-colors"
            >
              Contact Us
              <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </motion.div>

          <div className="mt-16 text-center text-olive-light">
            <p>Effective Date: January 1, 2024</p>
            <p>Version: 1.0</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default CookiePolicy;
