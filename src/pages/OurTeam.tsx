import { motion } from 'framer-motion';
import { Badge } from "@/components/ui/badge";
import { MousePointerClick, ArrowRight, Users, Code, Layout, Shield, Rocket, Phone, Linkedin, Mail, PhoneCall, Globe, Briefcase, Award, MessageSquare, Calendar, Clock, MapPin, TrendingUp, ShieldCheck, Code2, Target, Sparkles, MessageCircle, UserCheck, UserPlus, Users2, Lock, Search, AlertCircle } from "lucide-react";
import { Helmet } from 'react-helmet-async';
import '../assets/css/placeholder-pattern.css';

const OurTeam = () => {
  const teamMembers = [
    {
      name: 'Naaz Khan',
      role: 'Founder & CEO',
      image: '/team/naaz-khan.jpg',
      description: 'Experienced technology leader with over 10 years in the industry. Specializes in web development, digital solutions, and business strategy.',
      linkedin: 'https://linkedin.com/in/naazkhan',
      expertise: [
        { text: 'Web Development', icon: Code2 },
        { text: 'Digital Strategy', icon: Target },
        { text: 'Business Leadership', icon: Briefcase },
        { text: 'Innovation', icon: Sparkles }
      ],
      contact: [
        { type: 'Email', value: 'hello@napps.in', icon: Mail },
        { type: 'Phone', value: '+91 9457425914', icon: PhoneCall },
        { type: 'Location', value: 'India', icon: MapPin }
      ]
    },
    {
      name: 'Amit Kumar',
      role: 'Chief Technical Officer',
      image: '/team/amit-kumar.jpg',
      description: 'Technical visionary and software architect with expertise in modern web technologies and system design.',
      linkedin: 'https://linkedin.com/in/amitkumar',
      expertise: [
        { text: 'System Architecture', icon: ShieldCheck },
        { text: 'Web Technologies', icon: Code },
        { text: 'Technical Leadership', icon: UserCheck },
        { text: 'Scalability', icon: TrendingUp }
      ],
      contact: [
        { type: 'Email', value: 'amit@napps.in', icon: Mail },
        { type: 'Phone', value: '+91 9876543210', icon: PhoneCall },
        { type: 'Location', value: 'India', icon: MapPin }
      ]
    },
    {
      name: 'Priya Sharma',
      role: 'Head of Development',
      image: '/team/priya-sharma.jpg',
      description: 'Expert in modern web technologies and team management. Leads our development team to deliver high-quality solutions.',
      linkedin: 'https://linkedin.com/in/priyasharma',
      expertise: [
        { text: 'Web Development', icon: Code2 },
        { text: 'Team Management', icon: Users2 },
        { text: 'Project Leadership', icon: Target },
        { text: 'Quality Assurance', icon: Shield }
      ],
      contact: [
        { type: 'Email', value: 'priya@napps.in', icon: Mail },
        { type: 'Phone', value: '+91 9123456789', icon: PhoneCall },
        { type: 'Location', value: 'India', icon: MapPin }
      ]
    },
    {
      name: 'Rahul Singh',
      role: 'Product Manager',
      image: '/team/rahul-singh.jpg',
      description: 'Experienced product manager focused on delivering exceptional user experiences and innovative solutions.',
      linkedin: 'https://linkedin.com/in/rahulsingh',
      expertise: [
        { text: 'Product Strategy', icon: Target },
        { text: 'UX Design', icon: Layout },
        { text: 'Project Management', icon: Briefcase },
        { text: 'User Research', icon: UserPlus }
      ],
      contact: [
        { type: 'Email', value: 'rahul@napps.in', icon: Mail },
        { type: 'Phone', value: '+91 9988776655', icon: PhoneCall },
        { type: 'Location', value: 'India', icon: MapPin }
      ]
    },
    {
      name: 'Sneha Patel',
      role: 'Digital Marketing Lead',
      image: '/team/sneha-patel.jpg',
      description: 'Digital marketing expert with a focus on growth strategies and brand building.',
      linkedin: 'https://linkedin.com/in/snehapatel',
      expertise: [
        { text: 'Digital Marketing', icon: Globe },
        { text: 'SEO', icon: Search },
        { text: 'Brand Strategy', icon: Award },
        { text: 'Content Creation', icon: MessageSquare }
      ],
      contact: [
        { type: 'Email', value: 'sneha@napps.in', icon: Mail },
        { type: 'Phone', value: '+91 9876543210', icon: PhoneCall },
        { type: 'Location', value: 'India', icon: MapPin }
      ]
    },
    {
      name: 'Vikas Gupta',
      role: 'Security Lead',
      image: '/team/vikas-gupta.jpg',
      description: 'Cybersecurity expert ensuring the security and integrity of our systems and client data.',
      linkedin: 'https://linkedin.com/in/vikasgupta',
      expertise: [
        { text: 'Cybersecurity', icon: Shield },
        { text: 'System Security', icon: ShieldCheck },
        { text: 'Data Protection', icon: Lock },
        { text: 'Risk Management', icon: AlertCircle }
      ],
      contact: [
        { type: 'Email', value: 'vikas@napps.in', icon: Mail },
        { type: 'Phone', value: '+91 9123456789', icon: PhoneCall },
        { type: 'Location', value: 'India', icon: MapPin }
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Our Team | Napps - Meet Our Experts</title>
        <meta name="description" content="Meet the talented team behind Napps. Our experts specialize in web development, digital solutions, and business growth." />
        <meta name="keywords" content="our team, web development team, digital solutions team, technology experts, business leaders" />
        <meta property="og:title" content="Our Team | Napps" />
        <meta property="og:description" content="Meet the talented team behind Napps. Our experts specialize in web development, digital solutions, and business growth." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Our Team | Napps" />
        <meta name="twitter:description" content="Meet the talented team behind Napps. Our experts specialize in web development, digital solutions, and business growth." />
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
              <span>Our Team</span>
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
              Meet Our Team
            </h1>
            
            <p className="text-lg text-olive-light mb-8 max-w-3xl mx-auto">
              Our team of experts brings together years of experience in web development, digital solutions, and business growth. Meet the talented individuals who make Napps exceptional.
            </p>
          </motion.div>

          <div className="mt-16">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
            >
              {teamMembers.map((member, index) => {
                return (
                  <motion.div
                    key={member.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-dark-200 rounded-lg border border-olive/10 hover:border-olive/30 transition-all overflow-hidden"
                  >
                    <div className="relative aspect-square">
                      <div className="w-full h-full bg-dark-200/50 border border-olive/10 flex items-center justify-center placeholder-pattern">
                        <div className="w-24 h-24 rounded-full bg-olive/10 flex items-center justify-center">
                          <Users2 className="text-olive w-20 h-20" />
                        </div>
                      </div>
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover absolute inset-0"
                        onError={(e) => {
                          const img = e.target as HTMLImageElement;
                          img.style.display = 'none';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end p-4">
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-4 py-2 bg-white text-dark rounded-full hover:bg-olive-light transition-colors"
                        >
                          <Linkedin className="mr-2 h-4 w-4" />
                          Connect on LinkedIn
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </a>
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-olive-light mb-4">{member.description}</p>
                      
                      <div className="mb-6">
                        <h3 className="text-sm font-semibold text-olive mb-2">Expertise</h3>
                        <div className="flex flex-wrap gap-2">
                          {member.expertise.map((skill, skillIndex) => (
                            <span
                              key={skillIndex}
                              className="px-3 py-1 text-sm text-olive bg-dark-200 rounded-full flex items-center gap-1"
                            >
                              <skill.icon className="h-4 w-4" />
                              {skill.text}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold text-olive mb-2">Contact</h3>
                        <div className="flex flex-wrap gap-2">
                          {member.contact.map((contact, contactIndex) => (
                            <span
                              key={contactIndex}
                              className="px-3 py-1 text-sm text-olive bg-dark-200 rounded-full flex items-center gap-1"
                            >
                              <contact.icon className="h-4 w-4" />
                              <span className="font-medium">{contact.type}</span>
                              <span className="text-olive-light">: {contact.value}</span>
                            </span>
                          ))}
                        </div>
                      </div>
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
              <h2 className="text-3xl font-bold mb-4 text-dark">Join Our Team</h2>
              <p className="text-lg mb-6 text-dark">We're always looking for talented individuals to join our growing team.</p>
              <a
                href="/careers"
                className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-dark bg-white hover:bg-olive-light transition-colors"
              >
                View Open Positions
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default OurTeam;
