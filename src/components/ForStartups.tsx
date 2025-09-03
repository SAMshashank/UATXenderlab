import React from 'react';
import { Rocket, TrendingUp, Users, Zap } from 'lucide-react';

const ForStartups: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Rocket className="w-6 h-6 text-blue-700" />
              </div>
              <h2 className="text-4xl font-bold text-gray-900">For Startups</h2>
            </div>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Accelerate your fundraising journey with our comprehensive platform designed 
              to connect you with the right investors at the right time.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <TrendingUp className="w-4 h-4 text-blue-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Early-stage & Growth-stage Fundraising Support</h3>
                  <p className="text-gray-600">Comprehensive support from seed to Series A and beyond</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Users className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Scale Capital via VC, Angel, Family Office Networks</h3>
                  <p className="text-gray-600">Access to our extensive network of verified investors</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Zap className="w-4 h-4 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Tools for Pitch Visibility & Networking</h3>
                  <p className="text-gray-600">Enhanced visibility and networking opportunities</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a href="https://tally.so/r/3lx7rv" target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-4 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 transition-colors transform hover:scale-105">
                Join as a Startup
              </a>
            </div>
          </div>

          <div className="relative"></div>
        </div>
      </div>
    </section>
  );
};

export default ForStartups;