import React from 'react';
import About from '../components/About';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="pt-16">
        <About />
      </div>
    </div>
  );
};

export default AboutPage;