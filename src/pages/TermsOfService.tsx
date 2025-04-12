import { motion } from 'framer-motion';
import { Badge } from "@/components/ui/badge";
import { MousePointerClick, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Helmet } from 'react-helmet-async';

const TermsOfService = () => {
  const sections = [
    {
      title: 'Introduction',
      content: `
      These Terms of Service govern your use of our website and services. By accessing or using our services, you agree to be bound by these terms.
      `
    },
    {
      title: 'Acceptance of Terms',
      content: `
      By accessing or using our services, you agree to be bound by these terms. If you do not agree to these terms, you may not use our services.
      `
    },
    {
      title: 'Changes to Terms',
      content: `
      We reserve the right to modify these terms at any time. Your continued use of the services after any changes constitutes your acceptance of the new terms.
      `
    },
    {
      title: 'Intellectual Property',
      content: `
      All content on our website is protected by intellectual property laws. You may not use our content without our prior written permission.
      `
    },
    {
      title: 'User Conduct',
      content: `
      You agree to use our services only for lawful purposes and in accordance with these terms. You may not use our services to harm or interfere with our services or other users.
      `
    },
    {
      title: 'Disclaimer of Warranties',
      content: `
      Our services are provided "as is" without warranty of any kind. We do not guarantee that our services will be uninterrupted or error-free.
      `
    },
    {
      title: 'Limitation of Liability',
      content: `
      We shall not be liable for any indirect, incidental, special, or consequential damages arising out of or in connection with the use of our services.
      `
    },
    {
      title: 'Termination',
      content: `
      We reserve the right to terminate or suspend your access to our services at any time without notice if you violate these terms.
      `
    },
    {
      title: 'Governing Law',
      content: `
      These terms shall be governed by and construed in accordance with the laws of the jurisdiction in which we are located.
      `
    },
    {
      title: 'Entire Agreement',
      content: `
      These terms constitute the entire agreement between you and us regarding the use of our services and supersede all prior agreements and understandings.
      `
    }
  ];

  return (
    <>
      <Helmet>
        <title>Terms of Service | Napps - Legal Agreements</title>
        <meta name="description" content="Read our Terms of Service to understand the legal agreements and conditions for using our web development and digital solutions services." />
        <meta name="keywords" content="terms of service, legal agreements, web development terms, digital solutions terms, service agreement" />
        <meta property="og:title" content="Terms of Service | Napps" />
        <meta property="og:description" content="Read our Terms of Service to understand the legal agreements and conditions for using our web development and digital solutions services." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Terms of Service | Napps" />
        <meta name="twitter:description" content="Read our Terms of Service to understand the legal agreements and conditions for using our web development and digital solutions services." />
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
              <span>Legal</span>
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
              Terms of Service
            </h1>
            
            <p className="text-lg text-olive-light mb-8 max-w-3xl mx-auto">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </motion.div>

          <div className="mt-16">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              {sections.map((section, index) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-dark-200 p-6 rounded-lg border border-olive/10 hover:border-olive/30 transition-all"
                >
                  <h2 className="text-xl font-bold text-white mb-4">{section.title}</h2>
                  <p className="text-olive-light whitespace-pre-wrap">{section.content}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-16 bg-olive rounded-lg p-8 text-center"
            >
              <h2 className="text-3xl font-bold mb-4 text-dark">Questions About These Terms?</h2>
              <p className="text-lg mb-6 text-dark">Contact our legal team for clarification.</p>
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

export default TermsOfService;
