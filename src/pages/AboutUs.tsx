import { motion } from 'framer-motion';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MousePointerClick, ArrowRight, ChevronRight, Lightbulb, Star, Users, CheckCircle } from "lucide-react";

const AboutUs = () => {
  const values = [
    {
      title: 'Innovation',
      description: 'We constantly push boundaries to create groundbreaking solutions.',
      icon: Lightbulb,
    },
    {
      title: 'Excellence',
      description: 'We strive for the highest standards in everything we do.',
      icon: Star,
    },
    {
      title: 'Client Focus',
      description: 'Our success is measured by our clients\' success.',
      icon: Users,
    },
    {
      title: 'Reliability',
      description: 'We deliver on our promises, every time.',
      icon: CheckCircle,
    },
  ];

  return (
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
            <span>Our Story</span>
          </Badge>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
            About Napps.in
          </h1>
          
          <p className="text-lg text-olive-light mb-8 max-w-3xl mx-auto">
            Discover our journey, mission, and commitment to excellence in technology solutions.
          </p>
        </motion.div>

        <div className="mt-16">
          {/* Our Story and Mission Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Our Story */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-dark-200 p-6 rounded-lg border border-olive/10 hover:border-olive/30 transition-all"
            >
              <h2 className="text-2xl font-bold text-white mb-4">Our Story</h2>
              <p className="text-olive-light">
                Founded with a vision to transform businesses through cutting-edge technology, napps.in has been at the forefront of digital innovation since our inception.
              </p>
              <p className="mt-4 text-olive-light">
                Our team of experienced professionals brings together expertise in web development, mobile applications, cloud services, and artificial intelligence to create solutions that drive growth and efficiency.
              </p>
            </motion.div>

            {/* Our Mission */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-dark-200 p-6 rounded-lg border border-olive/10 hover:border-olive/30 transition-all"
            >
              <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
              <p className="text-olive-light">
                We are dedicated to delivering exceptional technology solutions that empower businesses to thrive in the digital age.
              </p>
              <ul className="mt-4 list-disc list-inside text-olive-light space-y-2">
                <li>Client-focused approach</li>
                <li>Innovation-driven solutions</li>
                <li>Technical excellence</li>
                <li>Reliability and trust</li>
              </ul>
            </motion.div>
          </div>

          {/* Values Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-dark-200 p-6 rounded-lg border border-olive/10 hover:border-olive/30 transition-all"
                >
                  <div className="flex flex-col items-center gap-4">
                    <div className="p-3 rounded-full bg-olive/10 group-hover:bg-olive/20 transition-colors">
                      <Icon className="h-6 w-6 text-olive" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">{value.title}</h3>
                    <p className="text-center text-olive-light">{value.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-16 bg-olive rounded-lg p-8 text-center"
          >
            <h2 className="text-3xl font-bold mb-4 text-dark">Ready to Transform Your Business?</h2>
            <p className="text-lg mb-6 text-dark">Let's discuss how napps.in can help you achieve your goals.</p>
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-dark bg-white hover:bg-olive-light transition-colors"
            >
              Get in Touch
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
