import React from 'react';
import { Brain, Globe, Shield, BarChart3, DollarSign, Target } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-based Startup-Investor Matching',
      description: 'Advanced algorithms connect the right startups with suitable investors based on industry, stage, and preferences.',
      color: 'blue'
    },
    {
      icon: Globe,
      title: 'Global VC & Founder Profile Tracking',
      description: 'Comprehensive database of investors and founders with real-time tracking and updates.',
      color: 'green'
    },
    {
      icon: Shield,
      title: 'Basic Due Diligence & Background Check',
      description: 'Automated background verification and risk assessment for all parties.',
      color: 'purple'
    },
    {
      icon: BarChart3,
      title: 'SaaS Dashboard for Deal Management',
      description: 'Intuitive dashboard to track deals, manage pipeline, and monitor portfolio performance.',
      color: 'indigo'
    },
    {
      icon: DollarSign,
      title: 'Revenue-Sharing & ROI Insights',
      description: 'Transparent fee structure with detailed ROI analytics and revenue-sharing opportunities.',
      color: 'emerald'
    },
    {
      icon: Target,
      title: 'Smart Deal Discovery',
      description: 'Automated deal sourcing and intelligent recommendations based on investment patterns.',
      color: 'orange'
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: { bg: string; text: string; hover: string } } = {
      blue: { bg: 'bg-blue-100', text: 'text-blue-700', hover: 'hover:bg-blue-50' },
      green: { bg: 'bg-green-100', text: 'text-green-700', hover: 'hover:bg-green-50' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-700', hover: 'hover:bg-purple-50' },
      indigo: { bg: 'bg-indigo-100', text: 'text-indigo-700', hover: 'hover:bg-indigo-50' },
      emerald: { bg: 'bg-emerald-100', text: 'text-emerald-700', hover: 'hover:bg-emerald-50' },
      orange: { bg: 'bg-orange-100', text: 'text-orange-700', hover: 'hover:bg-orange-50' }
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Powerful Features</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to streamline the investment process and make smarter decisions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const colors = getColorClasses(feature.color);
            const Icon = feature.icon;
            
            return (
              <div
                key={index}
                className={`bg-white border border-gray-200 rounded-xl p-6 ${colors.hover} transition-all duration-300 hover:shadow-lg hover:scale-105`}
              >
                <div className={`w-12 h-12 ${colors.bg} rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 ${colors.text}`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;