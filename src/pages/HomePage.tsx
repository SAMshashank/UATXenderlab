import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import HowItWorks from '../components/HowItWorks';
import Features from '../components/Features';
import ForStartups from '../components/ForStartups';
import ForInvestors from '../components/ForInvestors';
import Contact from '../components/Contact';

const HomePage: React.FC = () => {
  return (
    <main>
      <Hero />
      <About />
      <HowItWorks />
      <Features />
      <ForStartups />
      <ForInvestors />
      <Contact />
    </main>
  );
};

export default HomePage;