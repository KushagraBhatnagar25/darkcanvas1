import { motion } from 'framer-motion';

const Resources = () => {
  const categories = [
    {
      title: 'Technical Guides',
      items: [
        {
          title: 'Getting Started with React',
          description: 'A comprehensive guide to building React applications.',
          link: '/guides/react-basics',
        },
        {
          title: 'Node.js Best Practices',
          description: 'Learn essential Node.js development practices.',
          link: '/guides/node-best-practices',
        },
        {
          title: 'Cloud Architecture Patterns',
          description: 'Design patterns for scalable cloud applications.',
          link: '/guides/cloud-architecture',
        },
      ],
    },
    {
      title: 'Case Studies',
      items: [
        {
          title: 'E-commerce Platform Migration',
          description: 'How we helped a major retailer migrate to the cloud.',
          link: '/case-studies/ecommerce',
        },
        {
          title: 'AI-Powered Analytics',
          description: 'Implementing machine learning for business insights.',
          link: '/case-studies/ai-analytics',
        },
        {
          title: 'Mobile App Development',
          description: 'Building a cross-platform mobile application.',
          link: '/case-studies/mobile-app',
        },
      ],
    },
    {
      title: 'Whitepapers',
      items: [
        {
          title: 'The Future of Cloud Computing',
          description: 'Trends and predictions for cloud technology.',
          link: '/whitepapers/cloud-future',
        },
        {
          title: 'AI in Business',
          description: 'How artificial intelligence is transforming industries.',
          link: '/whitepapers/ai-business',
        },
        {
          title: 'DevOps Best Practices',
          description: 'Optimizing development and deployment processes.',
          link: '/whitepapers/devops',
        },
      ],
    },
    {
      title: 'Blog Posts',
      items: [
        {
          title: 'Modern Web Development Trends',
          description: 'The latest trends in web development.',
          link: '/blog/web-trends',
        },
        {
          title: 'AI Ethics and Responsibility',
          description: 'Important considerations for AI implementation.',
          link: '/blog/ai-ethics',
        },
        {
          title: 'Cloud Security Best Practices',
          description: 'Securing your cloud infrastructure.',
          link: '/blog/cloud-security',
        },
      ],
    },
  ];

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
            Resources
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
            Access our library of technical guides, case studies, and industry insights.
          </p>
        </motion.div>

        <div className="mt-16">
          {categories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.2 }}
              className="mb-12"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{category.title}</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {category.items.map((item, itemIndex) => (
                  <div
                    key={item.title}
                    className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
                  >
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{item.description}</p>
                    <a
                      href={item.link}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-indigo-600 bg-white hover:bg-indigo-50"
                    >
                      Read More
                    </a>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-16 bg-indigo-600 rounded-lg p-8 text-center text-white"
        >
          <h2 className="text-3xl font-bold mb-4">Need Custom Resources?</h2>
          <p className="text-lg mb-6">Let's create tailored resources for your specific needs.</p>
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-indigo-50"
          >
            Get in Touch
          </a>
        </motion.div>

        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Subscribe to Our Newsletter</h2>
          <div className="max-w-md mx-auto">
            <form className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email address
                </label>
                <div className="mt-1">
                  <input
                    type="email"
                    id="email"
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;
