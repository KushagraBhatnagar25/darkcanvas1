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
  Sparkles, 
  MessageCircle, 
  UserCheck, 
  UserPlus, 
  Users, 
  Lock, 
  Search, 
  AlertCircle, 
  Phone, 
  PhoneCall, 
  Globe, 
  Code, 
  Rocket, 
  Layout, 
  Settings, 
  Zap, 
  Database, 
  BarChart2, 
  Download, 
  Upload, 
  User, 
  Globe2, 
  // ChartPie, 
  Server, 
  Brain, 
  ShieldAlert, 
  ShieldOff, 
  ShieldQuestion, 
  ShieldX,
  Building,
  Truck,
  ShoppingBag,
  Check,
  X
} from "lucide-react";
import { Helmet } from 'react-helmet-async';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { BarChart, Bar, Cell } from 'recharts';
import { PieChart, Pie } from 'recharts';
import { AreaChart, Area } from 'recharts';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import { Treemap } from 'recharts';
import { useState } from 'react';

// Add Sparkline component
const Sparkline = ({ data, className }: { data: number[], className: string }) => (
  <svg className={className} viewBox="0 0 100 30">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      d={data.map((value, index) => 
        `L${(index / (data.length - 1)) * 100},${30 - (value / 100) * 30}`
      ).join(' ')}
    />
  </svg>
);

// Add ChatBot component
const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {isOpen && (
        <div className="bg-dark-100 rounded-lg p-4 w-80 h-96 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white">AI Assistant</h3>
            <button 
              className="text-olive hover:text-olive-light"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-4">
            {/* Chat messages will be rendered here */}
          </div>
          <div className="mt-4">
            <input
              type="text"
              placeholder="Type your message..."
              className="w-full p-2 rounded bg-dark-200 text-white"
            />
          </div>
        </div>
      )}
    </div>
  );
};

interface Solution {
  title: string;
  description: string;
  impact: string;
  features: string[];
  stats?: {
    [key: string]: number;
  };
}

interface Industry {
  name: string;
  icon: any;
  solutions: Solution[];
}

const industries: Industry[] = [
  {
    name: 'Healthcare',
    icon: Brain,
    solutions: [
      {
        title: 'AI-Powered Diagnostics',
        description: 'Enhance medical imaging analysis with deep learning algorithms for early detection of diseases.',
        impact: '95% accuracy in diagnosing common diseases',
        features: [
          'Automated image analysis',
          'Pattern recognition',
          'Real-time diagnostics',
          'Customizable models',
          'Integration with EHR systems'
        ],
        stats: {
          accuracy: 95,
          cases: 12500,
          reduction: 45
        }
      },
      {
        title: 'Personalized Treatment',
        description: 'Develop individualized treatment plans using machine learning and patient data analysis.',
        impact: '30% improvement in treatment outcomes',
        features: [
          'Patient data analysis',
          'Treatment optimization',
          'Risk assessment',
          'Real-time monitoring',
          'Predictive analytics'
        ],
        stats: {
          improvement: 30,
          patients: 5800,
          satisfaction: 92
        }
      }
    ]
  },
  {
    name: 'Finance',
    icon: Building,
    solutions: [
      {
        title: 'Risk Management',
        description: 'Advanced AI algorithms for real-time risk assessment and portfolio optimization.',
        impact: '25% reduction in risk exposure',
        features: [
          'Real-time market analysis',
          'Predictive risk scoring',
          'Portfolio optimization',
          'Automated alerts',
          'Compliance monitoring'
        ],
        stats: {
          reduction: 25,
          transactions: 150000,
          alerts: 3200
        }
      },
      {
        title: 'Customer Insights',
        description: 'AI-powered customer behavior analysis and personalized recommendations.',
        impact: '40% increase in customer satisfaction',
        features: [
          'Behavior analysis',
          'Personalized recommendations',
          'Churn prediction',
          'Sentiment analysis',
          'Cross-selling optimization'
        ],
        stats: {
          satisfaction: 40,
          customers: 85000,
          conversion: 18
        }
      }
    ]
  },
  {
    name: 'Retail',
    icon: ShoppingBag,
    solutions: [
      {
        title: 'Customer Behavior Analysis',
        description: 'Understand customer preferences and optimize marketing strategies using AI.',
        impact: '40% increase in customer engagement',
        features: [
          'Behavior analysis',
          'Predictive analytics',
          'Personalization',
          'A/B testing',
          'Customer segmentation'
        ]
      },
      {
        title: 'Inventory Optimization',
        description: 'AI-powered systems for efficient inventory management and demand forecasting.',
        impact: '25% reduction in inventory costs',
        features: [
          'Demand forecasting',
          'Stock optimization',
          'Automated ordering',
          'Real-time tracking',
          'Supply chain analysis'
        ]
      }
    ]
  },
  {
    name: 'Manufacturing',
    icon: Server,
    solutions: [
      {
        title: 'Predictive Maintenance',
        description: 'AI systems for predicting and preventing equipment failures.',
        impact: '50% reduction in downtime',
        features: [
          'Condition monitoring',
          'Predictive analytics',
          'Real-time alerts',
          'Maintenance scheduling',
          'Performance optimization'
        ]
      },
      {
        title: 'Quality Control',
        description: 'AI-powered systems for automated quality inspection and defect detection.',
        impact: '99% defect detection rate',
        features: [
          'Image analysis',
          'Pattern recognition',
          'Real-time monitoring',
          'Automated inspection',
          'Quality metrics'
        ]
      }
    ]
  },
  {
    name: 'Logistics',
    icon: Globe,
    solutions: [
      {
        title: 'Route Optimization',
        description: 'AI algorithms for optimal route planning and delivery scheduling.',
        impact: '30% reduction in transportation costs',
        features: [
          'Route optimization',
          'Traffic prediction',
          'Delivery scheduling',
          'Real-time tracking',
          'Cost optimization'
        ]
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
        ]
      }
    ]
  },
  {
    name: 'AI Chatbots & Virtual Assistants',
    icon: MessageCircle,
    solutions: [
      {
        title: 'Enterprise Chatbots',
        description: 'Build intelligent chatbots that can handle complex business processes, customer service, and internal communications.',
        impact: '85% reduction in customer service response time',
        features: [
          'Natural language processing',
          'Multi-language support',
          'Contextual understanding',
          'Seamless integration with CRM',
          '24/7 availability',
          'Customizable responses'
        ]
      },
      {
        title: 'Virtual Sales Assistants',
        description: 'AI-powered sales assistants that can qualify leads, schedule meetings, and provide product recommendations.',
        impact: '70% increase in lead conversion rate',
        features: [
          'Lead qualification',
          'Meeting scheduling',
          'Product recommendations',
          'Sales analytics',
          'CRM integration',
          'Automated follow-ups'
        ]
      },
      {
        title: 'Customer Support Automation',
        description: 'Automate customer support with AI chatbots that can handle common queries, provide instant solutions, and escalate complex issues.',
        impact: '90% customer satisfaction rate',
        features: [
          '24/7 availability',
          'Multi-channel support',
          'Ticket management',
          'Knowledge base integration',
          'Sentiment analysis',
          'Human handoff capability'
        ]
      }
    ]
  }
];

const aiAgents = [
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

const chatbotStats = [
  { name: 'Response Time', value: 2, unit: 'seconds' },
  { name: 'Accuracy', value: 95, unit: '%' },
  { name: 'Customer Satisfaction', value: 92, unit: '%' },
  { name: 'Cost Reduction', value: 45, unit: '%' }
];

const chatbotGrowthData = [
  { name: '2020', value: 20 },
  { name: '2021', value: 35 },
  { name: '2022', value: 55 },
  { name: '2023', value: 75 },
  { name: '2024', value: 90 }
];

const aiStats = {
  totalProjects: 152,
  activeAgents: 48,
  processingPower: 256,
  dataProcessed: 12.5,
  responseTime: 1.2,
  accuracy: 94
};

const aiAdoptionData = [
  { name: '2018', value: 15 },
  { name: '2019', value: 25 },
  { name: '2020', value: 40 },
  { name: '2021', value: 60 },
  { name: '2022', value: 85 },
  { name: '2023', value: 120 },
  { name: '2024', value: 150 }
];

const aiInvestmentData = [
  { name: 'Healthcare', value: 25 },
  { name: 'Finance', value: 20 },
  { name: 'Retail', value: 15 },
  { name: 'Manufacturing', value: 18 },
  { name: 'Logistics', value: 12 },
  { name: 'AI Chatbots', value: 10 }
];

const aiImpactData = [
  { name: 'Efficiency', value: 75 },
  { name: 'Cost Reduction', value: 60 },
  { name: 'Customer Satisfaction', value: 85 },
  { name: 'Revenue Growth', value: 55 },
  { name: 'Employee Productivity', value: 70 }
];

const aiUsageData = [
  { name: 'Natural Language Processing', value: 80 },
  { name: 'Computer Vision', value: 70 },
  { name: 'Predictive Analytics', value: 75 },
  { name: 'Machine Learning', value: 90 },
  { name: 'Automation', value: 85 }
];

const aiMarketSizeData = [
  { name: '2018', value: 30 },
  { name: '2019', value: 45 },
  { name: '2020', value: 65 },
  { name: '2021', value: 90 },
  { name: '2022', value: 120 },
  { name: '2023', value: 160 },
  { name: '2024', value: 200 }
];

const aiROIdata = [
  { name: 'Healthcare', value: 80 },
  { name: 'Finance', value: 75 },
  { name: 'Retail', value: 65 },
  { name: 'Manufacturing', value: 70 },
  { name: 'Logistics', value: 60 },
  { name: 'AI Chatbots', value: 75 }
];

const aiSkillsData = [
  { subject: 'Python', A: 80, B: 70 },
  { subject: 'Machine Learning', A: 90, B: 85 },
  { subject: 'Deep Learning', A: 75, B: 70 },
  { subject: 'Data Science', A: 85, B: 80 },
  { subject: 'Natural Language Processing', A: 80, B: 75 },
  { subject: 'Computer Vision', A: 75, B: 70 }
];

const aiCostSavingsData = [
  { name: 'Automation', value: 45 },
  { name: 'Process Optimization', value: 35 },
  { name: 'Resource Allocation', value: 25 },
  { name: 'Predictive Maintenance', value: 30 },
  { name: 'Supply Chain', value: 20 }
];

const aiProjectDurationData = [
  { name: 'Small', value: 3, fill: '#65a30d' },
  { name: 'Medium', value: 6, fill: '#4ade80' },
  { name: 'Large', value: 9, fill: '#22c55e' },
  { name: 'Enterprise', value: 12, fill: '#16a34a' }
];

const LineChartComponent = ({ data, title }: { data: any[], title: string }) => (
  <div className="bg-dark-200 p-6 rounded-lg mb-12">
    <h3 className="text-xl font-semibold text-white mb-4">{title}</h3>
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line 
          type="monotone" 
          dataKey="value" 
          stroke="#65a30d" 
          strokeWidth={2}
          dot={{ fill: '#65a30d' }}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

const BarChartComponent = ({ data, title }: { data: any[], title: string }) => (
  <div className="bg-dark-200 p-6 rounded-lg mb-12">
    <h3 className="text-xl font-semibold text-white mb-4">{title}</h3>
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="value" fill="#65a30d" />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

const PieChartComponent = ({ data, title }: { data: any[], title: string }) => (
  <div className="bg-dark-200 p-6 rounded-lg mb-12">
    <h3 className="text-xl font-semibold text-white mb-4">{title}</h3>
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={80}
          fill="#65a30d"
          paddingAngle={5}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  </div>
);

const AreaChartComponent = ({ data, title }: { data: any[], title: string }) => (
  <div className="bg-dark-200 p-6 rounded-lg mb-12">
    <h3 className="text-xl font-semibold text-white mb-4">{title}</h3>
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Area type="monotone" dataKey="value" stroke="#65a30d" fill="#4ade80" />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

const RadarChartComponent = ({ data, title }: { data: any[], title: string }) => (
  <div className="bg-dark-200 p-6 rounded-lg mb-12">
    <h3 className="text-xl font-semibold text-white mb-4">{title}</h3>
    <ResponsiveContainer width="100%" height={300}>
      <RadarChart outerRadius={150} data={data}>
        <PolarGrid />
        <PolarAngleAxis dataKey="subject" />
        <PolarRadiusAxis angle={30} domain={[0, 100]} />
        <Radar name="A" dataKey="A" stroke="#65a30d" fill="#4ade80" fillOpacity={0.6} />
        <Radar name="B" dataKey="B" stroke="#22c55e" fill="#16a34a" fillOpacity={0.6} />
        <Tooltip />
        <Legend />
      </RadarChart>
    </ResponsiveContainer>
  </div>
);

const TreemapChartComponent = ({ data, title }: { data: any[], title: string }) => (
  <div className="bg-dark-200 p-6 rounded-lg mb-12">
    <h3 className="text-xl font-semibold text-white mb-4">{title}</h3>
    <ResponsiveContainer width="100%" height={300}>
      <Treemap
        data={data}
        dataKey="value"
        nameKey="name"
        fill="#65a30d"
      />
    </ResponsiveContainer>
  </div>
);

const COLORS = ['#65a30d', '#4ade80', '#22c55e', '#16a34a', '#15803d'];

const AISolutions = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>AI Solutions | Napps - Transform Your Business with AI</title>
        <meta name="description" content="Discover our comprehensive AI solutions for healthcare, finance, retail, manufacturing, and logistics. Transform your business with cutting-edge AI technology." />
        <meta name="keywords" content="AI solutions, artificial intelligence, machine learning, deep learning, AI agents, business transformation, industry solutions" />
        <meta property="og:title" content="AI Solutions | Napps" />
        <meta property="og:description" content="Transform your business with our AI solutions. From healthcare to logistics, we provide cutting-edge AI technology to drive growth and efficiency." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Solutions | Napps" />
        <meta name="twitter:description" content="Transform your business with our AI solutions. From healthcare to logistics, we provide cutting-edge AI technology to drive growth and efficiency." />
      </Helmet>

      <main className="container mx-auto px-4 py-12">
        <div className="space-y-12">
          {/* Hero Section */}
          <div className="text-center">
            <Badge variant="outline" className="bg-dark-200 text-olive mb-6 py-1.5 px-4 flex items-center gap-2">
              <Server size={14} />
              <span>AI Solutions</span>
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
              Transform Your Business with AI
            </h1>
            
            <p className="text-lg text-olive-light mb-8 max-w-3xl mx-auto">
              Discover how our cutting-edge AI solutions can revolutionize your business operations across multiple industries.
            </p>
          </div>

          {/* AI Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-dark-200">
              <CardHeader>
                <CardTitle>Total Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-olive">{aiStats.totalProjects}</div>
                <Sparkline
                  data={[0, 20, 40, 60, 80, 100]}
                  className="w-full h-8 mt-2"
                />
              </CardContent>
            </Card>

            <Card className="bg-dark-200">
              <CardHeader>
                <CardTitle>Active Agents</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-olive">{aiStats.activeAgents}</div>
                <Sparkline
                  data={[0, 30, 60, 90, 120]}
                  className="w-full h-8 mt-2"
                />
              </CardContent>
            </Card>

            <Card className="bg-dark-200">
              <CardHeader>
                <CardTitle>Processing Power</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-olive">{aiStats.processingPower} GB</div>
                <Sparkline
                  data={[0, 50, 100, 150, 200]}
                  className="w-full h-8 mt-2"
                />
              </CardContent>
            </Card>
          </div>

          {/* AI Agents Section */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-white">Intelligent AI Agents</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {aiAgents.map((agent, index) => (
                <Card key={agent.name} className="bg-dark-200">
                  <CardHeader>
                    <CardTitle>{agent.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {agent.capabilities.map((capability, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-olive" />
                          {capability}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Industry Solutions */}
          <Tabs defaultValue="healthcare" className="space-y-12">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 mb-12">
              {industries.map((industry) => (
                <TabsTrigger
                  key={industry.name.toLowerCase()}
                  value={industry.name.toLowerCase()}
                  className="text-sm font-medium whitespace-nowrap"
                >
                  <industry.icon className="w-4 h-4 mr-2" />
                  {industry.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {industries.map((industry) => (
              <TabsContent key={industry.name.toLowerCase()} value={industry.name.toLowerCase()}>
                <div className="space-y-12">
                  {industry.solutions.map((solution, index) => (
                    <Card key={index} className="bg-dark-200">
                      <CardHeader>
                        <CardTitle>{solution.title}</CardTitle>
                        <CardDescription>{solution.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div>
                            <h3 className="text-lg font-semibold mb-4">Key Features</h3>
                            <ul className="space-y-2">
                              {solution.features.map((feature, i) => (
                                <li key={i} className="flex items-center gap-2">
                                  <Check className="w-4 h-4 text-olive" />
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold mb-4">Performance Metrics</h3>
                            {solution.stats && Object.entries(solution.stats).length > 0 ? (
                              <div className="space-y-4">
                                {Object.entries(solution.stats).map(([key, value]) => (
                                  <div key={key} className="flex items-center justify-between">
                                    <span className="text-sm">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                    <span className="text-olive font-semibold">{value}%</span>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <p className="text-olive-light">No performance metrics available</p>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>

          {/* AI Market Trends */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <LineChartComponent
              data={aiAdoptionData}
              title="AI Adoption Growth"
            />
            
            <AreaChartComponent
              data={aiMarketSizeData}
              title="AI Market Size Growth"
            />
          </div>

          {/* AI Investment & ROI */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <BarChartComponent
              data={aiInvestmentData}
              title="AI Investment by Industry"
            />
            
            <PieChartComponent
              data={aiROIdata}
              title="AI Return on Investment"
            />
          </div>

          {/* AI Skills & Capabilities */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <RadarChartComponent
              data={aiSkillsData}
              title="AI Skills Distribution"
            />
            
            <BarChartComponent
              data={aiUsageData}
              title="AI Technology Usage"
            />
          </div>

          {/* AI Impact Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <PieChartComponent
              data={aiImpactData}
              title="AI Impact Areas"
            />
            
            <TreemapChartComponent
              data={[
                { name: 'Small Projects', value: 30 },
                { name: 'Medium Projects', value: 40 },
                { name: 'Large Projects', value: 50 },
                { name: 'Enterprise Projects', value: 60 }
              ]}
              title="Project Size Distribution"
            />
          </div>

          {/* AI Cost Savings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <BarChartComponent
              data={aiCostSavingsData}
              title="AI-Driven Cost Savings"
            />
            
            <LineChartComponent
              data={aiProjectDurationData}
              title="Project Duration by Scale"
            />
          </div>

          {/* Chatbot Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {chatbotStats.map((stat, index) => (
              <Card key={index} className="bg-dark-200">
                <CardHeader>
                  <CardTitle>{stat.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold text-olive">{stat.value}{stat.unit}</div>
                  <Sparkline
                    data={[0, 20, 40, 60, 80, 100]}
                    className="w-full h-8 mt-2"
                  />
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Chatbot Growth Chart */}
          <div className="bg-dark-200 p-6 rounded-lg mb-12">
            <h3 className="text-xl font-semibold text-white mb-4">Chatbot Adoption Growth</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chatbotGrowthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#65a30d" 
                  strokeWidth={2}
                  dot={{ fill: '#65a30d' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Chatbot Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <Card className="bg-dark-200">
              <CardHeader>
                <CardTitle>Key Features</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-olive-light">
                  <li className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-olive" />
                    Natural Language Processing
                  </li>
                  <li className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-olive" />
                    Multi-language Support
                  </li>
                  <li className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-olive" />
                    Contextual Understanding
                  </li>
                  <li className="flex items-center gap-2">
                    <Settings className="w-4 h-4 text-olive" />
                    Customizable Responses
                  </li>
                  <li className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-olive" />
                    Data Integration
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-dark-200">
              <CardHeader>
                <CardTitle>Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-olive-light">
                  <li className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-olive" />
                    24/7 Customer Support
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-olive" />
                    Cost Reduction
                  </li>
                  <li className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-olive" />
                    Increased Efficiency
                  </li>
                  <li className="flex items-center gap-2">
                   {/* /* <ChartPie className="w-4 h-4 text-olive" />*/ }
                    Better Analytics
                  </li>
                  <li className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-olive" />
                    Improved Customer Experience
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-dark-200">
              <CardHeader>
                <CardTitle>Industries Served</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-olive-light">
                  <li className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-olive" />
                    E-commerce
                  </li>
                  <li className="flex items-center gap-2">
                    <Server className="w-4 h-4 text-olive" />
                    Healthcare
                  </li>
                  <li className="flex items-center gap-2">
                    <Building className="w-4 h-4 text-olive" />
                    Finance
                  </li>
                  <li className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-olive" />
                    Logistics
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <div className="mt-24 bg-olive rounded-lg p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Business with AI?</h2>
            <p className="text-lg mb-6">Contact us to schedule a consultation and discover how our AI solutions can benefit your organization.</p>
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-3 border border-white text-base font-medium rounded-md text-white bg-olive-light hover:bg-olive-dark transition-colors"
            >
              Get Started
              <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </div>

          {/* Chatbot */}
          <div className="fixed bottom-4 right-4 z-50">
            <ChatBot />
          </div>
        </div>
      </main>
    </div>
  );
};

export default AISolutions;
