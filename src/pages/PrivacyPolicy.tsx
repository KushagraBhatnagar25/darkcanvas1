import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Lock, User, Mail, Globe, BookOpen, Phone, Database, Clock, UserCheck, Trash2, EyeOff, Book, ShieldCheck, Globe2, BookOpenCheck } from 'lucide-react';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-dark">
      <Helmet>
        <title>Privacy Policy | Aonla Online</title>
        <meta name="description" content="Learn about our privacy practices and how we protect your personal information at Aonla Online." />
        <meta name="keywords" content="privacy policy, personal information, data protection, user rights" />
        <meta property="og:title" content="Privacy Policy | Aonla Online" />
        <meta property="og:description" content="Learn about our privacy practices and how we protect your personal information at Aonla Online." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Privacy Policy | Aonla Online" />
        <meta name="twitter:description" content="Learn about our privacy practices and how we protect your personal information at Aonla Online." />
      </Helmet>

      <main className="container mx-auto px-4 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="flex items-center justify-center mb-12">
            <ShieldCheck className="w-12 h-12 text-olive" />
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
            Privacy Policy
          </h1>
          
          <p className="text-xl text-olive-light mb-16 max-w-3xl mx-auto">
            Learn about our commitment to protecting your personal information and privacy.
          </p>
        </motion.div>

        <div className="mt-24">
          <Card className="bg-dark-200">
            <CardContent>
              <div className="space-y-12">
                <section>
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-4">
                      <BookOpenCheck className="w-6 h-6 text-olive" />
                      <CardTitle>1. Introduction</CardTitle>
                    </div>
                  </CardHeader>
                  <p className="text-olive-light mb-6">
                    This Privacy Policy describes how we collect, use, and protect your personal information when you use our website and services.
                  </p>
                </section>

                <section>
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-4">
                      <User className="w-6 h-6 text-olive" />
                      <CardTitle>2. Information We Collect</CardTitle>
                    </div>
                  </CardHeader>
                  <ul className="list-disc list-inside text-olive-light space-y-2 pl-6 mb-6">
                    <li className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-olive" />
                      Personal information (name, email, phone number)
                    </li>
                    <li className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-olive" />
                      Contact preferences
                    </li>
                    <li className="flex items-center gap-2">
                      <Database className="w-4 h-4 text-olive" />
                      Usage data
                    </li>
                    <li className="flex items-center gap-2">
                      <Globe2 className="w-4 h-4 text-olive" />
                      Technical information (IP address, browser type)
                    </li>
                  </ul>
                </section>

                <section>
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-4">
                      <Shield className="w-6 h-6 text-olive" />
                      <CardTitle>3. How We Use Your Information</CardTitle>
                    </div>
                  </CardHeader>
                  <ul className="list-disc list-inside text-olive-light space-y-2 pl-6 mb-6">
                    <li className="flex items-center gap-2">
                      <Book className="w-4 h-4 text-olive" />
                      To provide and improve our services
                    </li>
                    <li className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-olive" />
                      To communicate with you
                    </li>
                    <li className="flex items-center gap-2">
                      <UserCheck className="w-4 h-4 text-olive" />
                      To personalize your experience
                    </li>
                    <li className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-olive" />
                      To comply with legal obligations
                    </li>
                  </ul>
                </section>

                <section>
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-4">
                      <Lock className="w-6 h-6 text-olive" />
                      <CardTitle>4. Data Security</CardTitle>
                    </div>
                  </CardHeader>
                  <p className="text-olive-light mb-6">
                    We implement appropriate security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction.
                  </p>
                </section>

                <section>
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-4">
                      <UserCheck className="w-6 h-6 text-olive" />
                      <CardTitle>5. Your Rights</CardTitle>
                    </div>
                  </CardHeader>
                  <ul className="list-disc list-inside text-olive-light space-y-2 pl-6 mb-6">
                    <li className="flex items-center gap-2">
                      <EyeOff className="w-4 h-4 text-olive" />
                      Access to your personal information
                    </li>
                    <li className="flex items-center gap-2">
                      <Trash2 className="w-4 h-4 text-olive" />
                      Correction of inaccurate information
                    </li>
                    <li className="flex items-center gap-2">
                      <Trash2 className="w-4 h-4 text-olive" />
                      Deletion of your information
                    </li>
                    <li className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-olive" />
                      Restriction of processing
                    </li>
                  </ul>
                </section>

                <section>
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-4">
                      <Mail className="w-6 h-6 text-olive" />
                      <CardTitle>6. Contact Us</CardTitle>
                    </div>
                  </CardHeader>
                  <p className="text-olive-light mb-2">
                    If you have any questions about this Privacy Policy, please contact us at:
                  </p>
                  <p className="text-olive-light">
                    Email: privacy@aonlaonline.com
                  </p>
                </section>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default PrivacyPolicy;
