import { useState } from 'react';
import IPhoneFrame from './IPhoneFrame';
import { AppState, Screen } from '../App';
import { Sparkles, TrendingUp, Wallet, Users, FileText, ChevronDown, ChevronUp, ArrowLeft } from 'lucide-react';

interface CoWorkerEntryProps {
  state: AppState;
  navigate: (screen: Screen, data?: Partial<AppState>) => void;
  goBack: () => void;
}

export default function CoWorkerEntry({ state, navigate, goBack }: CoWorkerEntryProps) {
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
        <div className="flex items-center justify-between px-5 py-4 pt-12 border-b border-gray-200 bg-white sticky top-0 z-10">
          <button
            onClick={() => navigate('home-buy')}
            className="p-2 -ml-2 active:bg-gray-100 rounded-full transition-colors"
            style={{ minWidth: '44px', minHeight: '44px' }}
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <h1 className="text-sm uppercase tracking-widest" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 300 }}>
            Co-Worker Program
          </h1>
          <div className="w-9" />
        </div>

        {/* Hero Section */}
        <div className="absolute inset-0 z-50 bg-black text-white font-sans overflow-hidden">
          {/* Background Image with Dark Overlay */}
          <div className="absolute inset-0 z-0">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ 
                backgroundImage: "url('https://images.unsplash.com/photo-1608298575771-ac3f133f90e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwbHV4dXJ5JTIwY2l0eSUyMHNreWxpbmUlMjBuaWdodCUyMGFlc3RoZXRpYyUyMGhpZ2glMjByaXNlJTIwYnVpbGRpbmdzfGVufDF8fHx8MTc2ODMwMzgwM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')",
              }}
            />
            <div className="absolute inset-0 bg-black/70" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/90" />
          </div>
          
          {/* Main Content Container - Centered */}
          <div className="relative z-10 h-full flex flex-col justify-center px-6 py-8">
            
            {/* Top Icon */}
            <div className="mx-auto mb-8 w-16 h-16 rounded-full border border-green-600/30 bg-[#002211] flex items-center justify-center shadow-[0_0_30px_rgba(22,163,74,0.15)]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-green-500" strokeWidth="1.5">
                 <rect x="3" y="3" width="7" height="7" rx="1" />
                 <rect x="14" y="3" width="7" height="7" rx="1" />
                 <rect x="14" y="14" width="7" height="7" rx="1" />
                 <rect x="3" y="14" width="7" height="7" rx="1" />
              </svg>
            </div>

            {/* Title & Subtitle */}
            <div className="text-center mb-10">
              <h1 className="text-4xl text-white font-normal mb-3 tracking-wide drop-shadow-md" style={{ fontFamily: "'Libre Baskerville', serif" }}>
                Entering the Suite
              </h1>
              <p className="text-[10px] text-gray-400 uppercase tracking-[0.25em] font-medium" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Transitioning to your professional seller registry
              </p>
            </div>

            {/* Feature Cards - Side by Side to match image */}
            <div className="grid grid-cols-2 gap-3 mb-10">
              {/* Card 1 */}
              <div className="bg-black/40 backdrop-blur-sm border border-white/10 p-4 rounded-lg flex flex-col h-full">
                <div className="mb-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-green-500" strokeWidth="1.5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>Secure Registry</h3>
                <p className="text-[10px] text-gray-400 leading-relaxed font-light">
                  Your professional documents and financial records are protected by global encryption standards.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-black/40 backdrop-blur-sm border border-white/10 p-4 rounded-lg flex flex-col h-full">
                <div className="mb-3">
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-green-500" strokeWidth="1.5">
                     <circle cx="12" cy="12" r="10" />
                     <path d="M2 12h20" />
                     <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                   </svg>
                </div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>Global Exposure</h3>
                <p className="text-[10px] text-gray-400 leading-relaxed font-light">
                  Syncing your listings across the luxury Urban Shelter network for maximum high-net-worth visibility.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mb-8">
              <button 
                onClick={() => navigate('coworker-dashboard')}
                className="flex-1 bg-[#00A859] hover:bg-[#008f4c] text-white py-3 px-4 rounded shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 group"
              >
                <span className="font-bold text-[10px] tracking-widest uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>Continue to Dashboard</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:translate-x-1 transition-transform">
                   <path d="M5 12h14" />
                   <path d="m12 5 7 7-7 7" />
                </svg>
              </button>

              <button 
                onClick={goBack}
                className="bg-black/40 border border-white/10 hover:bg-black/60 text-white py-3 px-6 rounded transition-all active:scale-[0.98]"
              >
                <span className="font-bold text-[10px] tracking-widest uppercase" style={{ fontFamily: 'Montserrat, sans-serif' }}>Go Back</span>
              </button>
            </div>

            {/* Footer */}
            <div className="text-center">
              <p className="text-[8px] text-gray-600 uppercase tracking-[0.2em] font-medium">Urban Shelter • Professional Services</p>
            </div>

          </div>
        </div>
      </div>
    </IPhoneFrame>
  );
}