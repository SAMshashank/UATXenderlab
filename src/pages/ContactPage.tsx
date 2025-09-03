import React from 'react';
import Contact from '../components/Contact';

const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="pt-16">
        <Contact />
      </div>
    </div>
  );
};

export default ContactPage;