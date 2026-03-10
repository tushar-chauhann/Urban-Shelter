import React, { useState } from 'react';
import { Sparkles, TrendingUp, ChevronUp, ChevronDown, Shield, Users, Zap, CheckCircle } from 'lucide-react';
import { SheetTitle, SheetDescription } from "./ui/sheet";

interface PartnerPortalLandingProps {
  onLogin: () => void;
}

export function PartnerPortalLanding({ onLogin }: PartnerPortalLandingProps) {
  const [activeTab, setActiveTab] = useState<'apply' | 'login'>('apply');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState<any>({});

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  const handleLoginSubmit = () => {
    // Simulate login
    if (activeTab === 'login') {
      onLogin();
    }
  };

  const steps = [
    { number: '01', title: 'Apply', description: 'Submit your profile for verification.', highlight: false },
    { number: '02', title: 'Verify', description: 'We validate your professional standing.', highlight: false },
    { number: '03', title: 'Onboard', description: 'Access exclusive listings and tools.', highlight: true },
    { number: '04', title: 'Earn', description: 'Scale your influence and revenue.', highlight: false },
  ];

  const benefits = [
    {
      icon: Shield,
      title: 'Verified Network',
      points: ['Access strictly vetted developers', 'Zero-spam guarantee', 'Direct communication channels']
    },
    {
      icon: Zap,
      title: 'Accelerated Sales',
      points: ['Video-first property showcases', 'Instant client sharing tools', 'Real-time availability tracking']
    },
    {
      icon: Users,
      title: 'Elite Community',
      points: ['Networking events with top brokers', 'Mentorship opportunities', 'Market intelligence reports']
    }
  ];

  const faqs = [
    {
      question: 'What is the eligibility criteria?',
      answer: 'We accept partners with a proven track record in luxury real estate and a valid RERA registration.'
    },
    {
      question: 'How long does verification take?',
      answer: 'Typically 24-48 hours. Our team checks your credentials and market standing manually.'
    },
    {
      question: 'Is there a fee to join?',
      answer: 'Membership is currently invitation-only and free for qualified strategic partners.'
    }
  ];

  return (
    <div className="flex flex-col h-full font-sans text-gray-800 bg-white overflow-y-auto">
      <SheetTitle className="sr-only">Partner Portal Application</SheetTitle>
      <SheetDescription className="sr-only">Application and Login for Partner Portal</SheetDescription>
      <div className="px-5 pt-6 pb-8">
        <div className="inline-flex items-center gap-2 border border-gray-200 px-4 py-2 mb-6 shadow-sm bg-white">
          <Sparkles className="size-3.5 text-gray-400" strokeWidth={1} />
          <span className="text-[10px] font-light tracking-[0.3em] uppercase text-gray-500">Network Strategy</span>
        </div>
        
        <h1 className="text-4xl lg:text-6xl font-normal text-gray-900 leading-[1.1] mb-6 tracking-tight" style={{ fontFamily: "'Libre Baskerville', serif" }}>
          You guide.<br />
          Sellers list.<br />
          Market evolves.
        </h1>
        
        <p className="text-gray-500 font-light text-base lg:text-lg mb-8 max-w-xl leading-relaxed">
          As an Urban Shelter Strategic Partner, you are the catalyst for transition. Educate your elite network of developers and brokers on the power of video-first discovery—unlocking unparalleled engagement while scaling your professional influence.
        </p>

        {/* Value Propositions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          <div className="border border-gray-200 p-6 shadow-sm hover:border-gray-900 transition-colors bg-white">
            <p className="text-gray-900 font-normal text-xl mb-2" style={{ fontFamily: "'Libre Baskerville', serif" }}>Strategic Influence</p>
            <p className="text-gray-400 text-xs font-light tracking-widest uppercase">Redefine property presentation</p>
          </div>
          <div className="border border-gray-200 p-6 shadow-sm hover:border-gray-900 transition-colors bg-white">
            <p className="text-gray-900 font-normal text-xl mb-2" style={{ fontFamily: "'Libre Baskerville', serif" }}>Network Integrity</p>
            <p className="text-gray-400 text-xs font-light tracking-widest uppercase">High-intent professional circle</p>
          </div>
        </div>

        {/* Partner Testimonials - Mobile */}
        <div className="lg:hidden mb-10 border border-gray-100 p-6 bg-gray-50/50">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
            <h3 className="text-[10px] font-medium text-gray-400 tracking-[0.2em] uppercase">Partner Insights</h3>
            <div className="flex items-center gap-2">
              <TrendingUp className="size-3.5 text-gray-900" strokeWidth={1.5} />
              <span className="text-[10px] font-normal text-gray-900 uppercase tracking-widest">Verified</span>
            </div>
          </div>
          
          <div className="space-y-4">
            {[
              { name: 'Vikram P., Mumbai', quote: 'The transition to video-first discovery has transformed how my developers view market engagement.' },
              { name: 'Shweta D., Bangalore', quote: 'A seamless bridge between high-value sellers and serious discovery.' },
            ].map((partner, idx) => (
              <div key={idx} className="group">
                <p className="text-sm font-light text-gray-600 mb-2 leading-relaxed italic">"{partner.quote}"</p>
                <p className="text-[10px] text-gray-400 font-normal tracking-widest uppercase">— {partner.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tagline */}
        <div className="pt-8 border-t border-gray-100 mb-8">
          <p className="text-gray-400 text-xs font-light tracking-widest uppercase">
            Educate once. Impact 50+. <span className="text-gray-900">Scale infinitely.</span>
          </p>
        </div>

        {/* Application Form */}
        <div className="border border-gray-300 shadow-sm p-6 mb-8">
          <h3 className="text-xl text-gray-900 mb-6" style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 300 }}>
            Get started
          </h3>

          {/* Tab Switcher */}
          <div className="flex border-b border-gray-200 mb-6">
            <button
              onClick={() => setActiveTab('apply')}
              className={`flex-1 pb-3 text-sm transition-colors ${
                activeTab === 'apply'
                  ? 'text-gray-900 border-b-2 border-gray-900'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Apply Now
            </button>
            <button
              onClick={() => setActiveTab('login')}
              className={`flex-1 pb-3 text-sm transition-colors ${
                activeTab === 'login'
                  ? 'text-gray-900 border-b-2 border-gray-900'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Co-Worker Login
            </button>
          </div>

          {/* Form Fields */}
          {activeTab === 'apply' ? (
            <div className="space-y-5" key="apply-form">
              <div>
                <label className="block text-sm text-gray-600 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Full Name
                </label>
                <input
                  key="apply-name"
                  type="text"
                  value={formData.fullName || ''}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 border border-gray-300 shadow-sm focus:outline-none focus:border-gray-900 transition-colors text-sm placeholder:text-gray-400"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Email Address
                </label>
                <input
                  key="apply-email"
                  type="email"
                  value={formData.email || ''}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 border border-gray-300 shadow-sm focus:outline-none focus:border-gray-900 transition-colors text-sm placeholder:text-gray-400"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Phone Number
                </label>
                <input
                  key="apply-phone"
                  type="tel"
                  value={formData.phone || ''}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 border border-gray-300 shadow-sm focus:outline-none focus:border-gray-900 transition-colors text-sm placeholder:text-gray-400"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  City
                </label>
                <input
                  key="apply-city"
                  type="text"
                  value={formData.city || ''}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  placeholder="Mumbai, Delhi, Bangalore..."
                  className="w-full px-4 py-3 border border-gray-300 shadow-sm focus:outline-none focus:border-gray-900 transition-colors text-sm placeholder:text-gray-400"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Why do you want to join?
                </label>
                <textarea
                  key="apply-experience"
                  value={formData.experience || ''}
                  onChange={(e) => handleInputChange('experience', e.target.value)}
                  placeholder="Share your motivation (optional)"
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 shadow-sm focus:outline-none focus:border-gray-900 transition-colors text-sm placeholder:text-gray-400 resize-none"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                />
              </div>

              <button
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 shadow-sm transition-colors text-sm"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                SUBMIT APPLICATION
              </button>
            </div>
          ) : (
            <div className="space-y-5" key="login-form">
              <div>
                <label className="block text-sm text-gray-600 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Email Address
                </label>
                <input
                  key="login-email"
                  type="email"
                  value={formData.email || ''}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 border border-gray-300 shadow-sm focus:outline-none focus:border-gray-900 transition-colors text-sm placeholder:text-gray-400"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Password
                </label>
                <input
                  key="login-password"
                  type="password"
                  value={formData.password || ''}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 border border-gray-300 shadow-sm focus:outline-none focus:border-gray-900 transition-colors text-sm placeholder:text-gray-400"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                />
              </div>

              <button
                onClick={handleLoginSubmit}
                className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 shadow-sm transition-colors text-sm"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                LOGIN TO DASHBOARD
              </button>
            </div>
          )}
        </div>

        {/* How It Works */}
        <div className="border-t border-gray-200 pt-8 mb-8">
          <h3 className="text-2xl text-gray-900 text-center mb-6" style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 300 }}>
            How It Works
          </h3>

          <div className="grid grid-cols-2 gap-4">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div
                  className={`w-16 h-16 mx-auto mb-3 flex items-center justify-center border shadow-sm ${
                    step.highlight
                      ? 'bg-green-600 border-green-600'
                      : 'border-gray-300'
                  }`}
                >
                  <span
                    className={`text-2xl ${
                      step.highlight ? 'text-white' : 'text-gray-900'
                    }`}
                    style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 300 }}
                  >
                    {step.number}
                  </span>
                </div>
                <h4 className="text-sm text-gray-900 mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {step.title}
                </h4>
                <p className="text-xs text-gray-500" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits */}
        <div className="space-y-4 mb-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="border border-gray-300 shadow-sm p-8">
                <div className="w-12 h-12 border border-gray-300 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-gray-900" strokeWidth={1.5} />
                </div>
                <h4 className="text-lg text-gray-900 mb-4" style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 300 }}>
                  {benefit.title}
                </h4>
                <ul className="space-y-2">
                  {benefit.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-gray-300 mt-1">—</span>
                      <span className="text-sm text-gray-600 flex-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* FAQ Section */}
        <div className="border-t border-gray-200 pt-8 pb-20">
          <h3 className="text-2xl text-gray-900 text-center mb-6" style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 300 }}>
            Frequently Asked
          </h3>

          <div className="border border-gray-300 shadow-sm">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`${
                  index !== faqs.length - 1 ? 'border-b border-gray-200' : ''
                } transition-colors hover:bg-gray-50`}
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full px-5 py-5 flex items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {faq.question}
                  </span>
                  {expandedFaq === index ? (
                    <ChevronUp className="w-4 h-4 text-gray-600 flex-shrink-0" strokeWidth={1.5} />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-600 flex-shrink-0" strokeWidth={1.5} />
                  )}
                </button>
                {expandedFaq === index && (
                  <div className="px-5 pb-5 animate-fadeIn">
                    <p className="text-sm text-gray-600 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}