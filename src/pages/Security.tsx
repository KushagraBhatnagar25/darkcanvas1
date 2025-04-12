import { motion } from 'framer-motion';

const Security = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
            Security
          </h1>
        </motion.div>

        <div className="mt-12">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Data Protection</h2>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>End-to-end encryption for sensitive data</li>
                  <li>Regular security audits and penetration testing</li>
                  <li>Compliance with industry standards (GDPR, CCPA)</li>
                  <li>Secure data storage and backup procedures</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Infrastructure Security</h2>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Firewall protection and intrusion detection</li>
                  <li>Regular security updates and patches</li>
                  <li>DDoS protection and mitigation</li>
                  <li>Multi-factor authentication for access control</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Application Security</h2>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Code security reviews and vulnerability scanning</li>
                  <li>Secure authentication and authorization</li>
                  <li>Input validation and sanitization</li>
                  <li>Regular security training for development team</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Incident Response</h2>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>24/7 security monitoring and alerting</li>
                  <li>Incident response plan and procedures</li>
                  <li>Regular security drills and simulations</li>
                  <li>Transparent communication during security incidents</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Reporting Security Issues</h2>
                <p className="text-gray-600">
                  If you discover any security vulnerabilities or have security concerns, please report them to our security team at:
                </p>
                <p className="mt-2 text-gray-600">
                  Email: security@aonlaonline.com
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Security Updates</h2>
                <p className="text-gray-600">
                  We regularly update our security measures to protect against emerging threats. Our security team works continuously to improve our security posture.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Security;
