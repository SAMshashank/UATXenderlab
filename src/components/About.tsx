import React from 'react';
import { Target, Eye, Globe } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">About Xender Lab</h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Xender Lab is a next-gen deal flow platform designed to connect early-stage startups with angel investors, VCs, liquidity providers, and family offices. We simplify fundraising, automate deal discovery, and empower investors with data-driven insights.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 text-blue-700" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To democratize fundraising and help founders scale with the right capital 
                  at the right time.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Eye className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                  To be the global hub for Web2 → Web3 investment shift.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8">
              <div className="text-center space-y-6">
                <Globe className="w-16 h-16 text-blue-700 mx-auto" />
                <h3 className="text-2xl font-bold text-gray-900">Global Impact</h3>
                <p className="text-gray-600">
                  Connecting startups and investors worldwide through intelligent technology 
                  and data-driven insights.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">🌍</div>
                    <div className="text-sm text-gray-600">24/7 Global Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;