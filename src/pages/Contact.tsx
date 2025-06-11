import { motion } from 'framer-motion';
import { Badge } from "@/components/ui/badge";
import { MousePointerClick, ArrowRight, Briefcase, Award, MessageSquare, Calendar, Clock, MapPin, TrendingUp, ShieldCheck, Code2, Target, Sparkles, MessageCircle, UserCheck, UserPlus, Users2, Lock, Search, AlertCircle, Phone, PhoneCall, Globe, Code, Rocket, Shield, Users, Layout, Settings, Zap, Database, BarChart2, Download, Upload, User, Globe2 } from "lucide-react";
import { Helmet } from 'react-helmet-async';
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Basic validation
      if (!formData.name || !formData.email || !formData.message) {
        throw new Error("Please fill in all required fields");
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        throw new Error("Please enter a valid email address");
      }

      const { error } = await supabase
        .from("contact_submissions")
        .insert([
          {
            name: formData.name,
            email: formData.email,
            subject: formData.subject || "Contact Form Submission",
            message: formData.message,
            is_read: false,
          },
        ]);

      if (error) throw error;

      toast.success("Message sent successfully!");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error(error instanceof Error ? error.message : "Failed to send message");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      title: 'Email Us',
      description: 'Get in touch with our team anytime',
      icon: MessageSquare,
      value: 'hello@napps.in',
    },
    {
      title: 'Call Us',
      description: 'Speak with our experts directly',
      icon: Phone,
      value: '+91 9457425914',
    },
    {
      title: 'Visit Us',
      description: 'Our office location',
      icon: MapPin,
      value: 'Kila Market Road, Aonla, Bareilly',
    },
    {
      title: 'Business Hours',
      description: 'When we are available',
      icon: Clock,
      value: 'Mon - Fri: 9:00 AM - 6:00 PM',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Contact Us | Napps - Get in Touch</title>
        <meta name="description" content="Contact Napps for innovative technology solutions. Reach us by email, phone, or visit our office. We're here to help with all your technology needs." />
        <meta name="keywords" content="contact, get in touch, support, customer service, technology solutions, business hours" />
        <meta property="og:title" content="Contact Us | Napps" />
        <meta property="og:description" content="Contact Napps for innovative technology solutions. Reach us by email, phone, or visit our office. We're here to help with all your technology needs." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Contact Us | Napps" />
        <meta name="twitter:description" content="Contact Napps for innovative technology solutions. Reach us by email, phone, or visit our office. We're here to help with all your technology needs." />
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
              <span>Contact Us</span>
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
              Get in Touch
            </h1>
            
            <p className="text-lg text-olive-light mb-8 max-w-3xl mx-auto">
              We're here to help! Whether you have a question, need support, or want to discuss a project, our team is ready to assist you.
            </p>
          </motion.div>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="glass-card rounded-lg p-8 ">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-semibold mb-4 text-white">
                      Send us a <span className="text-olive">message</span>
                    </h3>
                    <p className="text-olive-light mb-6">
                      Fill out the form and our team will get back to you within 24 hours.
                    </p>
                  </div>
                  <div>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <Input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="Your Name"
                            required
                            className="w-full bg-dark-300 border border-olive/20 rounded-md px-4 py-2 text-olive-light focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
                          />
                        </div>
                        <div>
                          <Input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="Email Address"
                            required
                            className="w-full bg-dark-300 border border-olive/20 rounded-md px-4 py-2 text-olive-light focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
                          />
                        </div>
                      </div>
                      <div>
                        <Input
                          type="text"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          placeholder="Subject"
                          className="w-full bg-dark-300 border border-olive/20 rounded-md px-4 py-2 text-olive-light focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
                        />
                      </div>
                      <div>
                        <Textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="Your Message"
                          rows={4}
                          required
                          className="w-full bg-dark-300 border border-olive/20 rounded-md px-4 py-2 text-olive-light focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
                        />
                      </div>
                      <Button 
                        type="submit" 
                        className="w-full bg-olive hover:bg-olive-dark text-dark"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Sending..." : "Send Message"}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </form>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {contactInfo.map((item, index) => (
                  <div key={index} className="glass-card rounded-lg p-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-olive/20 p-3 rounded-full">
                        <item.icon className="text-olive h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                        <p className="text-olive-light mb-2">{item.description}</p>
                        <p className="text-olive-light">{item.value}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
