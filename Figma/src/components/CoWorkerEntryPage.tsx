import IPhoneFrame from './IPhoneFrame';
import UrbanHeader from './UrbanHeader';
import { AppState, Screen } from '../App';
import { Sparkles, TrendingUp, CheckCircle2, Users, FileText, Wallet, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface CoWorkerEntryPageProps {
  appState: AppState;
  setAppState: (state: AppState) => void;
}

export default function CoWorkerEntryPage({ appState, setAppState }: CoWorkerEntryPageProps) {
  const [activeTab, setActiveTab] = useState<'apply' | 'login'>('apply');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    experience: '',
    password: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const testimonials = [
    {
      quote: "In 3 months, I helped 40+ people discover UrbanShelter. Earned ₹2.4L just by sharing what I love.",
      name: "Priya Sharma",
      role: "Mumbai Co-Worker"
    },
    {
      quote: "No selling pressure. Just genuine recommendations. My network trusts me, and now they trust UrbanShelter.",
      name: "Rahul Mehta",
      role: "Bangalore Co-Worker"
    }
  ];

  const steps = [
    {
      number: "1",
      title: "Apply & Get Approved",
      description: "Share your passion for real estate"
    },
    {
      number: "2",
      title: "Get Your Link",
      description: "Unique referral code for tracking"
    },
    {
      number: "3",
      title: "Educate & Share",
      description: "Guide your network authentically"
    },
    {
      number: "4",
      title: "Earn Rewards",
      description: "Commission on every subscription",
      highlight: true
    }
  ];

  const benefits = [
    {
      icon: Wallet,
      title: "Transparent Earnings",
      points: [
        "₹500 per trial signup through your link",
        "₹2,000 per paid subscription conversion",
        "Lifetime 10% recurring commission",
        "Monthly payouts via UPI/Bank transfer"
      ]
    },
    {
      icon: Users,
      title: "Support & Resources",
      points: [
        "Dedicated co-worker dashboard",
        "Pre-designed social media templates",
        "Weekly strategy webinars",
        "Priority customer support channel"
      ]
    },
    {
      icon: FileText,
      title: "Performance Insights",
      points: [
        "Real-time click & conversion tracking",
        "Monthly performance reports (PDF)",
        "Leaderboard rankings & bonuses",
        "Quarterly growth analytics"
      ]
    }
  ];

  const faqs = [
    {
      question: "Who can become an UrbanShelter co-worker?",
      answer: "Anyone passionate about real estate, design, or helping others find their dream property. No prior sales experience required—just authenticity and a willingness to educate."
    },
    {
      question: "How much can I realistically earn?",
      answer: "Earnings vary based on effort. Our top co-workers earn ₹50K-₹2L/month by sharing with 30-50 people monthly. You're paid for genuine impact, not just clicks."
    },
    {
      question: "Is there a monthly quota or target?",
      answer: "No quotas. No pressure. Share at your own pace. Whether you refer 5 people or 50, you earn proportionally. Quality over quantity is our philosophy."
    },
    {
      question: "How and when do I receive payments?",
      answer: "Payments are processed monthly on the 5th via UPI or bank transfer. Minimum payout threshold is ₹1,000. Track earnings in real-time on your dashboard."
    },
    {
      question: "Can I work with other platforms simultaneously?",
      answer: "Absolutely. This is a flexible partnership, not exclusive employment. Many co-workers also work with other real estate or lifestyle platforms."
    }
  ];

  return (
    <IPhoneFrame>
      <div className="h-full overflow-y-auto bg-white">
        {/* Header */}
        <UrbanHeader 
          appState={appState}
          setAppState={setAppState}
          hideSearch={true}
        />

        {/* Hero Section */}
        <div className="px-5 pt-6 pb-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-2 border border-gray-300 shadow-sm mb-6">
            <Sparkles className="w-3.5 h-3.5 text-gray-600" strokeWidth={1.5} />
            <span className="text-[9px] uppercase tracking-[0.2em] text-gray-500" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
              CO-WORKER PROGRAM
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-[32px] leading-[1.1] text-gray-900 mb-4" style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 300 }}>
            You guide. Sellers list. Buyers discover.
          </h1>

          {/* Description */}
          <p className="text-base leading-relaxed text-gray-600 mb-8" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
            Join as an UrbanShelter co-worker and educate your network about smarter property discovery. Earn transparent commissions while helping people find their dream homes—no hard selling, just genuine recommendations.
          </p>

          {/* Value Cards */}
          <div className="space-y-4 mb-8">
            <div className="border border-gray-300 shadow-sm p-5">
              <h3 className="text-xl text-gray-900 mb-2" style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 300 }}>
                Educate, don't sell
              </h3>
              <p className="text-sm text-gray-500" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
                Share your knowledge about UrbanShelter's platform. When your network subscribes, you earn—simple, ethical, sustainable.
              </p>
            </div>

            <div className="border border-gray-300 shadow-sm p-5">
              <h3 className="text-xl text-gray-900 mb-2" style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 300 }}>
                Passive income potential
              </h3>
              <p className="text-sm text-gray-500" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
                Earn ₹500 per trial, ₹2,000 per subscription, plus 10% lifetime recurring commissions. Your impact compounds over time.
              </p>
            </div>
          </div>

          {/* Testimonials Section */}
          <div className="border border-gray-300 shadow-sm p-5 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
                Co-Worker Success
              </h4>
              <div className="flex items-center gap-1.5 px-2 py-1 bg-gray-50 border border-gray-200">
                <TrendingUp className="w-3 h-3 text-gray-600" strokeWidth={1.5} />
                <span className="text-[10px] text-gray-600" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
                  VERIFIED
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-gray-50 border border-gray-200 p-4">
                  <p className="text-sm text-gray-900 mb-3 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                      <span className="text-xs text-gray-600" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
                        {testimonial.name}
                      </p>
                      <p className="text-[11px] text-gray-500" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tagline */}
          <div className="border-t border-gray-200 pt-6 mb-8">
            <p className="text-sm italic text-gray-500 text-center" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
              Teach once. Impact 50+. Grow forever.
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
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}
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
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}
              >
                Co-Worker Login
              </button>
            </div>

            {/* Form Fields */}
            {activeTab === 'apply' ? (
              <div className="space-y-5">
                <div>
                  <label className="block text-sm text-gray-600 mb-2" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 border border-gray-300 shadow-sm focus:outline-none focus:border-gray-900 transition-colors text-sm placeholder:text-gray-400"
                    style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-2" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 border border-gray-300 shadow-sm focus:outline-none focus:border-gray-900 transition-colors text-sm placeholder:text-gray-400"
                    style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-2" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 border border-gray-300 shadow-sm focus:outline-none focus:border-gray-900 transition-colors text-sm placeholder:text-gray-400"
                    style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-2" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
                    City
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    placeholder="Mumbai, Delhi, Bangalore..."
                    className="w-full px-4 py-3 border border-gray-300 shadow-sm focus:outline-none focus:border-gray-900 transition-colors text-sm placeholder:text-gray-400"
                    style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-2" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
                    Why do you want to join?
                  </label>
                  <textarea
                    value={formData.experience}
                    onChange={(e) => handleInputChange('experience', e.target.value)}
                    placeholder="Share your motivation (optional)"
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 shadow-sm focus:outline-none focus:border-gray-900 transition-colors text-sm placeholder:text-gray-400 resize-none"
                    style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}
                  />
                </div>

                <button
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 shadow-sm transition-colors text-sm"
                  style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}
                >
                  SUBMIT APPLICATION
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                <div>
                  <label className="block text-sm text-gray-600 mb-2" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 border border-gray-300 shadow-sm focus:outline-none focus:border-gray-900 transition-colors text-sm placeholder:text-gray-400"
                    style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-2" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
                    Password
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-4 py-3 border border-gray-300 shadow-sm focus:outline-none focus:border-gray-900 transition-colors text-sm placeholder:text-gray-400"
                    style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}
                  />
                </div>

                <button
                  className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 shadow-sm transition-colors text-sm"
                  style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}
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
                  <h4 className="text-sm text-gray-900 mb-1" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
                    {step.title}
                  </h4>
                  <p className="text-xs text-gray-500" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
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
                        <span className="text-sm text-gray-600 flex-1" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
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
                    <span className="text-sm text-gray-900" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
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
                      <p className="text-sm text-gray-600 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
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
    </IPhoneFrame>
  );
}
