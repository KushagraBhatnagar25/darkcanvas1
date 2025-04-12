import { motion } from 'framer-motion';
import { Badge } from "@/components/ui/badge";
import { MousePointerClick, ArrowRight, Briefcase, Award, MessageSquare, Calendar, Clock, MapPin, TrendingUp, ShieldCheck, Code2, Target, Sparkles, MessageCircle, UserCheck, UserPlus, Users2, Lock, Search, AlertCircle, Phone, PhoneCall, Globe, Code, Rocket, Shield, Users, Layout, Settings, Zap, Database, BarChart2, Download, Upload, User, Globe2 } from "lucide-react";
import { Helmet } from 'react-helmet-async';

const Company = () => {
  const milestones = [
    {
      year: '2015',
      title: 'Company Founded',
      description: 'Napps was established with a vision to provide innovative technology solutions.',
      icon: Target,
    },
    {
      year: '2017',
      title: 'First Major Client',
      description: 'Successfully completed our first enterprise-level project.',
      icon: Briefcase,
    },
    {
      year: '2019',
      title: 'Global Expansion',
      description: 'Expanded our services to international markets.',
      icon: Globe,
    },
    {
      year: '2021',
      title: 'Awards & Recognition',
      description: 'Received industry awards for excellence in technology solutions.',
      icon: Award,
    },
    {
      year: '2023',
      title: 'Innovation Hub',
      description: 'Established our innovation center for emerging technologies.',
      icon: Sparkles,
    },
  ];

  const values = [
    {
      title: 'Innovation',
      description: 'We constantly push boundaries to deliver cutting-edge solutions.',
      icon: Zap,
    },
    {
      title: 'Excellence',
      description: 'We strive for perfection in everything we do.',
      icon: ShieldCheck,
    },
    {
      title: 'Integrity',
      description: 'We build trust through transparency and honesty.',
      icon: Shield,
    },
    {
      title: 'Collaboration',
      description: 'We work closely with our clients to achieve their goals.',
      icon: Users,
    },
  ];

  const leadership = [
    {
      name: 'John Smith',
      role: 'CEO & Co-Founder',
      description: 'Visionary leader with 20+ years of technology industry experience.',
      image: '/team/john-smith.jpg',
    },
    {
      name: 'Sarah Johnson',
      role: 'CTO',
      description: 'Technical genius specializing in cloud and AI solutions.',
      image: '/team/sarah-johnson.jpg',
    },
    {
      name: 'Michael Chen',
      role: 'COO',
      description: 'Operations expert focused on efficiency and scalability.',
      image: '/team/michael-chen.jpg',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Company | Napps - About Our Organization</title>
        <meta name="description" content="Learn about Napps, our history, values, and leadership team. We are dedicated to providing innovative technology solutions that drive business success." />
        <meta name="keywords" content="company, about us, history, values, leadership, team, technology solutions" />
        <meta property="og:title" content="Company | Napps" />
        <meta property="og:description" content="Learn about Napps, our history, values, and leadership team. We are dedicated to providing innovative technology solutions that drive business success." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Company | Napps" />
        <meta name="twitter:description" content="Learn about Napps, our history, values, and leadership team. We are dedicated to providing innovative technology solutions that drive business success." />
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
              <span>Our Company</span>
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
              About Napps
            </h1>
            
            <p className="text-lg text-olive-light mb-8 max-w-3xl mx-auto">
              We are a technology company dedicated to helping businesses succeed through innovative solutions and exceptional service.
            </p>
          </motion.div>

          <div className="mt-16">
            <h2 className="text-2xl font-bold text-white mb-4">Our Journey</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-dark-200 rounded-lg p-6"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-olive/10 mb-4">
                    <milestone.icon className="text-olive w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{milestone.year}</h3>
                  <h4 className="text-lg font-semibold text-olive mb-2">{milestone.title}</h4>
                  <p className="text-olive-light">{milestone.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-bold text-white mb-4">Our Values</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-dark-200 rounded-lg p-6"
                >
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-olive/10 mb-4">
                    <value.icon className="text-olive w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                  <p className="text-olive-light">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-bold text-white mb-4">Leadership Team</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {leadership.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-dark-200 rounded-lg p-6"
                >
                  <div className="relative w-full h-48 mb-4">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                  <h4 className="text-lg font-semibold text-olive mb-2">{member.role}</h4>
                  <p className="text-olive-light">{member.description}</p>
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
            <h2 className="text-3xl font-bold mb-4">Ready to Work Together?</h2>
            <p className="text-lg mb-6">Join us in creating innovative solutions that drive business success.</p>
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

export default Company;
