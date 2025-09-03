import React, { useState, useEffect } from 'react';
import { Mail, Send, ChevronDown, Clock } from 'lucide-react';
import emailjs from '@emailjs/browser';
import con from "../assets/call.png";

interface DeviceInfo {
  device: {
    browser: string;
    os: string;
    device: string;
    userAgent: string;
    platform: string;
    vendor: string;
  };
  ip: string;
  screen: {
    width: number;
    height: number;
    colorDepth: number;
    pixelRatio: number;
    orientation: string;
  };
  network: {
    connection: string;
    effectiveType: string;
  };
  language: string;
  timezone: string;
  timestamp: string;
  referrer: string;
  url: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    type: 'startup',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isRestricted, setIsRestricted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState<string>('');

  // Function to collect device and IP information silently
  const collectDeviceInfo = async (): Promise<DeviceInfo> => {
    // Get IP address (silently)
    let ip = 'Unable to detect';
    try {
      const ipResponse = await fetch('https://api.ipify.org?format=json');
      const ipData = await ipResponse.json();
      ip = ipData.ip;
    } catch {
      // IP detection failed, keep default
    }
    
    return {
      device: {
        browser: 'Browser detection unavailable',
        os: 'OS detection unavailable',
        device: 'Desktop',
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        vendor: navigator.vendor
      },
      ip,
      screen: {
        width: window.screen.width,
        height: window.screen.height,
        colorDepth: window.screen.colorDepth,
        pixelRatio: window.devicePixelRatio || 1,
        orientation: window.screen.orientation?.type || 'unknown'
      },
      network: {
        connection: (navigator as Navigator & { connection?: { effectiveType?: string } }).connection?.effectiveType || 'unknown',
        effectiveType: (navigator as Navigator & { connection?: { effectiveType?: string } }).connection?.effectiveType || 'unknown'
      },
      language: navigator.language,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      timestamp: new Date().toISOString(),
      referrer: document.referrer || 'Direct access',
      url: window.location.href
    };
  };

  // Check for existing submission restriction
  useEffect(() => {
    const checkRestriction = () => {
      const lastSubmission = localStorage.getItem('lastContactSubmission');
      if (lastSubmission) {
        const submissionTime = new Date(lastSubmission).getTime();
        const currentTime = new Date().getTime();
        const timeDiff = currentTime - submissionTime;
        const twoHours = 2 * 60 * 60 * 1000; // 2 hours in milliseconds

        if (timeDiff < twoHours) {
          setIsRestricted(true);
          const remainingTime = twoHours - timeDiff;
          const hours = Math.floor(remainingTime / (60 * 60 * 1000));
          const minutes = Math.floor((remainingTime % (60 * 60 * 1000)) / (60 * 1000));
          setTimeRemaining(`${hours}h ${minutes}m`);
        } else {
          // Restriction expired, clear localStorage
          localStorage.removeItem('lastContactSubmission');
          setIsRestricted(false);
          setTimeRemaining('');
        }
      }
    };

    checkRestriction();
    const interval = setInterval(checkRestriction, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if user is restricted
    if (isRestricted) {
      setErrorMessage('You can only submit once every 2 hours. Please wait before submitting again.');
      setSubmitStatus('error');
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      // Collect device and IP information silently
      const deviceInfo = await collectDeviceInfo();
      
      // Prepare email data with flattened device information
      const emailData = {
        name: formData.name,
        email: formData.email,
        company: formData.company || 'Not provided',
        type: formData.type,
        message: formData.message || 'No message provided',
        reply_to: formData.email,
        // Device information (flattened for EmailJS)
        ip: deviceInfo.ip,
        browser: deviceInfo.device.browser,
        os: deviceInfo.device.os,
        device: deviceInfo.device.device,
        platform: deviceInfo.device.platform,
        vendor: deviceInfo.device.vendor,
        useragent: deviceInfo.device.userAgent,
        screenwidth: deviceInfo.screen.width,
        screenheight: deviceInfo.screen.height,
        colordepth: deviceInfo.screen.colorDepth,
        pixelratio: deviceInfo.screen.pixelRatio,
        orientation: deviceInfo.screen.orientation,
        network: deviceInfo.network.connection,
        networktype: deviceInfo.network.effectiveType,
        language: deviceInfo.language,
        timezone: deviceInfo.timezone,
        timestamp: deviceInfo.timestamp,
        referrer: deviceInfo.referrer,
        url: deviceInfo.url
      };

      console.log('Sending email with data:', emailData);
      console.log('Device info being sent:', deviceInfo);

      // Send email using EmailJS
      const result = await emailjs.send(
        'service_h1fiv88',
        'template_ojzgqhn',
        emailData,
        '0IJnAvtEB05LwO8g_'
      );

      console.log('Email sent successfully:', result);
      
      // Save submission time to localStorage for 2-hour restriction
      localStorage.setItem('lastContactSubmission', new Date().toISOString());
      setIsRestricted(true);
      
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        company: '',
        type: 'startup',
        message: ''
      });
    } catch (error) {
      console.error('Error sending email:', error);
      setSubmitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Failed to send email. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-16 sm:py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
      {/* Background Watermarks */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-10 pointer-events-none">
        <img 
          src={con}
          alt="Call background" 
          className="w-full h-full object-contain blur-sm"
        />
      </div>
      
      <div className="absolute bottom-0 left-0 w-96 h-96 opacity-10 pointer-events-none">
        <img 
          src={con}
          alt="Call background" 
          className="w-full h-full object-contain blur-sm"
        />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
            Let's Build the Future of Investing Together
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Join thousands of startups and investors who trust Xender Lab to power their growth
          </p>
        </div>

        <div className="flex justify-center">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-xl w-full max-w-4xl">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Mail className="w-5 h-5 text-blue-700" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900">Get Started Today</h3>
            </div>

            {isRestricted && (
              <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-yellow-600" />
                  <div>
                    <p className="text-yellow-800 font-medium">Submission Restricted</p>
                    <p className="text-yellow-600 text-sm">
                      You can only submit once every 2 hours. Time remaining: {timeRemaining}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className={`space-y-4 sm:space-y-6 ${isRestricted ? 'opacity-50 pointer-events-none' : ''}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm sm:text-base"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm sm:text-base"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                    Company/Organization
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm sm:text-base"
                    placeholder="Company name"
                  />
                </div>
                <div>
                  <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
                    I am a *
                  </label>
                  <div className="relative">
                    <select
                      id="type"
                      name="type"
                      required
                      value={formData.type}
                      onChange={handleChange}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm sm:text-base appearance-none bg-white cursor-pointer hover:border-blue-400"
                    >
                      <option value="startup">Startup Founder</option>
                      <option value="investor">Investor</option>
                      <option value="other">Other</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <ChevronDown className="w-4 h-4 text-gray-500 transition-transform duration-200 group-hover:text-blue-600" />
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm sm:text-base"
                  placeholder="Tell us about your needs or questions..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-4 sm:px-6 py-3 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-800 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2 text-sm sm:text-base"
              >
                <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </button>

              {submitStatus === 'success' && (
                <div className="p-3 sm:p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 font-medium text-sm sm:text-base">Thank you for your message! We'll get back to you soon.</p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-3 sm:p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-800 font-medium text-sm sm:text-base">
                    Sorry, there was an error sending your message. Please try again.
                  </p>
                  {errorMessage && (
                    <p className="text-red-600 text-xs mt-2">Error: {errorMessage}</p>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;