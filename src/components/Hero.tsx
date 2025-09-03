import React from 'react';
import { ArrowRight, Brain } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="bg-gradient-to-br from-blue-50 to-green-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              AI-Powered Deal Flow That Simplifies{' '}
              <span className="text-blue-700">Fundraising</span> &{' '}
              <span className="text-green-600">Investing</span>
            </h1>
            <p className="mt-6 text-xl text-gray-600 leading-relaxed">
              Xender Lab bridges startups and capital by automating matching, research, and connections across global markets.
            </p>
            
            <div className="mt-8 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <a href="https://tally.so/r/wzkJk8" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 transition-all transform hover:scale-105 flex items-center justify-center">
                Join as Founder
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <a href="https://tally.so/r/3lx7rv" target="_blank" rel="noopener noreferrer" className="px-8 py-4 border-2 border-green-600 text-green-600 rounded-lg font-semibold hover:bg-green-50 transition-colors text-center">
                Join as Investor
              </a>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-12 text-center">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-green-600 rounded-full flex items-center justify-center">
                  <Brain className="w-8 h-8 text-white" />
                </div>
              </div>
              <p className="text-gray-600 max-w-sm mx-auto">
                AI-powered matching connects the right startups with the right investors
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;