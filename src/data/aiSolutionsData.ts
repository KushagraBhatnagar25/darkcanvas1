import { MessageCircle, Briefcase, ShieldCheck, MessageSquare, Brain, Bot, Code, Database, Shield, Zap } from 'lucide-react';

export const industries = [
  {
    name: 'Healthcare',
    icon: MessageCircle,
    solutions: [
      {
        title: 'Diagnostic AI',
        description: 'Advanced AI systems for medical diagnosis and treatment recommendations.',
        impact: '30% faster diagnosis',
        features: [
          'Medical image analysis',
          'Patient data processing',
          'Treatment recommendations',
          'Risk assessment',
          'Clinical decision support'
        ],
        stats: {
          accuracy: 95,
          efficiency: 85,
          costReduction: 40
        }
      },
      {
        title: 'Patient Monitoring',
        description: 'Real-time monitoring systems for patient health and vital signs.',
        impact: '50% reduction in hospital readmissions',
        features: [
          'Vital sign tracking',
          'Alert systems',
          'Remote monitoring',
          'Data analytics',
          'Integration with EHR'
        ],
        stats: {
          accuracy: 98,
          efficiency: 90,
          costReduction: 35
        }
      }
    ]
  },
  {
    name: 'Finance',
    icon: Briefcase,
    solutions: [
      {
        title: 'Fraud Detection',
        description: 'AI-powered systems for real-time fraud detection and prevention.',
        impact: '99% fraud detection rate',
        features: [
          'Real-time monitoring',
          'Pattern recognition',
          'Risk scoring',
          'Transaction analysis',
          'Alert system'
        ],
        stats: {
          accuracy: 99,
          efficiency: 95,
          costReduction: 50
        }
      },
      {
        title: 'Investment Analysis',
        description: 'AI-driven investment strategies and portfolio management.',
        impact: '25% higher returns',
        features: [
          'Market analysis',
          'Portfolio optimization',
          'Risk assessment',
          'Trend prediction',
          'Automated trading'
        ],
        stats: {
          accuracy: 85,
          efficiency: 90,
          costReduction: 30
        }
      }
    ]
  },
  {
    name: 'Retail',
    icon: ShieldCheck,
    solutions: [
      {
        title: 'Personalized Shopping',
        description: 'AI-powered recommendation systems for personalized shopping experiences.',
        impact: '40% increase in sales',
        features: [
          'Customer profiling',
          'Product recommendations',
          'Behavior analysis',
          'Inventory management',
          'Price optimization'
        ],
        stats: {
          accuracy: 90,
          efficiency: 85,
          costReduction: 25
        }
      },
      {
        title: 'Inventory Management',
        description: 'Smart inventory systems for optimal stock levels and supply chain management.',
        impact: '30% reduction in stockouts',
        features: [
          'Demand forecasting',
          'Stock optimization',
          'Supply chain analytics',
          'Automated ordering',
          'Real-time tracking'
        ],
        stats: {
          accuracy: 95,
          efficiency: 88,
          costReduction: 40
        }
      }
    ]
  },
  {
    name: 'Manufacturing',
    icon: MessageSquare,
    solutions: [
      {
        title: 'Predictive Maintenance',
        description: 'AI systems for predicting and preventing equipment failures.',
        impact: '50% reduction in downtime',
        features: [
          'Equipment monitoring',
          'Failure prediction',
          'Maintenance scheduling',
          'Performance analytics',
          'Cost optimization'
        ],
        stats: {
          accuracy: 92,
          efficiency: 95,
          costReduction: 45
        }
      },
      {
        title: 'Quality Control',
        description: 'Automated quality inspection systems using computer vision.',
        impact: '99% defect detection rate',
        features: [
          'Visual inspection',
          'Defect detection',
          'Quality analytics',
          'Process optimization',
          'Real-time monitoring'
        ],
        stats: {
          accuracy: 99,
          efficiency: 97,
          costReduction: 35
        }
      }
    ]
  },
  {
    name: 'Logistics',
    icon: MessageCircle,
    solutions: [
      {
        title: 'Route Optimization',
        description: 'AI-powered systems for optimal delivery routes and logistics planning.',
        impact: '30% reduction in delivery time',
        features: [
          'Route planning',
          'Traffic analysis',
          'Delivery scheduling',
          'Fleet management',
          'Cost optimization'
        ],
        stats: {
          accuracy: 95,
          efficiency: 90,
          costReduction: 30
        }
      },
      {
        title: 'Warehouse Management',
        description: 'AI-powered systems for efficient warehouse operations and inventory management.',
        impact: '40% increase in warehouse efficiency',
        features: [
          'Inventory optimization',
          'Pick path optimization',
          'Stock management',
          'Real-time tracking',
          'Automation integration'
        ],
        stats: {
          accuracy: 93,
          efficiency: 88,
          costReduction: 35
        }
      }
    ]
  }
];

export const aiAgents = [
  {
    name: 'Customer Service Agent',
    icon: MessageSquare,
    capabilities: [
      'Natural language processing',
      'Contextual understanding',
      'Multi-language support',
      'Emotion detection',
      'Personalized responses'
    ]
  },
  {
    name: 'Sales Assistant',
    icon: Briefcase,
    capabilities: [
      'Lead qualification',
      'Sales forecasting',
      'Customer analysis',
      'Cross-selling',
      'Performance tracking'
    ]
  },
  {
    name: 'Technical Support',
    icon: ShieldCheck,
    capabilities: [
      'Issue diagnosis',
      'Automated troubleshooting',
      'Knowledge base',
      'Real-time support',
      'Escalation management'
    ]
  }
];

export const chatbotStats = [
  { name: 'Response Time', value: 2, unit: 'seconds' },
  { name: 'Accuracy', value: 95, unit: '%' },
  { name: 'Customer Satisfaction', value: 92, unit: '%' },
  { name: 'Cost Reduction', value: 45, unit: '%' }
];

export const chatbotGrowthData = [
  { name: '2020', value: 20 },
  { name: '2021', value: 35 },
  { name: '2022', value: 55 },
  { name: '2023', value: 75 },
  { name: '2024', value: 90 }
];

export const aiStats = {
  totalProjects: 152,
  activeAgents: 48,
  processingPower: 256,
  dataProcessed: 12.5,
  responseTime: 1.2,
  accuracy: 94
};

export interface AICapability {
  title: string;
  description: string;
  features: string[];
  applications: string[];
  icon: React.ComponentType<{ className?: string }>;
}

export const capabilities: AICapability[] = [
  {
    title: 'Machine Learning',
    description: 'Advanced machine learning algorithms for predictive analytics and pattern recognition.',
    features: [
      'Supervised and unsupervised learning',
      'Deep neural networks',
      'Reinforcement learning',
      'Transfer learning',
    ],
    applications: ['Predictive Analytics', 'Pattern Recognition', 'Anomaly Detection'],
    icon: Brain,
  },
  {
    title: 'Natural Language Processing',
    description: 'State-of-the-art NLP models for understanding and generating human language.',
    features: [
      'Text classification',
      'Sentiment analysis',
      'Named entity recognition',
      'Language translation',
    ],
    applications: ['Chatbots', 'Document Analysis', 'Content Generation'],
    icon: Bot,
  },
  {
    title: 'Computer Vision',
    description: 'Advanced image and video processing capabilities for visual data analysis.',
    features: [
      'Object detection',
      'Image classification',
      'Facial recognition',
      'Scene understanding',
    ],
    applications: ['Security', 'Quality Control', 'Medical Imaging'],
    icon: Code,
  },
  {
    title: 'Data Analytics',
    description: 'Comprehensive data analysis and visualization tools for business intelligence.',
    features: [
      'Real-time analytics',
      'Data visualization',
      'Statistical analysis',
      'Big data processing',
    ],
    applications: ['Business Intelligence', 'Market Analysis', 'Performance Tracking'],
    icon: Database,
  },
  {
    title: 'Security & Privacy',
    description: 'Robust security measures and privacy-preserving techniques for data protection.',
    features: [
      'Encryption',
      'Access control',
      'Anomaly detection',
      'Compliance monitoring',
    ],
    applications: ['Data Protection', 'Access Control', 'Compliance'],
    icon: Shield,
  },
  {
    title: 'Automation',
    description: 'Intelligent automation solutions for streamlining business processes.',
    features: [
      'Process automation',
      'Workflow optimization',
      'Task scheduling',
      'Resource allocation',
    ],
    applications: ['Process Automation', 'Workflow Management', 'Resource Optimization'],
    icon: Zap,
  },
]; 