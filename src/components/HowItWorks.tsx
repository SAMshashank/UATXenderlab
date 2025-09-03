import React from 'react';
import { UserPlus, Users, Shield, CheckCircle } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: 1,
      title: 'Register & set preferences',
      description: 'Create your profile and select your funding/investment criteria.',
      icon: UserPlus
    },
    {
      number: 2,
      title: 'Access curated startups & investors',
      description: 'Browse vetted startups and investors that match your profile.',
      icon: Users
    },
    {
      number: 3,
      title: 'Get due diligence & insights (Coming Soon)',
      description: 'Access analysis, background checks, and reports.',
      icon: Shield
    },
    {
      number: 4,
      title: 'Invest & raise with confidence (Coming Soon)',
      description: 'Make informed decisions and scale your growth.',
      icon: CheckCircle
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">How It Works</h2>
          <p className="text-xl text-gray-600">Simple, efficient, and designed for success</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-blue-700" />
                  </div>
                  <div className="w-8 h-8 bg-blue-700 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                    {step.number}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a 
              href="https://tally.so/r/wzkJk8" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="px-8 py-3 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 transition-colors text-center"
            >
              Startup CTA
            </a>
            <a 
              href="https://tally.so/r/3lx7rv" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="px-8 py-3 border-2 border-green-600 text-green-600 rounded-lg font-semibold hover:bg-green-50 transition-colors text-center"
            >
              Investor CTA
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;