import { motion } from 'framer-motion';
import { Badge } from "@/components/ui/badge";
import { 
  MousePointerClick, 
  ArrowRight, 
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
  Globe, 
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
  Globe2, 
  HelpCircle, 
  CreditCard, 
  BookOpen 
} from "lucide-react";
import { Helmet } from 'react-helmet-async';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      category: 'General',
      questions: [
        {
          question: 'What services do you offer?',
          answer: 'We provide a wide range of technology services including web development, mobile app development, cloud solutions, AI integration, and more. Contact us for a complete list of services.',
          icon: Briefcase,
        },
        {
          question: 'How do I get started with a project?',
          answer: 'Simply contact us through our website or email. We\'ll schedule a consultation to discuss your needs and provide a detailed proposal.',
          icon: MessageSquare,
        },
        {
          question: 'What is your development process?',
          answer: 'We follow an agile development methodology that includes planning, design, development, testing, and deployment phases. Regular updates are provided throughout the process.',
          icon: Target,
        },
      ],
    },
    {
      category: 'Pricing',
      questions: [
        {
          question: 'How do you price your services?',
          answer: 'Our pricing is based on project scope, complexity, and duration. We provide detailed quotes after understanding your requirements.',
          icon: BarChart2,
        },
        {
          question: 'Do you offer maintenance packages?',
          answer: 'Yes, we offer various maintenance packages for ongoing support, updates, and bug fixes. Contact us for more details.',
          icon: ShieldCheck,
        },
        {
          question: 'What payment methods do you accept?',
          answer: 'We accept major credit cards, bank transfers, and other payment methods. Payment terms are discussed during project planning.',
          icon: CreditCard,
        },
      ],
    },
    {
      category: 'Technology',
      questions: [
        {
          question: 'What technologies do you use?',
          answer: 'We work with modern technologies including React, Node.js, Python, AWS, and more. Our technology stack is tailored to your project needs.',
          icon: Code,
        },
        {
          question: 'Do you provide custom solutions?',
          answer: 'Yes, we specialize in custom solutions that address your unique business challenges. No off-the-shelf solutions here.',
          icon: Target,
        },
        {
          question: 'How do you ensure security?',
          answer: 'We implement industry-standard security measures including encryption, secure coding practices, and regular security audits.',
          icon: Shield,
        },
      ],
    },
    {
      category: 'Support',
      questions: [
        {
          question: 'What support do you offer?',
          answer: 'We provide 24/7 support for our clients. Our support team is available through email, phone, and chat.',
          icon: Phone,
        },
        {
          question: 'How long is the response time?',
          answer: 'We aim to respond to all inquiries within 24 hours. For urgent issues, we provide faster response times.',
          icon: Clock,
        },
        {
          question: 'Do you offer training?',
          answer: 'Yes, we offer comprehensive training for your team to ensure they can effectively use and maintain the solutions we provide.',
          icon: BookOpen,
        },
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>FAQ | Napps - Frequently Asked Questions</title>
        <meta name="description" content="Find answers to common questions about our services, pricing, technology, and support. Get the information you need to make informed decisions." />
        <meta name="keywords" content="faq, frequently asked questions, services, pricing, technology, support, development" />
        <meta property="og:title" content="FAQ | Napps" />
        <meta property="og:description" content="Find answers to common questions about our services, pricing, technology, and support. Get the information you need to make informed decisions." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="FAQ | Napps" />
        <meta name="twitter:description" content="Find answers to common questions about our services, pricing, technology, and support. Get the information you need to make informed decisions." />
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
              <span>FAQ</span>
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
              Frequently Asked Questions
            </h1>
            
            <p className="text-lg text-olive-light mb-8 max-w-3xl mx-auto">
              Find answers to common questions about our services, pricing, and support.
            </p>
          </motion.div>

          <div className="mt-16">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((category, categoryIndex) => (
                <AccordionItem value={category.category} key={category.category}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                  >
                    <div className="p-6 bg-dark-200 rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold text-white">{category.category}</h3>
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-olive/10">
                          <HelpCircle className="text-olive w-5 h-5" />
                        </div>
                      </div>

                      <AccordionTrigger className="text-olive-light hover:text-white">
                        View Questions
                      </AccordionTrigger>
                      
                      <AccordionContent className="text-olive-light">
                        <div className="space-y-6">
                          {category.questions.map((question, questionIndex) => (
                            <div key={question.question} className="border-t border-olive/10 pt-4">
                              <div className="flex items-center gap-2 mb-2">
                                {question.icon && <question.icon className="w-4 h-4 text-olive" />}
                                <h4 className="text-lg font-semibold">{question.question}</h4>
                              </div>
                              <p>{question.answer}</p>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </div>
                  </motion.div>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-16 bg-olive rounded-lg p-8 text-center text-white"
          >
            <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
            <p className="text-lg mb-6">Our team is here to help with any questions you might have.</p>
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-3 border border-white text-base font-medium rounded-md text-white bg-olive-light hover:bg-olive-dark transition-colors"
            >
              Contact Us
              <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default FAQ;
