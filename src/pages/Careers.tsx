import { motion } from 'framer-motion';
import { Badge } from "@/components/ui/badge";
import { MousePointerClick, ArrowRight, Briefcase, Award, MessageSquare, Calendar, Clock, MapPin, TrendingUp, ShieldCheck, Code2, Target, Sparkles, MessageCircle, UserCheck, UserPlus, Users2, Lock, Search, AlertCircle, Phone, PhoneCall, Globe, Code, Rocket, Shield, Users, Layout, Settings, Zap, Database, BarChart2, Download, Upload, User, Globe2 } from "lucide-react";
import { Helmet } from 'react-helmet-async';

const Careers = () => {
  const positions = [
    {
      title: 'Senior Software Engineer',
      location: 'Remote',
      type: 'Full-time',
      experience: '5+ years',
      icon: Code2,
      description: 'Lead the development of complex web applications using modern technologies.',
      requirements: [
        { text: '5+ years of professional software development experience', icon: Clock },
        { text: 'Expertise in React/TypeScript', icon: Code },
        { text: 'Strong problem-solving skills', icon: Target },
        { text: 'Experience with cloud services', icon: Globe },
        { text: 'Excellent communication skills', icon: MessageSquare },
      ],
    },
    {
      title: 'Mobile App Developer',
      location: 'Remote',
      type: 'Full-time',
      experience: '3+ years',
      icon: Phone,
      description: 'Develop innovative mobile applications for iOS and Android platforms.',
      requirements: [
        { text: '3+ years of mobile app development experience', icon: Clock },
        { text: 'Proficiency in Swift/Kotlin', icon: Code },
        { text: 'Experience with native UI components', icon: Layout },
        { text: 'Performance optimization', icon: Rocket },
        { text: 'App Store optimization', icon: ShieldCheck },
      ],
    },
    {
      title: 'Cloud Solutions Architect',
      location: 'Remote',
      type: 'Full-time',
      experience: '5+ years',
      icon: Globe,
      description: 'Design and implement scalable cloud solutions for enterprise clients.',
      requirements: [
        { text: '5+ years of cloud architecture experience', icon: Clock },
        { text: 'Expertise in AWS/Azure', icon: Globe },
        { text: 'Infrastructure design', icon: Layout },
        { text: 'Cost optimization', icon: BarChart2 },
        { text: 'Security best practices', icon: Shield },
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>Careers | Napps - Join Our Team</title>
        <meta name="description" content="Join our team of talented developers and architects. We're hiring for Senior Software Engineer, Mobile App Developer, and Cloud Solutions Architect positions." />
        <meta name="keywords" content="careers, job openings, software engineer, mobile developer, cloud architect, remote jobs" />
        <meta property="og:title" content="Careers | Napps" />
        <meta property="og:description" content="Join our team of talented developers and architects. We're hiring for Senior Software Engineer, Mobile App Developer, and Cloud Solutions Architect positions." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Careers | Napps" />
        <meta name="twitter:description" content="Join our team of talented developers and architects. We're hiring for Senior Software Engineer, Mobile App Developer, and Cloud Solutions Architect positions." />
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
              <span>Careers</span>
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
              Join Our Team
            </h1>
            
            <p className="text-lg text-olive-light mb-8 max-w-3xl mx-auto">
              We're looking for talented individuals to join our growing team. Explore our current openings and find your perfect fit.
            </p>
          </motion.div>

          <div className="mt-16">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 gap-8"
            >
              {positions.map((position, index) => (
                <motion.div
                  key={position.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-dark-200 rounded-lg border border-olive/10 hover:border-olive/30 transition-all overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex items-center justify-center w-16 h-16 rounded-full bg-olive/10 mb-4">
                      <position.icon className="text-olive w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{position.title}</h3>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="outline" className="bg-dark-200/50 text-olive-light hover:bg-olive/10 transition-colors">
                        <MapPin className="w-4 h-4" />
                        {position.location}
                      </Badge>
                      <Badge variant="outline" className="bg-dark-200/50 text-olive-light hover:bg-olive/10 transition-colors">
                        <Clock className="w-4 h-4" />
                        {position.type}
                      </Badge>
                      <Badge variant="outline" className="bg-dark-200/50 text-olive-light hover:bg-olive/10 transition-colors">
                        <UserCheck className="w-4 h-4" />
                        {position.experience}
                      </Badge>
                    </div>
                    <p className="text-olive-light mb-6">{position.description}</p>
                    
                    <div className="flex flex-col gap-4">
                      {position.requirements.map((requirement, reqIndex) => (
                        <div key={requirement.text} className="flex items-center gap-2">
                          <requirement.icon className="w-4 h-4 text-olive" />
                          <span className="text-olive-light">{requirement.text}</span>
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
            <h2 className="text-3xl font-bold mb-4">Ready to Apply?</h2>
            <p className="text-lg mb-6">Send us your resume and let's discuss how you can contribute to our team.</p>
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-3 border border-white text-base font-medium rounded-md text-white bg-olive-light hover:bg-olive-dark transition-colors"
            >
              Apply Now
              <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Careers;
