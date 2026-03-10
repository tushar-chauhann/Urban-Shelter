import { useState, useEffect } from 'react';
import IPhoneFrame from './IPhoneFrame';
import ReferralLinksContent from './ReferralLinksContent';
import EarningsContent from './EarningsContent';
import ReportContent from './ReportContent';
import { AppState, Screen } from '../App';
import { 
  Menu,
  X,
  Bell,
  LayoutDashboard,
  Link2,
  Home,
  Wallet,
  BarChart3,
  Activity,
  Settings,
  Globe,
  HelpCircle,
  MessageCircle,
  Mail,
  LogOut,
  ChevronRight,
  Copy,
  TrendingUp,
  Users,
  DollarSign,
  ExternalLink,
  CheckCircle,
  QrCode,
  Download,
  Share2,
  Loader2,
  CheckCircle2,
  Filter,
  Calendar,
  ChevronDown,
  AlertCircle,
  CreditCard,
  FileText,
  Building2,
  FileBarChart,
  ShieldCheck,
  Eye,
  Clock,
  Zap,
  Phone,
  MapPin,
  Plus,
  ArrowRight,
  ArrowLeft,
  AlertTriangle,
  PieChart,
  MoreHorizontal,
  Lock
} from 'lucide-react';

interface ScreenProps {
  state: AppState;
  navigate: (screen: Screen, data?: Partial<AppState>) => void;
  goBack: () => void;
}

type NavItem = {
  id: string;
  label: string;
  icon: any;
  badge?: string | number;
  badgeType?: 'count' | 'new' | 'alert';
};

type Notification = {
  id: string;
  title: string;
  description: string;
  action?: string;
  timestamp: string;
  status: 'green' | 'blue' | 'yellow' | 'orange' | 'gray';
  read: boolean;
};

export default function CoWorkerDashboard({ state, navigate, goBack }: ScreenProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('plan');
  const [settingsTab, setSettingsTab] = useState('profile');
  const [language, setLanguage] = useState('English');
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  
  // Calculator states
  const [totalClicks, setTotalClicks] = useState(1247);
  const [totalTrials, setTotalTrials] = useState(38);
  const [totalSubscriptions, setTotalSubscriptions] = useState(12);
  const [avgCommission, setAvgCommission] = useState(1042);
  const [clickToTrialRate, setClickToTrialRate] = useState(3.05);
  const [trialToSubRate, setTrialToSubRate] = useState(31.6);
  
  // Referral links page states
  const [linkCopied, setLinkCopied] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [downloadingReport, setDownloadingReport] = useState(false);
  const [expandedSource, setExpandedSource] = useState<string | null>(null);
  
  // Earnings page states
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [selectedBank, setSelectedBank] = useState('hdfc-1234');
  const [withdrawProcessing, setWithdrawProcessing] = useState(false);
  const [availableBalance, setAvailableBalance] = useState(48500);
  const [pendingAmount, setPendingAmount] = useState(12300);
  
  // Filter states
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');
  const [earningsFilter, setEarningsFilter] = useState('all');
  const [sortOption, setSortOption] = useState('newest');
  
  // Export states
  const [exportingReport, setExportingReport] = useState(false);
  const [dateRange, setDateRange] = useState('last-30-days');
  
  // Expanded seller rows
  const [expandedSeller, setExpandedSeller] = useState<string | null>(null);

  // Plan page states
  const [commitmentMonths, setCommitmentMonths] = useState(6);
  const [portfolioSize, setPortfolioSize] = useState(10);
  const [promoCode, setPromoCode] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);

  // Analytics State
  const [selectedPropertyId, setSelectedPropertyId] = useState('all');

  const analyticsData = {
    all: {
      reach: '14.2k', reachTrend: '+12%',
      engagement: '842', engagementTrend: '+5%',
      impressions: '42k', impressionsTrend: '--',
      retention: '4.5m', retentionTrend: '+8%'
    },
    prop1: {
      reach: '4.1k', reachTrend: '+8%',
      engagement: '210', engagementTrend: '+2%',
      impressions: '12k', impressionsTrend: '+1%',
      retention: '1.2m', retentionTrend: '+4%'
    },
    prop2: {
      reach: '8.5k', reachTrend: '+18%',
      engagement: '520', engagementTrend: '+12%',
      impressions: '24k', impressionsTrend: '+5%',
      retention: '2.8m', retentionTrend: '+15%'
    },
    prop3: {
      reach: '1.6k', reachTrend: '--',
      engagement: '12', engagementTrend: '--',
      impressions: '800', impressionsTrend: '--',
      retention: '10m', retentionTrend: '--'
    }
  };

  const currentAnalytics = analyticsData[selectedPropertyId as keyof typeof analyticsData] || analyticsData.all;
  
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      title: 'New Commission Earned',
      description: 'Rahul completed property purchase',
      action: '+₹1,500/mo commission',
      timestamp: '2 hours ago',
      status: 'green',
      read: false,
    },
    {
      id: '2',
      title: 'Referral Signup',
      description: 'Priya joined via your link',
      action: 'View profile',
      timestamp: '5 hours ago',
      status: 'blue',
      read: false,
    },
    {
      id: '3',
      title: 'Milestone Achieved',
      description: 'You reached 25 active referrals!',
      action: 'View rewards',
      timestamp: '1 day ago',
      status: 'yellow',
      read: false,
    },
    {
      id: '4',
      title: 'Property Viewing Scheduled',
      description: 'Amit scheduled viewing for tomorrow',
      timestamp: '2 days ago',
      status: 'blue',
      read: true,
    },
    {
      id: '5',
      title: 'Payment Processed',
      description: 'December commission deposited',
      action: '+₹8,500 credited',
      timestamp: '3 days ago',
      status: 'green',
      read: true,
    },
  ]);

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'listings', label: 'My Listings', icon: Building2 },
    { id: 'performance', label: 'Performance', icon: BarChart3 },
    { id: 'growth', label: 'My Growth', icon: TrendingUp },
    { id: 'reports', label: 'Reports', icon: FileBarChart },
    { id: 'plan', label: 'My Plan', icon: CreditCard },
    { id: 'wallet', label: 'My Wallet', icon: Wallet },
    { id: 'verification', label: 'Verification', icon: ShieldCheck },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  // Lock body scroll when sidebar is open
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [sidebarOpen]);

  const handleNavClick = (itemId: string) => {
    setActiveNav(itemId);
    setSidebarOpen(false);
  };

  const handleLogout = () => {
    setShowLogoutConfirm(true);
  };

  const confirmLogout = () => {
    navigate('coworker-entry', { isCoWorker: false });
    setShowLogoutConfirm(false);
    setSidebarOpen(false);
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const referrals = [
    { name: 'A****** K******', date: 'Dec 18, 2024', status: 'Browsing' },
    { name: 'R****** M******', date: 'Dec 15, 2024', status: 'Active' },
    { name: 'S****** P******', date: 'Dec 10, 2024', status: 'Closed' },
  ];

  // Referral link copy function
  const handleCopyLink = async () => {
    const referralLink = 'https://urbanshelter.com/ref/USER123ABC';
    try {
      await navigator.clipboard.writeText(referralLink);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  // WhatsApp share function
  const handleWhatsAppShare = () => {
    const message = encodeURIComponent(
      `🏡 Join Urban Shelter as a Property Seller!\\n\\n✨ List your properties on India's fastest-growing video-first real estate platform\\n\\n📱 Start your FREE trial:\\nhttps://urbanshelter.com/ref/USER123ABC`
    );
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  // QR Code generation
  const handleGenerateQR = () => {
    setShowQRModal(true);
  };

  // Download report function
  const handleDownloadReport = async () => {
    setDownloadingReport(true);
    // Simulate PDF generation delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    setDownloadingReport(false);
    // In real app, this would trigger actual PDF download
    alert('Report downloaded successfully!');
  };

  // Toggle traffic source expansion
  const toggleSource = (sourceId: string) => {
    setExpandedSource(expandedSource === sourceId ? null : sourceId);
  };

  return (
    <IPhoneFrame>
      <div className="h-full flex flex-col bg-white relative overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 pt-12 border-b border-gray-200 bg-white z-10 sticky top-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 -ml-2 active:bg-gray-100 rounded-lg transition-colors"
            style={{ minWidth: '44px', minHeight: '44px' }}
          >
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-medium">Dashboard</h1>
          <div className="w-10 flex justify-end">
            <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden relative border border-gray-100">
               <div className="w-full h-full bg-gray-900 flex items-center justify-center text-white text-xs font-medium">
                 {state.userData.name.charAt(0)}
               </div>
               <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="py-6">
            {activeNav === 'referral-links' ? (
              <div className="px-5">
                <ReferralLinksContent
                  linkCopied={linkCopied}
                  handleCopyLink={handleCopyLink}
                  expandedSource={expandedSource}
                  toggleSource={toggleSource}
                  handleWhatsAppShare={handleWhatsAppShare}
                  handleGenerateQR={handleGenerateQR}
                  handleDownloadReport={handleDownloadReport}
                  downloadingReport={downloadingReport}
                />
              </div>
            ) : activeNav === 'earnings' ? (
              <div className="px-5">
                <EarningsContent
                  availableBalance={availableBalance}
                  pendingAmount={pendingAmount}
                  onWithdraw={() => setShowWithdrawModal(true)}
                  exportingReport={exportingReport}
                  onExportReport={async () => {
                    setExportingReport(true);
                    await new Promise(resolve => setTimeout(resolve, 2000));
                    setExportingReport(false);
                    alert('Report downloaded successfully!');
                  }}
                  dateRange={dateRange}
                  onDateRangeChange={setDateRange}
                  showFilterPanel={showFilterPanel}
                  onToggleFilter={() => setShowFilterPanel(!showFilterPanel)}
                  statusFilter={statusFilter}
                  onStatusFilterChange={setStatusFilter}
                  earningsFilter={earningsFilter}
                  onEarningsFilterChange={setEarningsFilter}
                  sortOption={sortOption}
                  onSortOptionChange={setSortOption}
                  expandedSeller={expandedSeller}
                  onToggleSeller={(id) => setExpandedSeller(expandedSeller === id ? null : id)}
                />
              </div>
            ) : activeNav === 'reports' ? (
              <div className="h-full flex flex-col bg-white animate-fadeIn overflow-y-auto">
                <div className="pb-24">
                  {/* Header Section */}
                  <div className="sticky top-0 bg-white z-20 px-5 pt-6 pb-4 border-b border-gray-100">
                    <div className="flex items-center justify-between mb-1">
                      <h2 className="text-2xl font-serif text-gray-900">Performance Registry</h2>

                    </div>
                    <p className="text-xs text-gray-500 font-light">Real-time residency engagement & momentum tracking</p>
                  </div>

                  {/* Filter Bar */}
                  <div className="px-5 py-6 relative z-30">
                    <div className="bg-white border border-gray-100 rounded-xl p-2 pl-4 pr-2 shadow-sm flex items-center justify-between">
                      <button 
                        onClick={() => setShowFilterPanel(!showFilterPanel)}
                        className="flex flex-col text-left focus:outline-none"
                      >
                        <span className="text-[9px] text-gray-400 uppercase tracking-wide">Registry Period</span>
                        <div className="flex items-center gap-1 text-sm font-medium text-gray-900">
                          {dateRange === 'last-7-days' ? 'Last 7 Days' : 
                           dateRange === 'last-30-days' ? 'Last 30 Days' : 
                           dateRange === 'last-90-days' ? 'Last 90 Days' : 'Year to Date'}
                          <ChevronDown className={`w-3 h-3 text-gray-400 transition-transform ${showFilterPanel ? 'rotate-180' : ''}`} />
                        </div>
                      </button>
                      <button 
                        onClick={() => {
                          const originalText = document.getElementById('refine-text');
                          if (originalText) {
                            originalText.innerText = 'Syncing...';
                            setTimeout(() => {
                              originalText.innerText = 'Refine';
                              setShowFilterPanel(false);
                            }, 1500);
                          }
                        }}
                        className="bg-gray-900 text-white rounded-lg px-4 py-2 text-[10px] font-bold uppercase tracking-widest shadow-md active:scale-[0.98] transition-transform flex items-center justify-center min-w-[70px]"
                      >
                        <span id="refine-text">Refine</span>
                      </button>
                    </div>

                    {showFilterPanel && (
                      <div className="absolute top-20 left-5 w-48 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden animate-fadeIn z-40">
                        {[
                          { id: 'last-7-days', label: 'Last 7 Days' },
                          { id: 'last-30-days', label: 'Last 30 Days' },
                          { id: 'last-90-days', label: 'Last 90 Days' },
                          { id: 'ytd', label: 'Year to Date' }
                        ].map((option) => (
                          <button
                            key={option.id}
                            onClick={() => {
                              setDateRange(option.id);
                              setShowFilterPanel(false);
                            }}
                            className={`w-full text-left px-4 py-3 text-xs font-medium border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors ${
                              dateRange === option.id ? 'bg-gray-50 text-gray-900' : 'text-gray-500'
                            }`}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="text-center mt-2 text-[10px] text-gray-400">Data synchronized: Today, 09:42 AM</div>
                  </div>

                  {/* KPI Cards (Horizontal Scroll) */}
                  <div className="px-5 mb-8">
                    <div className="flex overflow-x-auto gap-3 pb-4 hide-scrollbar snap-x snap-mandatory">
                      {[
                        { title: 'Portfolio Volume', value: '3', sub: 'Active Residences' },
                        { title: 'Audience Pulse', value: '16,816', sub: '2.2% Momentum' },
                        { title: 'Inquiry Volume', value: '232', sub: 'Direct Voice Leads' },
                        { title: 'Instant Engagement', value: '144', sub: 'Pulse Message Leads' }
                      ].map((kpi, i) => (
                        <div key={i} className="min-w-[140px] bg-white border border-gray-100 rounded-xl p-4 shadow-sm snap-center flex flex-col justify-between h-[110px]">
                          <div className="text-[10px] text-gray-400 uppercase tracking-wide">{kpi.title}</div>
                          <div>
                            <div className="text-2xl font-bold text-gray-900 mb-1">{kpi.value}</div>
                            <div className="text-[10px] text-gray-500">{kpi.sub}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Portfolio Overview */}
                  <div className="px-5 mb-8">
                    <div className="mb-4">
                      <h3 className="text-lg font-serif text-gray-900">Portfolio Overview</h3>
                      <p className="text-xs text-gray-500 font-light">Comprehensive Engagement Matrix</p>
                    </div>
                    <div className="space-y-4">
                      {[
                        { 
                          name: 'Luxury Penthouse, Juhu', 
                          tag: 'Top Performer', 
                          status: 'Active', 
                          date: 'Reg: Dec 12, 2024',
                          img: 'https://images.unsplash.com/photo-1676818038224-263ff678a70c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZW50aG91c2UlMjBpbnRlcmlvciUyMG11bWJhaXxlbnwxfHx8fDE3NjgzMjQyNTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
                          stats: { pulse: 842, voice: 42, connect: 18, total: '902 (Top 5%)' }
                        },
                        { 
                          name: '4BHK Villa, Bandra West', 
                          tag: 'This Week', 
                          status: 'Active', 
                          date: 'Reg: Jan 05, 2025',
                          img: 'https://images.unsplash.com/photo-1632312384657-68bda3b30cd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB2aWxsYSUyMGV4dGVyaW9yJTIwbXVtYmFpfGVufDF8fHx8MTc2ODMyNDI1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
                          stats: { pulse: 312, voice: 15, connect: 8, total: '335 (Avg)' }
                        },
                        { 
                          name: 'Modern Loft, Lower Parel', 
                          tag: 'Low Engagement', 
                          status: 'Paused', 
                          date: 'Reg: Nov 20, 2024',
                          img: 'https://images.unsplash.com/photo-1676818038224-263ff678a70c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsb2Z0JTIwYXBhcnRtZW50JTIwaW50ZXJpb3IlMjBtdW1iYWl8ZW58MXx8fHwxNzY4MzI0MjU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
                          stats: { pulse: 45, voice: 2, connect: 0, total: '47 (Low)' }
                        },
                        { 
                          name: 'Beachfront Apt, Versova', 
                          tag: 'Rising Star', 
                          status: 'Active', 
                          date: 'Reg: Jan 10, 2025',
                          img: 'https://images.unsplash.com/photo-1670071644171-ff518ec7047b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaGZyb250JTIwYXBhcnRtZW50JTIwdmlldyUyMG11bWJhaXxlbnwxfHx8fDE3NjgzMjQyNTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
                          stats: { pulse: 156, voice: 12, connect: 6, total: '174 (+12%)' }
                        }
                      ].map((prop, i) => (
                        <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                          <div className="h-40 bg-gray-200 relative">
                            <img src={prop.img} alt={prop.name} className="w-full h-full object-cover" />
                            <div className="absolute top-3 left-3">
                              <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                                prop.status === 'Active' ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'
                              }`}>
                                {prop.status}
                              </span>
                            </div>
                          </div>
                          <div className="p-4">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h4 className="font-bold text-gray-900 text-sm mb-1">{prop.name}</h4>
                                <div className="flex items-center gap-2">
                                  <span className="text-[10px] px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded">{prop.tag}</span>
                                  <span className="text-[10px] text-gray-400">{prop.date}</span>
                                </div>
                              </div>
                              <button 
                                onClick={() => setExpandedSeller(prop.name)}
                                className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                              >
                                <Download className="w-4 h-4" />
                              </button>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-x-4 gap-y-3 pt-3 border-t border-gray-50">
                              <button 
                                onClick={() => setExpandedSeller(prop.name)}
                                className="text-left group"
                              >
                                <div className="text-[9px] text-gray-400 uppercase tracking-wide mb-0.5 group-hover:text-green-600 transition-colors">Pulse</div>
                                <div className="text-xs font-semibold text-gray-900">{prop.stats.pulse}</div>
                              </button>
                              <button 
                                onClick={() => setExpandedSeller(prop.name)}
                                className="text-left group"
                              >
                                <div className="text-[9px] text-gray-400 uppercase tracking-wide mb-0.5 group-hover:text-green-600 transition-colors">Voice</div>
                                <div className="text-xs font-semibold text-gray-900">{prop.stats.voice}</div>
                              </button>
                              <button 
                                onClick={() => setExpandedSeller(prop.name)}
                                className="text-left group"
                              >
                                <div className="text-[9px] text-gray-400 uppercase tracking-wide mb-0.5 group-hover:text-green-600 transition-colors">Connect</div>
                                <div className="text-xs font-semibold text-gray-900">{prop.stats.connect}</div>
                              </button>
                              <button 
                                onClick={() => setExpandedSeller(prop.name)}
                                className="text-left group"
                              >
                                <div className="text-[9px] text-gray-400 uppercase tracking-wide mb-0.5 group-hover:text-green-600 transition-colors">Total</div>
                                <div className="text-xs font-semibold text-green-600">{prop.stats.total}</div>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Unified Engagement Ledger Modal */}
                    {expandedSeller && !expandedSeller.startsWith('tier-') && (
                      <div className="absolute inset-0 z-[60] bg-gray-50 overflow-y-auto animate-in slide-in-from-bottom-5 duration-300">
                         {/* Header Section (Mobile Sticky) */}
                         <div className="sticky top-0 bg-white z-10 border-b border-gray-100 px-5 py-4 flex items-center justify-between shadow-sm">
                            <button 
                              onClick={() => setExpandedSeller(null)}
                              className="p-1 -ml-1 text-gray-900 active:opacity-60 transition-opacity"
                            >
                              <ArrowRight className="w-6 h-6 rotate-180" />
                            </button>
                            <div className="text-center">
                              <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide">Unified Engagement Ledger</h2>
                              <p className="text-[10px] text-gray-400 font-medium mt-0.5">{expandedSeller}</p>
                            </div>
                            <button 
                              onClick={() => setExpandedSeller(null)}
                              className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-gray-100 active:scale-95 transition-all"
                            >
                              <X className="w-5 h-5" />
                            </button>
                         </div>

                         {/* Metrics Summary */}
                         <div className="px-5 py-6">
                            <div className="grid grid-cols-3 gap-3">
                               <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between h-24">
                                  <div className="text-[9px] text-gray-400 uppercase tracking-wide leading-tight">Aggregate Momentum Index</div>
                                  <div className="text-2xl font-bold text-gray-900">109</div>
                               </div>
                               <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between h-24">
                                  <div className="text-[9px] text-gray-400 uppercase tracking-wide leading-tight">Voice</div>
                                  <div className="text-2xl font-bold text-gray-900">67</div>
                               </div>
                               <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between h-24">
                                  <div className="text-[9px] text-gray-400 uppercase tracking-wide leading-tight">Pulse</div>
                                  <div className="text-2xl font-bold text-gray-900">42</div>
                               </div>
                            </div>
                         </div>

                         {/* Engagement List (Cards) */}
                         <div className="px-5 pb-10 space-y-4">
                            {[
                              { type: 'CALL', name: 'Rahul Sharma', number: '+91 7736056645', date: '13 JAN 2026', time: '1:30 PM', brief: 'Duration: 7 min 18 sec', status: 'ANSWERED', statusColor: 'black' },
                              { type: 'CALL', name: 'Priya Patel', number: '+91 5000229604', date: '13 JAN 2026', time: '10:47 AM', brief: 'Duration: 8 min 47 sec', status: 'MISSED', statusColor: 'gray' },
                              { type: 'CALL', name: 'Rohan Joshi', number: '+91 9232558889', date: '13 JAN 2026', time: '1:04 PM', brief: 'Duration: 10 min 14 sec', status: 'ANSWERED', statusColor: 'black' },
                              { type: 'CALL', name: 'Rohan Joshi', number: '+91 7986337376', date: '12 JAN 2026', time: '11:25 AM', brief: 'Duration: 5 min 40 sec', status: 'ANSWERED', statusColor: 'black' },
                              { type: 'WHATSAPP', name: 'Pooja Kapoor', number: '+91 9026163214', date: '12 JAN 2026', time: '12:19 AM', brief: '"Need more details"', status: 'REPLIED', statusColor: 'black' },
                              { type: 'WHATSAPP', name: 'Manish Jain', number: '+91 9480426347', date: '12 JAN 2026', time: '7:46 PM', brief: '"What about..."', status: 'PENDING', statusColor: 'gray' }
                            ].map((row, idx) => (
                               <div key={idx} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                                  {/* Top Row: Channel Badge & Status */}
                                  <div className="flex justify-between items-center mb-4">
                                     <div className={`px-2 py-1 rounded text-[9px] font-bold uppercase tracking-wide ${
                                        row.type === 'WHATSAPP' ? 'bg-green-500 text-white' : 'bg-[#0f172a] text-white'
                                     }`}>
                                        {row.type}
                                     </div>
                                     <div className={`px-2 py-1 rounded-full text-[9px] font-bold uppercase tracking-wide ${
                                        row.statusColor === 'black' 
                                          ? 'bg-gray-100 text-[#0f172a]' 
                                          : 'bg-gray-50 text-gray-400'
                                     }`}>
                                        {row.status}
                                     </div>
                                  </div>

                                  {/* Middle Section: Details */}
                                  <div className="mb-4">
                                     <div className="flex justify-between items-start mb-1">
                                        <div className="font-bold text-sm text-gray-900">{row.name}</div>
                                        <div className="text-[10px] text-gray-400 font-medium">{row.date}</div>
                                     </div>
                                     <div className="flex justify-between items-start">
                                        <div className="text-xs text-gray-500 font-mono">{row.number}</div>
                                        <div className="text-[10px] text-gray-400 font-medium">{row.time}</div>
                                     </div>
                                  </div>

                                  {/* Bottom Section: Brief */}
                                  <div className="pt-3 border-t border-gray-50">
                                     <div className="text-xs text-gray-400 font-light italic">
                                        {row.brief}
                                     </div>
                                  </div>
                               </div>
                            ))}
                         </div>
                      </div>
                    )}
                  </div>

                  {/* Summary Cards */}
                  <div className="px-5 mb-8 space-y-3">
                    <div className="bg-white border border-gray-100 rounded-xl p-4 flex items-center justify-between shadow-sm">
                      <div>
                        <div className="text-[10px] text-gray-400 uppercase tracking-wide mb-1">Residency Momentum</div>
                        <div className="text-lg font-bold text-gray-900">8 / 10 Live</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-bold text-green-600">80%</div>
                        <div className="text-[9px] text-gray-400">Market Presence</div>
                      </div>
                    </div>
                    <div className="bg-white border border-gray-100 rounded-xl p-4 flex items-center justify-between shadow-sm">
                      <div>
                        <div className="text-[10px] text-gray-400 uppercase tracking-wide mb-1">Registry Stasis</div>
                        <div className="text-lg font-bold text-gray-900">2 Archived</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-bold text-gray-500">Action</div>
                        <div className="text-[9px] text-gray-400">Requiring Reactivation</div>
                      </div>
                    </div>
                    <div className="bg-white border border-gray-100 rounded-xl p-4 flex items-center justify-between shadow-sm">
                      <div>
                        <div className="text-[10px] text-gray-400 uppercase tracking-wide mb-1">Peak Intelligence</div>
                        <div className="text-lg font-bold text-gray-900">Elite Performer</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-bold text-green-600">88</div>
                        <div className="text-[9px] text-gray-400">Avg Engagement</div>
                      </div>
                    </div>
                  </div>

                  {/* Intelligence Brief */}
                  <div className="px-5 mb-12">
                    <div className="bg-[#0A1A2F] text-white rounded-2xl p-6 shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                      <div className="relative z-10">
                        <div className="mb-4">
                          <h3 className="text-lg font-serif mb-1">Intelligence Brief</h3>
                          <p className="text-[10px] text-gray-400 uppercase tracking-widest">Confidential Analysis</p>
                        </div>
                        <ul className="space-y-3">
                          <li className="flex gap-3 text-xs leading-relaxed text-gray-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5 shrink-0"></span>
                            <span><span className="text-white font-medium">Luxury Penthouse, Juhu</span> represents your peak momentum with <span className="text-green-400">109 leads</span>, exceeding platform benchmark by 2.1%</span>
                          </li>
                          <li className="flex gap-3 text-xs leading-relaxed text-gray-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5 shrink-0"></span>
                            <span>Instant engagement (144) accounts for <span className="text-green-400">38%</span> of momentum</span>
                          </li>
                          <li className="flex gap-3 text-xs leading-relaxed text-gray-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0"></span>
                            <span>2 residences currently underperform. Recommend <span className="text-white font-medium">cinematic content refresh</span></span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            ) : activeNav === 'listings' ? (
              <div className="h-full flex flex-col bg-gray-50/50 animate-fadeIn overflow-y-auto">
                {/* Header (App Bar) - Mobile Optimized */}


                <div className="pb-24">
                  
                  {/* Page Intro */}
                  <div className="px-4 mt-6 mb-8 flex items-end justify-between">
                    <div>
                      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">The Collection</div>
                      <h2 className="text-3xl font-serif text-gray-900 mb-1">My Residencies</h2>
                      <p className="text-sm text-gray-500 font-light">Manage your exclusive portfolio</p>
                    </div>
                    <button className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center text-white shadow-lg active:scale-95 transition-transform mb-2">
                      <Plus className="w-6 h-6" />
                    </button>
                  </div>

                  {/* Stats Overview (Horizontal Scroll) */}
                  <div className="mb-8">
                    <div className="flex overflow-x-auto gap-3 px-4 pb-4 snap-x snap-mandatory hide-scrollbar">
                      {[
                        { label: 'Total Items', value: '12', trend: '+2' },
                        { label: 'Active Now', value: '8', trend: 'Stable' },
                        { label: 'Total Reach', value: '14.2k', trend: '+12%' },
                        { label: 'Direct Leads', value: '142', trend: '+5' }
                      ].map((stat, i) => (
                        <div key={i} className="min-w-[140px] snap-center bg-white p-4 rounded-xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col justify-between h-[100px]">
                           <div>
                              <div className="text-[10px] text-gray-400 uppercase tracking-wide mb-1">{stat.label}</div>
                              <div className="text-2xl font-light text-gray-900">{stat.value}</div>
                           </div>
                           <div className="text-[10px] font-medium text-green-600 bg-green-50 self-start px-2 py-0.5 rounded-full">
                             {stat.trend}
                           </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Property Cards */}
                  <div className="space-y-8 px-4">
                     {[1, 2, 3].map((item, idx) => (
                       <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                          {/* Image Header */}
                          <div className="relative aspect-video bg-gray-200">
                             <img 
                               src={idx === 0 ? "https://images.unsplash.com/photo-1600596542815-2a4d04774c13?auto=format&fit=crop&w=800&q=80" : 
                                    idx === 1 ? "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80" :
                                    "https://images.unsplash.com/photo-1600566753086-00f18cf27f43?auto=format&fit=crop&w=800&q=80"}
                               className="w-full h-full object-cover"
                               alt="Property" 
                             />
                             <div className="absolute top-4 left-4 flex gap-2">
                               <div className="bg-white/95 backdrop-blur px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-widest shadow-sm">
                                 {idx === 0 ? 'Active' : idx === 1 ? 'Featured' : 'Draft'}
                               </div>
                             </div>
                          </div>

                          {/* Content */}
                          <div className="p-4">
                             {/* Title & Price */}
                             <div className="mb-4">
                                <h3 className="text-lg font-medium text-gray-900 leading-tight mb-1">
                                  {idx === 0 ? 'The Oberoi Sky City' : idx === 1 ? 'Rustomjee Crown' : 'Lodha World One'}
                                </h3>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center text-gray-500 gap-1 text-xs">
                                    <MapPin className="w-3 h-3" />
                                    <span>Borivali East, Mumbai</span>
                                  </div>
                                  <div className="text-base font-semibold text-gray-900">
                                    ₹{idx === 0 ? '3.45' : idx === 1 ? '5.20' : '8.50'} Cr
                                  </div>
                                </div>
                             </div>

                             {/* Details Grid (2x2) */}
                             <div className="grid grid-cols-2 gap-x-4 gap-y-3 mb-5 border-t border-gray-100 pt-4">
                                <div className="flex justify-between items-center">
                                  <span className="text-[10px] text-gray-400 uppercase tracking-wide">Type</span>
                                  <span className="text-xs font-medium text-gray-900">Apartment</span>
                                </div>
                                <div className="flex justify-between items-center">
                                  <span className="text-[10px] text-gray-400 uppercase tracking-wide">Beds</span>
                                  <span className="text-xs font-medium text-gray-900">3 BHK</span>
                                </div>
                                <div className="flex justify-between items-center">
                                  <span className="text-[10px] text-gray-400 uppercase tracking-wide">Baths</span>
                                  <span className="text-xs font-medium text-gray-900">3 Baths</span>
                                </div>
                                <div className="flex justify-between items-center">
                                  <span className="text-[10px] text-gray-400 uppercase tracking-wide">Area</span>
                                  <span className="text-xs font-medium text-gray-900">1,800 sq.ft</span>
                                </div>
                             </div>

                             {/* Engagement Row */}
                             <div className="flex items-center gap-6 mb-5 px-1">
                               <div>
                                 <div className="text-[10px] text-gray-400 uppercase tracking-wide mb-0.5">Reach</div>
                                 <div className="text-xs font-semibold text-gray-900 flex items-center gap-1">
                                   <Eye className="w-3 h-3 text-gray-400" /> 12.4k
                                 </div>
                               </div>
                               <div>
                                 <div className="text-[10px] text-gray-400 uppercase tracking-wide mb-0.5">Leads</div>
                                 <div className="text-xs font-semibold text-gray-900 flex items-center gap-1">
                                   <Users className="w-3 h-3 text-gray-400" /> 42
                                 </div>
                               </div>
                               <div>
                                 <div className="text-[10px] text-gray-400 uppercase tracking-wide mb-0.5">Listed</div>
                                 <div className="text-xs font-semibold text-gray-900">2d ago</div>
                               </div>
                             </div>

                             {/* Actions */}
                             <div className="space-y-3">
                                <button className="w-full h-12 bg-gray-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors flex items-center justify-center">
                                   Edit Suite
                                </button>
                                <div className="grid grid-cols-2 gap-3">
                                  <button className="h-12 bg-gray-50 text-gray-900 rounded-xl text-xs font-bold uppercase tracking-wide hover:bg-gray-100 transition-colors flex items-center justify-center border border-gray-100">
                                     Shadow Mode
                                  </button>
                                  <button className="h-12 bg-white text-red-600 rounded-xl text-xs font-bold uppercase tracking-wide hover:bg-red-50 transition-colors flex items-center justify-center border border-gray-200">
                                     Release
                                  </button>
                                </div>
                             </div>
                          </div>
                       </div>
                     ))}
                  </div>
                </div>
              </div>
            ) : activeNav === 'performance' ? (
              <div className="h-full flex flex-col bg-white animate-fadeIn overflow-y-auto">
                <div className="pb-24">
                  {/* Page Header */}
                  <div className="px-4 mt-6 mb-8">
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">The Journey</div>
                    <h2 className="text-3xl font-serif text-gray-900 mb-1">Intelligence<br/>Dashboard</h2>
                    <p className="text-sm text-gray-500 font-light mb-4">Unlock the power of your data</p>
                    <div className="flex items-center gap-2">
                      <div className="bg-gray-900 text-white text-[10px] font-bold px-2 py-1 rounded">Tier 1 Unlocked</div>
                      <span className="text-[10px] text-gray-400 uppercase tracking-wide">1 of 10 Levels</span>
                    </div>
                  </div>

                  {/* Access Progress (10 Levels) */}
                  <div className="mb-8 pl-4">
                     <div className="flex items-center justify-between pr-4 mb-4">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Growth Path</span>
                        <div className="flex items-center gap-1">
                           <span className="text-[10px] font-bold text-gray-900">Level 01</span>
                           <span className="text-[10px] font-medium text-gray-400">/ 10</span>
                        </div>
                     </div>
                     
                     <div className="relative">
                        {/* Fixed Rail Line */}
                        <div className="absolute top-[20px] left-0 right-0 h-[1px] bg-gray-100 -z-10"></div>
                        
                        <div className="flex overflow-x-auto gap-4 pr-4 pb-6 hide-scrollbar items-center">
                          {[...Array(10)].map((_, i) => (
                             <button key={i} className={`relative shrink-0 transition-transform active:scale-95 ${i === 0 ? 'z-10' : 'z-0'}`}>
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold border transition-all ${
                                   i === 0 
                                     ? 'bg-gray-900 text-white border-gray-900 shadow-lg scale-110' 
                                     : 'bg-white text-gray-300 border-gray-100'
                                }`}>
                                   {i > 0 ? <Lock className="w-3.5 h-3.5" /> : '01'}
                                </div>
                                {i === 0 && (
                                   <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[9px] font-bold text-gray-900 uppercase tracking-wide whitespace-nowrap">
                                      Active
                                   </div>
                                )}
                             </button>
                          ))}
                        </div>
                     </div>
                  </div>

                  {/* Registry Selection */}
                  <div className="mb-8 pl-4">
                     <div className="mb-3 pr-4">
                        <h3 className="text-sm font-medium text-gray-900">Registry Selection</h3>
                        <p className="text-xs text-gray-500">Select a residency to begin analysis</p>
                     </div>
                     <div className="flex overflow-x-auto gap-3 pr-4 pb-2 hide-scrollbar">
                        <button 
                           onClick={() => setSelectedPropertyId('all')}
                           className={`min-w-[140px] p-3 rounded-xl shadow-md border text-left relative overflow-hidden group transition-all ${
                              selectedPropertyId === 'all' 
                              ? 'bg-gray-900 text-white border-gray-900 ring-2 ring-offset-2 ring-gray-900' 
                              : 'bg-white text-gray-900 border-gray-100 hover:border-gray-300'
                           }`}
                        >
                           <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                              <Building2 className="w-12 h-12" />
                           </div>
                           <div className={`text-[10px] font-medium uppercase tracking-wide mb-1 ${selectedPropertyId === 'all' ? 'opacity-70' : 'text-gray-400'}`}>Combined</div>
                           <div className="font-medium text-sm">All Properties</div>
                           <div className={`mt-4 flex items-center gap-1 text-[10px] font-medium ${selectedPropertyId === 'all' ? 'text-green-400' : 'text-green-600'}`}>
                              <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                              Live Indexing
                           </div>
                        </button>
                        
                        {[
                          { id: 'prop1', name: 'Oberoi Sky', status: 'Active' },
                          { id: 'prop2', name: 'Rustomjee', status: 'Active' },
                          { id: 'prop3', name: 'Lodha World', status: 'Draft' }
                        ].map((prop, i) => (
                           <button 
                              key={i} 
                              onClick={() => setSelectedPropertyId(prop.id)}
                              className={`min-w-[140px] p-3 rounded-xl shadow-sm border text-left transition-all ${
                                 selectedPropertyId === prop.id 
                                 ? 'bg-gray-900 text-white border-gray-900 ring-2 ring-offset-2 ring-gray-900' 
                                 : 'bg-white text-gray-900 border-gray-100 hover:border-gray-300'
                              }`}
                           >
                              <div className={`text-[10px] uppercase tracking-wide mb-1 ${selectedPropertyId === prop.id ? 'opacity-70' : 'text-gray-400'}`}>Residency</div>
                              <div className="font-medium text-sm truncate">{prop.name}</div>
                              <div className={`mt-4 flex items-center gap-1 text-[10px] font-medium ${selectedPropertyId === prop.id ? 'text-gray-300' : 'text-gray-500'}`}>
                                 <div className={`w-1.5 h-1.5 rounded-full ${prop.status === 'Active' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                 {prop.status}
                              </div>
                           </button>
                        ))}
                     </div>
                  </div>

                  {/* Active Level Detail (Level 01) */}
                  <div className="px-4 mb-8">
                     <div className="bg-gray-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden mb-6">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>
                        
                        <div className="relative z-10">
                           <div className="flex justify-between items-start mb-6">
                              <div>
                                 <div className="text-4xl font-light text-white/20 mb-1">01</div>
                                 <h3 className="text-xl font-medium">Basic Analytics</h3>
                                 <p className="text-xs text-gray-400 mt-1">Foundation metrics for your portfolio</p>
                              </div>
                              <div className="bg-white/10 backdrop-blur px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-widest border border-white/10">
                                 Active Access
                              </div>
                           </div>

                           {/* Metrics Grid */}
                           <div className="grid grid-cols-2 gap-4">
                              <div className="bg-white/5 rounded-xl p-4 border border-white/5 backdrop-blur-sm">
                                 <div className="flex items-start justify-between mb-2">
                                    <Eye className="w-4 h-4 text-gray-400" />
                                    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${currentAnalytics.reachTrend.startsWith('+') ? 'text-green-400 bg-green-400/10' : 'text-gray-400 bg-white/5'}`}>
                                      {currentAnalytics.reachTrend}
                                    </span>
                                 </div>
                                 <div className="text-2xl font-light">
                                   {currentAnalytics.reach === '14.2k' ? '14,205' : currentAnalytics.reach}
                                 </div>
                                 <div className="text-[10px] text-gray-400 mt-1">Residency Reach</div>
                              </div>
                              
                              <div className="bg-white/5 rounded-xl p-4 border border-white/5 backdrop-blur-sm">
                                 <div className="flex items-start justify-between mb-2">
                                    <Users className="w-4 h-4 text-gray-400" />
                                    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${currentAnalytics.engagementTrend.startsWith('+') ? 'text-green-400 bg-green-400/10' : 'text-gray-400 bg-white/5'}`}>
                                      {currentAnalytics.engagementTrend}
                                    </span>
                                 </div>
                                 <div className="text-2xl font-light">{currentAnalytics.engagement}</div>
                                 <div className="text-[10px] text-gray-400 mt-1">Buyer Engagement</div>
                              </div>

                              <div className="bg-white/5 rounded-xl p-4 border border-white/5 backdrop-blur-sm">
                                 <div className="flex items-start justify-between mb-2">
                                    <Activity className="w-4 h-4 text-gray-400" />
                                    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${currentAnalytics.impressionsTrend.startsWith('+') ? 'text-green-400 bg-green-400/10' : 'text-gray-400 bg-white/5'}`}>
                                      {currentAnalytics.impressionsTrend}
                                    </span>
                                 </div>
                                 <div className="text-2xl font-light">
                                   {currentAnalytics.impressions === '42k' ? '42,150' : currentAnalytics.impressions}
                                 </div>
                                 <div className="text-[10px] text-gray-400 mt-1">Registry Impr.</div>
                              </div>

                              <div className="bg-white/5 rounded-xl p-4 border border-white/5 backdrop-blur-sm">
                                 <div className="flex items-start justify-between mb-2">
                                    <Clock className="w-4 h-4 text-gray-400" />
                                    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${currentAnalytics.retentionTrend.startsWith('+') ? 'text-green-400 bg-green-400/10' : 'text-gray-400 bg-white/5'}`}>
                                      {currentAnalytics.retentionTrend}
                                    </span>
                                 </div>
                                 <div className="text-2xl font-light">
                                   {currentAnalytics.retention === '4.5m' ? '4m 12s' : currentAnalytics.retention}
                                 </div>
                                 <div className="text-[10px] text-gray-400 mt-1">Avg. View Time</div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Locked Levels (2-10) */}
                  <div className="px-4 space-y-8">
                     {[
                        { 
                          level: '02', 
                          title: 'Location Insights', 
                          desc: 'Deep dive into micro-market trends', 
                          yield: '2.4x',
                          features: ['Top Search Locations', 'Geographic Distribution', 'City-wise Interest', 'Regional Trends']
                        },
                        { 
                          level: '03', 
                          title: 'Category Analytics', 
                          desc: 'Compare against similar luxury tiers', 
                          yield: '3.1x',
                          features: ['Property Type Preferences', 'Price Range Analysis', 'Bedroom Configuration', 'Amenity Popularity']
                        },
                        { 
                          level: '04', 
                          title: 'Buyer Demographics', 
                          desc: 'Unlock detailed buyer profiles', 
                          yield: '4.5x',
                          features: ['Age Distribution', 'Income Brackets', 'Family Size', 'Profession Insights']
                        },
                        { 
                          level: '05', 
                          title: 'Time-based Patterns', 
                          desc: 'Optimize your posting schedule', 
                          yield: '5.2x',
                          features: ['Peak Search Hours', 'Day-wise Activity', 'Seasonal Trends', 'Monthly Patterns']
                        },
                        { 
                          level: '06', 
                          title: 'Competitive Analysis', 
                          desc: 'Benchmark against top performers', 
                          yield: '6.0x',
                          features: ['Market Positioning', 'Price Competitiveness', 'Feature Comparison', 'Listing Quality Score']
                        },
                        { 
                          level: '07', 
                          title: 'Price Sensitivity', 
                          desc: 'Understand value perception', 
                          yield: '6.8x',
                          features: ['Price Point Analysis', 'Budget Distribution', 'Price Elasticity', 'Value Perception']
                        },
                        { 
                          level: '08', 
                          title: 'Conversion Funnels', 
                          desc: 'Track user journey & drop-offs', 
                          yield: '7.5x',
                          features: ['User Journey Mapping', 'Drop-off Points', 'Conversion Rates', 'Engagement Depth']
                        },
                        { 
                          level: '09', 
                          title: 'Predictive Analytics', 
                          desc: 'Forecast demand and sales', 
                          yield: '8.2x',
                          features: ['Demand Forecasting', 'Price Predictions', 'Market Trend Analysis', 'Sales Probability']
                        },
                        { 
                          level: '10', 
                          title: 'Advanced AI Insights', 
                          desc: 'Automated optimization & reports', 
                          yield: '9.5x',
                          features: ['AI Recommendations', 'Behavioral Heatmaps', 'Smart Optimization', 'Custom Reports']
                        }
                     ].map((item, idx, arr) => (
                        <div key={idx} className="relative">
                           {/* Connector Line */}
                           {idx < arr.length - 1 && <div className="absolute left-[19px] top-[40px] bottom-[-32px] w-[1px] bg-gray-100"></div>}
                           
                           <div className="flex items-start gap-4">
                              <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100 shrink-0 relative z-10">
                                 <Lock className="w-4 h-4 text-gray-400" />
                              </div>
                              <div className="flex-1">
                                 <div className="flex items-center justify-between mb-1">
                                    <h3 className="text-base font-medium text-gray-900">{item.title}</h3>
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest border border-gray-200 px-2 py-0.5 rounded">Tier {item.level} Restricted</span>
                                 </div>
                                 <p className="text-xs text-gray-500 mb-4">{item.desc}</p>
                                 
                                 <div className="bg-[#1a1a1a] rounded-xl p-5 text-white relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-black"></div>
                                    <div className="relative z-10">
                                       <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Intelligence Preview</div>
                                       <h4 className="text-lg font-light mb-3">Calibrate Your Collection</h4>
                                       
                                       <div className="grid grid-cols-2 gap-x-2 gap-y-1 mb-4">
                                         {item.features.map((feature, fIdx) => (
                                            <div key={fIdx} className="text-xs text-gray-400 flex items-center gap-2">
                                               <div className="w-1 h-1 rounded-full bg-gray-500 shrink-0"></div>
                                               <span className="truncate">{feature}</span>
                                            </div>
                                         ))}
                                       </div>

                                       <div className="flex items-center gap-4 mb-4 pt-3 border-t border-white/10">
                                          <div>
                                             <div className="text-[9px] text-gray-500 uppercase">Reach Boost</div>
                                             <div className="text-sm font-medium text-white">{item.yield}</div>
                                          </div>
                                          <div>
                                             <div className="text-[9px] text-gray-500 uppercase">Efficiency</div>
                                             <div className="text-sm font-medium text-white">38%</div>
                                          </div>
                                          <div>
                                             <div className="text-[9px] text-gray-500 uppercase">Yield Inc.</div>
                                             <div className="text-sm font-medium text-white">₹42K</div>
                                          </div>
                                       </div>

                                       <button className="w-full bg-white text-black py-3 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors active:scale-[0.98]">
                                          Index Tier {item.level} Intelligence
                                       </button>
                                       <div className="text-[9px] text-center text-gray-500 mt-2">Elevate your residency collection registry</div>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </div>
                     ))}
                  </div>
                </div>
              </div>
            ) : activeNav === 'growth' ? (
              <div className="h-full flex flex-col bg-white animate-fadeIn overflow-y-auto">
                <div className="pb-24">
                  {/* Page Header */}
                  <div className="px-5 pt-8 mb-6">
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">The Ascent</div>
                    <h2 className="text-3xl font-serif text-gray-900 mb-1">Registry Tiers</h2>
                    <p className="text-sm text-gray-500 font-light">Elevate your residency collection through platform momentum</p>
                  </div>

                  {/* Active Tier Summary Card */}
                  <div className="px-5 mb-8">
                    <div className="bg-gray-900 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden">
                       <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>
                       
                       <div className="relative z-10 flex flex-col gap-6">
                          <div className="flex justify-between items-start">
                             <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/10">
                                   <ShieldCheck className="w-6 h-6 text-green-400" />
                                </div>
                                <div>
                                   <div className="text-[10px] font-bold text-green-400 uppercase tracking-widest mb-1">Active Tier</div>
                                   <h3 className="text-xl font-serif">Tier 1 – Starter</h3>
                                   <p className="text-xs text-gray-400 mt-0.5">Established Residency Partner</p>
                                </div>
                             </div>
                             <div className="text-right">
                                <div className="text-2xl font-light">7,500</div>
                                <div className="text-[9px] font-medium text-gray-400 uppercase tracking-wider">Momentum Index</div>
                             </div>
                          </div>

                          <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                             <div className="flex justify-between text-[10px] font-medium text-gray-300 mb-2">
                                <span>Journey to Tier 2</span>
                                <span>7,500 / 15,000</span>
                             </div>
                             <div className="w-full h-1.5 bg-gray-700 rounded-full overflow-hidden mb-2">
                                <div className="h-full bg-green-400 w-1/2 rounded-full"></div>
                             </div>
                             <div className="text-[10px] text-gray-500 text-center">7,500 points remaining to unlock Explorer</div>
                          </div>
                       </div>
                    </div>
                  </div>

                  {/* Tier Cards - Accordion */}
                  <div className="px-5 space-y-3 mb-10">
                    {[
                      {
                        id: 1,
                        name: "Starter",
                        tenure: "0 Months",
                        threshold: "₹0",
                        intelligence: "Basic Analytics",
                        active: true,
                        perks: ["Standard listing visibility", "Basic property showcase", "Email support within 48 hours"],
                        pulse: ["Total views tracking", "Click-through rate", "Impression counter", "Engagement metrics", "Property-wise analytics selector"]
                      },
                      {
                        id: 2,
                        name: "Explorer",
                        tenure: "1 Month Active",
                        threshold: "₹15,000",
                        intelligence: "Location Insights",
                        perks: ["+20% listing visibility boost", "Priority in location searches", "Email & chat support"],
                        pulse: ["Top search locations", "Geographic distribution maps", "City-wise interest analytics", "Regional trends", "2.4x more targeted reach"]
                      },
                      {
                        id: 3,
                        name: "Professional",
                        tenure: "3 Months Active",
                        threshold: "₹35,000",
                        intelligence: "Category & Property Intelligence",
                        perks: ["+35% accuracy in buyer matching", "Featured in category searches", "Priority email & chat support", "Property comparison advantage"],
                        pulse: ["Property type preferences", "Price range analysis", "Bedroom configuration trends", "Amenity popularity insights", "56% faster listing sales"]
                      },
                      {
                        id: 4,
                        name: "Expert",
                        tenure: "6 Months Active",
                        threshold: "₹60,000",
                        intelligence: "Buyer Demographics Intelligence",
                        perks: ["+50% qualified inquiry calls", "VIP badge on all listings", "Priority customer support 24/7", "Verified seller status"],
                        pulse: ["Age distribution analytics", "Income brackets", "Family size patterns", "Profession insights", "4.1x inquiry quality boost"]
                      },
                      {
                        id: 5,
                        name: "Master",
                        tenure: "9 Months Active",
                        threshold: "₹90,000",
                        intelligence: "Time-Based Optimization",
                        perks: ["+75% engagement boost", "Prime time slot visibility", "Seasonal campaign priority", "Weekly performance reports"],
                        pulse: ["Peak search hours", "Day-wise activity", "Seasonal trends", "Monthly patterns", "3.7x more engagement"]
                      },
                      {
                        id: 6,
                        name: "Elite",
                        tenure: "12 Months Active",
                        threshold: "₹1,25,000",
                        intelligence: "Competitive Market Analysis",
                        perks: ["360° marketing package", "Homepage carousel feature", "Social media promotion", "Professional photography support"],
                        pulse: ["Market positioning", "Price competitiveness tracking", "Feature comparison tools", "Listing quality score", "2.8x competitive edge"]
                      },
                      {
                        id: 7,
                        name: "Champion",
                        tenure: "15 Months Active",
                        threshold: "₹1,75,000",
                        intelligence: "Price Intelligence & Elasticity",
                        perks: ["Homepage video (30 sec)", "+2.5x conversion rate", "Premium video production", "Priority placement in search"],
                        pulse: ["Price point analysis", "Budget distribution insights", "Price elasticity calculations", "Value perception analytics", "34% better pricing accuracy"]
                      },
                      {
                        id: 8,
                        name: "Legend",
                        tenure: "18 Months Active",
                        threshold: "₹2,50,000",
                        intelligence: "Conversion Funnel Mastery",
                        perks: ["Dedicated account manager", "Featured in all searches", "Custom landing pages", "Premium listing badges"],
                        pulse: ["User journey mapping", "Drop-off identification", "Conversion tracking", "Engagement depth analysis", "5.2x higher conversions"]
                      },
                      {
                        id: 9,
                        name: "Icon",
                        tenure: "24 Months Active",
                        threshold: "₹3,50,000",
                        intelligence: "Predictive AI Analytics",
                        perks: ["Premium buyer network access", "Top 10 homepage guarantee", "Exclusive showcases", "White-glove concierge service"],
                        pulse: ["Demand forecasting AI", "Price predictions", "Market trend analysis", "Sales probability calculator", "87% forecast accuracy"]
                      },
                      {
                        id: 10,
                        name: "Platinum Elite",
                        tenure: "30 Months Active",
                        threshold: "₹5,00,000",
                        intelligence: "Advanced AI Insights & Custom Reports",
                        perks: ["Permanent homepage hero position", "Personal marketing consultant", "Exclusive buyer events", "VIP networking opportunities"],
                        pulse: ["AI recommendations engine", "Behavioral heatmaps", "Smart optimization tools", "White-label custom reports", "6.3x AI-driven performance"]
                      }
                    ].map((tier) => {
                       const isExpanded = expandedSeller === `tier-${tier.id}` || (tier.id === 1 && expandedSeller === null);
                       return (
                         <div 
                           key={tier.id} 
                           onClick={() => setExpandedSeller(isExpanded ? null : `tier-${tier.id}`)}
                           className={`border transition-all duration-300 overflow-hidden ${isExpanded ? 'bg-gray-900 text-white rounded-2xl shadow-lg border-gray-900' : 'bg-white rounded-xl border-gray-100'}`}
                         >
                            {/* Collapsed Header */}
                            <div className="p-4 flex items-center justify-between">
                               <div>
                                  <div className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${isExpanded ? 'text-gray-400' : 'text-gray-400'}`}>
                                    {isExpanded ? `Tier ${tier.id} – ${tier.name}` : `Tier ${tier.id} – ${tier.name}`}
                                  </div>
                                  {!isExpanded && (
                                     <div className="flex items-center gap-3 text-xs text-gray-500">
                                        <span>{tier.tenure}</span>
                                        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                                        <span>{tier.threshold}</span>
                                     </div>
                                  )}
                                  {isExpanded && (
                                     <div className="text-2xl font-serif text-white">{tier.intelligence}</div>
                                  )}
                                </div>
                               <div className="flex items-center gap-3">
                                  {!isExpanded && (
                                     <div className="px-2 py-1 bg-gray-50 rounded text-[10px] font-medium text-gray-600 border border-gray-100">
                                        {tier.intelligence}
                                     </div>
                                  )}
                                  <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180 text-white' : 'text-gray-400'}`} />
                               </div>
                            </div>

                            {/* Expanded Content */}
                            {isExpanded && (
                               <div className="px-4 pb-6 animate-fadeIn">
                                  <div className="grid grid-cols-2 gap-x-6 gap-y-6 mb-6">
                                     <div>
                                        <div className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-3">Residency Perks</div>
                                        <ul className="space-y-2">
                                           {tier.perks.map((perk, i) => (
                                              <li key={i} className="flex items-start gap-2 text-xs text-gray-300 leading-relaxed">
                                                 <CheckCircle2 className="w-3.5 h-3.5 text-green-400 shrink-0 mt-0.5" />
                                                 <span>{perk}</span>
                                              </li>
                                           ))}
                                        </ul>
                                     </div>
                                     <div>
                                        <div className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-3">Pulse Modules</div>
                                        <ul className="space-y-2">
                                           {tier.pulse.map((mod, i) => (
                                              <li key={i} className="flex items-start gap-2 text-xs text-gray-300 leading-relaxed">
                                                 <Activity className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                                                 <span>{mod}</span>
                                              </li>
                                           ))}
                                        </ul>
                                     </div>
                                  </div>

                                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                     <div className="flex gap-4">
                                        <div>
                                           <div className="text-[9px] text-gray-500 uppercase">Tenure</div>
                                           <div className="text-xs font-medium">{tier.tenure}</div>
                                        </div>
                                        <div>
                                           <div className="text-[9px] text-gray-500 uppercase">Threshold</div>
                                           <div className="text-xs font-medium">{tier.threshold}</div>
                                        </div>
                                     </div>
                                     <button className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-colors ${
                                        tier.active 
                                          ? 'bg-green-500 text-black hover:bg-green-400' 
                                          : 'bg-white text-gray-900 hover:bg-gray-100'
                                     }`}>
                                        {tier.active ? 'Active Tier' : `Unlock Tier ${tier.id}`}
                                     </button>
                                  </div>
                               </div>
                            )}
                         </div>
                       );
                    })}
                  </div>

                  {/* Momentum Acquisition */}
                  <div className="px-5 mb-12">
                     <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-medium text-gray-900">Momentum Acquisition</h3>
                        <span className="text-[10px] font-medium text-gray-400">Next Review: 2d 14h</span>
                     </div>
                     
                     <div className="space-y-2">
                        {[
                           { title: "Complete seller profile", points: 500, status: "completed" },
                           { title: "Upload high-quality photos", points: 300, status: "completed" },
                           { title: "Add property video tour", points: 500, status: "pending" },
                           { title: "Respond within 2 hours", points: 200, status: "pending" },
                           { title: "Maintain 95% response rate", points: 400, status: "completed" },
                           { title: "Close a property deal", points: 2000, status: "pending" },
                           { title: "Get 5-star buyer review", points: 600, status: "pending" },
                           { title: "Monthly subscription renewal", points: 1000, status: "pending" },
                           { title: "Refer another seller", points: 1500, status: "pending" },
                           { title: "Update listings weekly", points: 150, status: "completed" }
                        ].map((task, i) => (
                           <div key={i} className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-xl shadow-sm">
                              <div className="flex items-center gap-3">
                                 <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                                    task.status === 'completed' 
                                      ? 'bg-green-500 border-green-500 text-white' 
                                      : 'border-gray-300 text-transparent'
                                 }`}>
                                    <CheckCircle2 className="w-3 h-3" />
                                 </div>
                                 <span className={`text-xs font-medium ${task.status === 'completed' ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                                    {task.title}
                                 </span>
                              </div>
                              <span className={`text-[10px] font-bold ${task.status === 'completed' ? 'text-gray-300' : 'text-green-600'}`}>
                                 +{task.points} pts
                              </span>
                           </div>
                        ))}
                     </div>
                  </div>
                </div>
              </div>
            ) : activeNav === 'plan' ? (
              <div className="h-full flex flex-col bg-white animate-fadeIn overflow-y-auto">
                <div className="pb-24">
                  {/* 1. Header Section */}
                  <div className="px-5 pt-8 mb-6 text-center">
                    <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Pricing Plans</div>
                    <h2 className="text-3xl font-serif text-gray-900 mb-1">Choose Your Plan</h2>
                    <p className="text-sm text-gray-500 font-light">Select a plan that fits your portfolio needs</p>
                  </div>

                  {/* 2. Starter Plan Card (Top Priority) */}
                  <div className="px-5 mb-8">
                    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-lg relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-20 h-20 bg-green-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                      <div className="flex justify-between items-start mb-4">
                         <div>
                            <div className="text-[10px] font-bold text-green-600 uppercase tracking-widest bg-green-50 px-2 py-1 rounded-full inline-block mb-2">Starter Plan</div>
                            <div className="flex items-baseline gap-1">
                               <span className="text-3xl font-serif text-gray-900">₹49</span>
                               <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">/ One-time</span>
                            </div>
                         </div>
                      </div>
                      <div className="space-y-3 mb-6">
                         <div className="flex items-center gap-3">
                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                            <span className="text-sm text-gray-600">1 Property Video</span>
                         </div>
                         <div className="flex items-center gap-3">
                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                            <span className="text-sm text-gray-600">60s Duration</span>
                         </div>
                         <div className="flex items-center gap-3">
                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                            <span className="text-sm text-gray-600">15 Days Visibility</span>
                         </div>
                      </div>
                      <button className="w-full h-12 bg-gray-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors shadow-md active:scale-[0.98]">
                         Active
                      </button>
                    </div>
                  </div>

                  {/* 3. Build Your Custom Plan Section */}
                  <div className="px-5 mb-8">
                    <div className="text-center mb-6">
                       <h3 className="text-xl font-serif text-gray-900 mb-1">Build Your Custom Plan</h3>
                       <p className="text-xs text-gray-500 mb-3">Tailor the plan to your specific requirements</p>
                       <span className="inline-block bg-green-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-sm">
                          10% Exclusive Savings
                       </span>
                    </div>

                    {/* 4. Sliders Section */}
                    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm mb-6 space-y-8">
                       {/* Commitment Slider */}
                       <div>
                          <div className="flex justify-between items-end mb-4">
                             <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Commitment</span>
                             <span className="text-2xl font-serif text-gray-900">{commitmentMonths} Months</span>
                          </div>
                          <input 
                            type="range" 
                            min="1" 
                            max="12" 
                            value={commitmentMonths} 
                            onChange={(e) => setCommitmentMonths(parseInt(e.target.value))}
                            className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-gray-900"
                          />
                          <div className="flex justify-between mt-2 text-[9px] text-gray-400 font-medium uppercase tracking-wide">
                             <span>Starter</span>
                             <span>Legacy (12M+)</span>
                             <span>Elite (24M)</span>
                          </div>
                       </div>

                       {/* Portfolio Size Slider */}
                       <div>
                          <div className="flex justify-between items-end mb-4">
                             <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Portfolio Size</span>
                             <span className="text-2xl font-serif text-gray-900">{portfolioSize} Listings</span>
                          </div>
                          <input 
                            type="range" 
                            min="1" 
                            max="100" 
                            step="5"
                            value={portfolioSize} 
                            onChange={(e) => setPortfolioSize(parseInt(e.target.value))}
                            className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-gray-900"
                          />
                          <div className="flex justify-between mt-2 text-[9px] text-gray-400 font-medium uppercase tracking-wide">
                             <span>Solo</span>
                             <span>Agency (30+)</span>
                             <span>Enterprise (70+)</span>
                          </div>
                       </div>
                    </div>

                    {/* 7. Registry Summary Card (Moved Up) */}
                    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm mb-6">
                       <div className="space-y-3 mb-4">
                          <div className="flex justify-between text-xs text-gray-600">
                             <span>Platform Access</span>
                             <span className="font-medium">₹2,500</span>
                          </div>
                          <div className="flex justify-between text-xs text-gray-600">
                             <span>{portfolioSize} Listings (Premium)</span>
                             <span className="font-medium">₹{(portfolioSize * 850).toLocaleString('en-IN')}</span>
                          </div>
                          <div className="flex justify-between text-xs text-green-600">
                             <span>{commitmentMonths} Mo Partnership Savings</span>
                             <span className="font-medium">-₹{Math.round(((2500 + (portfolioSize * 850)) * commitmentMonths) * 0.10).toLocaleString('en-IN')}</span>
                          </div>
                       </div>
                       <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
                          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Investment</span>
                          <span className="text-xl font-serif text-gray-900">₹{Math.round(((2500 + (portfolioSize * 850)) * commitmentMonths) * 0.90).toLocaleString('en-IN')}</span>
                       </div>
                    </div>

                    {/* 5. Features Card */}
                    <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 shadow-xl text-white relative overflow-hidden mb-6">
                       <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                       <h4 className="text-sm font-bold uppercase tracking-widest mb-4 border-b border-white/10 pb-2">Guaranteed Performance Features</h4>
                       <ul className="space-y-3">
                          {[
                             "Cinematic 4K Home Videos", 
                             "Priority Search Placement", 
                             "Dedicated Relationship Manager", 
                             "Global Video CDN", 
                             "Investor Analytics"
                          ].map((feature, idx) => (
                             <li key={idx} className="flex items-center gap-3 text-xs text-gray-300">
                                <div className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.5)]"></div>
                                {feature}
                             </li>
                          ))}
                       </ul>
                    </div>

                    {/* 6. Membership Code Section */}
                    <div className="mb-6">
                       <div className="flex gap-2">
                          <input 
                            type="text" 
                            placeholder="Enter Code" 
                            value={promoCode}
                            onChange={(e) => setPromoCode(e.target.value)}
                            className="flex-1 h-12 bg-gray-50 border border-gray-200 rounded-xl px-4 text-sm focus:outline-none focus:border-gray-900 transition-colors uppercase placeholder:normal-case"
                          />
                          <button className="h-12 px-6 bg-gray-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors">
                             Apply
                          </button>
                       </div>
                       <p className="text-[10px] text-gray-400 mt-2 text-center">Use an invite code for additional 5% loyalty reward</p>
                    </div>

                    {/* 8. Trust Indicators */}
                    <div className="flex justify-center gap-6 mb-8">
                       <div className="flex flex-col items-center gap-1">
                          <ShieldCheck className="w-5 h-5 text-gray-400" />
                          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">Secure</span>
                       </div>
                       <div className="flex flex-col items-center gap-1">
                          <Clock className="w-5 h-5 text-gray-400" />
                          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">7D Refund</span>
                       </div>
                       <div className="flex flex-col items-center gap-1">
                          <HelpCircle className="w-5 h-5 text-gray-400" />
                          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">24/7 Concierge</span>
                       </div>
                    </div>

                    {/* 9. Terms */}
                    <div className="flex items-start gap-3 mb-8">
                       <button 
                          onClick={() => setTermsAccepted(!termsAccepted)}
                          className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${termsAccepted ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300 bg-white'}`}
                       >
                          {termsAccepted && <CheckCircle2 className="w-3.5 h-3.5" />}
                       </button>
                       <p className="text-[10px] text-gray-500 leading-tight pt-0.5">
                          I accept the <span className="text-gray-900 font-medium underline decoration-gray-300 underline-offset-2">Urban Shelter Privacy Charter</span> and agree to the terms of service.
                       </p>
                    </div>
                  </div>
                </div>

                {/* 10. Sticky Bottom Button */}
                <div className="sticky bottom-0 left-0 right-0 p-5 bg-white border-t border-gray-100 z-20">
                   <button 
                      disabled={!termsAccepted}
                      onClick={() => {
                         setPaymentProcessing(true);
                         setTimeout(() => {
                            setPaymentProcessing(false);
                            alert('Payment Processed Successfully!');
                         }, 2000);
                      }}
                      className={`w-full h-12 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center shadow-lg transition-all active:scale-[0.98] ${
                         termsAccepted 
                           ? 'bg-green-500 text-white hover:bg-green-600 shadow-green-200' 
                           : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                   >
                      {paymentProcessing ? (
                         <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                         'Process Secure Payment'
                      )}
                   </button>
                </div>
              </div>
            ) : activeNav === 'verification' ? (
              <div className="h-full flex flex-col bg-white animate-fadeIn overflow-y-auto">
                <div className="pb-24 px-5 pt-8">
                   {/* Header */}
                   <div className="mb-8">
                      <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Partner Validation</div>
                      <h1 className="text-2xl font-serif text-gray-900 mb-2">Identity Registry</h1>
                      <p className="text-xs text-gray-500 leading-relaxed">
                         Complete your partner validation protocols to unlock full registry privileges.
                      </p>
                   </div>

                   {/* Validation Momentum */}
                   <div className="mb-8">
                      <div className="flex justify-between items-end mb-3">
                         <div>
                            <h3 className="text-sm font-bold text-gray-900">Validation Momentum</h3>
                            <p className="text-[10px] text-gray-500 uppercase tracking-wide">Registry Completion Index</p>
                         </div>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden mb-2">
                         <div className="h-full bg-gray-900 w-[40%] rounded-full"></div> {/* 2/5 = 40% */}
                      </div>
                      
                      <div className="flex flex-col gap-1">
                         <p className="text-[10px] text-gray-500">60% momentum required for Tier-1 access</p>
                         <p className="text-[10px] font-bold text-gray-900 text-right">2 / 5 protocols executed</p>
                      </div>
                   </div>

                   {/* Protocol Cards */}
                   <div className="space-y-4 mb-8">
                      {/* Phone */}
                      <div className="border border-gray-200 rounded-xl p-5">
                         <div className="flex justify-between items-start mb-1">
                            <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-2">PROTO 1</div>
                            <div className="bg-green-100 text-green-700 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">Authenticated</div>
                         </div>
                         <div className="flex items-center gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                               <Phone className="w-4 h-4 text-gray-900" />
                            </div>
                            <h3 className="text-sm font-bold text-gray-900">Phone Verification</h3>
                         </div>
                         <p className="text-xs text-gray-500 mb-4">Device secured and linked to registry.</p>
                         <button className="w-full h-10 border border-gray-200 rounded-lg text-xs font-bold uppercase tracking-widest text-gray-400 cursor-not-allowed bg-gray-50">
                            Completed
                         </button>
                      </div>

                      {/* Email */}
                      <div className="border border-gray-200 rounded-xl p-5">
                         <div className="flex justify-between items-start mb-1">
                            <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-2">PROTO 2</div>
                            <div className="bg-green-100 text-green-700 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">Authenticated</div>
                         </div>
                         <div className="flex items-center gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                               <Mail className="w-4 h-4 text-gray-900" />
                            </div>
                            <h3 className="text-sm font-bold text-gray-900">Email Verification</h3>
                         </div>
                         <p className="text-xs text-gray-500 mb-4">Corporate communication channel verified.</p>
                         <button className="w-full h-10 border border-gray-200 rounded-lg text-xs font-bold uppercase tracking-widest text-gray-400 cursor-not-allowed bg-gray-50">
                            Completed
                         </button>
                      </div>

                      {/* ID Document */}
                      <div className="border border-amber-200 rounded-xl p-5 bg-amber-50/30">
                         <div className="flex justify-between items-start mb-1">
                            <div className="text-[9px] font-bold text-amber-400 uppercase tracking-widest mb-2">PROTO 3</div>
                            <div className="bg-amber-100 text-amber-700 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">Under Review</div>
                         </div>
                         <div className="flex items-center gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                               <FileText className="w-4 h-4 text-amber-700" />
                            </div>
                            <h3 className="text-sm font-bold text-gray-900">ID Document Upload</h3>
                         </div>
                         <p className="text-xs text-gray-500 mb-4">Government issued identification under manual review.</p>
                         <button className="w-full h-10 border border-amber-200 rounded-lg text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-50 cursor-wait">
                            Processing...
                         </button>
                      </div>

                      {/* Bank Details */}
                      <div className="border border-gray-200 rounded-xl p-5 shadow-sm">
                         <div className="flex justify-between items-start mb-1">
                            <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-2">PROTO 4</div>
                            <div className="bg-gray-100 text-gray-500 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">Pending</div>
                         </div>
                         <div className="flex items-center gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                               <CreditCard className="w-4 h-4 text-gray-900" />
                            </div>
                            <h3 className="text-sm font-bold text-gray-900">Bank Details</h3>
                         </div>
                         <p className="text-xs text-gray-500 mb-4">Link operational account for commission payouts.</p>
                         <button className="w-full h-10 bg-gray-900 text-white rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors shadow-lg shadow-gray-200">
                            Initialize Protocol
                         </button>
                      </div>

                      {/* Business Info */}
                      <div className="border border-gray-200 rounded-xl p-5 shadow-sm">
                         <div className="flex justify-between items-start mb-1">
                            <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-2">PROTO 5</div>
                            <div className="bg-gray-100 text-gray-500 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">Pending</div>
                         </div>
                         <div className="flex items-center gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                               <Building2 className="w-4 h-4 text-gray-900" />
                            </div>
                            <h3 className="text-sm font-bold text-gray-900">Business Information</h3>
                         </div>
                         <p className="text-xs text-gray-500 mb-4">GST and RERA registration details.</p>
                         <button className="w-full h-10 bg-gray-900 text-white rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors shadow-lg shadow-gray-200">
                            Initialize Protocol
                         </button>
                      </div>
                   </div>

                   {/* Registry Privileges */}
                   <div className="bg-[#111] rounded-2xl p-6 text-white">
                      <h3 className="text-sm font-bold uppercase tracking-widest mb-6 border-b border-white/10 pb-4">Registry Privileges</h3>
                      <div className="space-y-4">
                         {[
                            "Unlimited Property Listings",
                            "Priority Lead Allocation",
                            "Co-working Space Access",
                            "Quarterly Networking Events",
                            "Dedicated Relationship Manager"
                         ].map((privilege, idx) => (
                            <div key={idx} className="flex items-center gap-3">
                               <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
                               <span className="text-xs text-gray-300 font-light">{privilege}</span>
                            </div>
                         ))}
                      </div>
                   </div>
                </div>
              </div>
            ) : (
              activeNav === 'wallet' ? (
              <div className="h-full flex flex-col bg-white animate-fadeIn overflow-y-auto">
                <div className="pb-24">
                  {/* Sticky Header */}
                  <div className="sticky top-0 z-10 bg-white border-b border-gray-100 px-5 py-4 flex items-center justify-between shadow-sm">

                     <div className="text-center">
                       <h1 className="text-lg font-bold text-gray-900">Investment Vault</h1>
                       <p className="text-[10px] text-gray-500 uppercase tracking-wider">A chronological ledger</p>
                     </div>
                     <button className="p-2 -mr-2 rounded-full active:bg-gray-100 transition-colors">
                       <Filter className="w-5 h-5 text-gray-900" />
                     </button>
                  </div>

                  {/* Ledger List */}
                  <div className="p-5 space-y-3">
                    {[
                      { id: 1, date: '15 Jan 2025', type: 'INFLOW', title: 'Subscription Renewal – 6 months plan', amount: 10000, isPositive: true },
                      { id: 2, date: '12 Jan 2025', type: 'OUTFLOW', title: 'Platform Fee – Monthly maintenance', amount: 4500, isPositive: false },
                      { id: 3, date: '10 Jan 2025', type: 'INFLOW', title: 'Commission Payout – Lodha World One', amount: 25000, isPositive: true },
                      { id: 4, date: '05 Jan 2025', type: 'INFLOW', title: 'Referral Bonus – New Agent Joined', amount: 2000, isPositive: true },
                      { id: 5, date: '01 Jan 2025', type: 'OUTFLOW', title: 'Marketing Boost – Instagram Ads', amount: 1500, isPositive: false },
                      { id: 6, date: '28 Dec 2024', type: 'INFLOW', title: 'Subscription – Premium Plan', amount: 5000, isPositive: true },
                      { id: 7, date: '25 Dec 2024', type: 'OUTFLOW', title: 'Service Tax – Q4 Payment', amount: 3200, isPositive: false },
                    ].map(txn => (
                       <div key={txn.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 active:scale-[0.99] transition-transform">
                          {/* Top Row */}
                          <div className="flex justify-between items-center mb-3">
                             <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">{txn.date}</span>
                             <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide ${txn.type === 'INFLOW' ? 'bg-green-100 text-green-700' : 'bg-gray-900 text-white'}`}>
                                {txn.type}
                             </span>
                          </div>
                          
                          {/* Middle */}
                          <div className="mb-4">
                             <h3 className="text-sm font-bold text-gray-900 mb-0.5 leading-snug">{txn.title.split(' – ')[0]}</h3>
                             <p className="text-xs text-gray-500 mb-1">{txn.title.split(' – ')[1] || 'Transaction'}</p>
                             <div className="flex items-center gap-1 mt-2">
                                <ShieldCheck className="w-3 h-3 text-gray-400" />
                                <span className="text-[10px] text-gray-400 font-medium">Verified Protocol</span>
                             </div>
                          </div>

                          {/* Bottom */}
                          <div className="flex justify-between items-end border-t border-gray-50 pt-3">
                             <span className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">INR Index</span>
                             <span className={`text-lg font-bold ${txn.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                                {txn.isPositive ? '+' : '-'}₹{txn.amount.toLocaleString()}
                             </span>
                          </div>
                       </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : activeNav === 'settings' ? (
              <div className="h-full flex flex-col bg-white animate-fadeIn overflow-y-auto">
                 {/* Settings Header */}
                 <div className="sticky top-0 z-10 bg-white border-b border-gray-100">
                    <div className="px-5 py-4">
                       <h1 className="text-2xl font-serif text-gray-900 mb-1">Account Settings</h1>
                    </div>
                    {/* Tabs */}
                    <div className="flex px-5 pb-0">
                       <button 
                          onClick={() => setSettingsTab('profile')}
                          className={`flex-1 pb-3 text-sm font-medium border-b-2 transition-colors ${settingsTab === 'profile' ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-400'}`}
                       >
                          My Profile
                       </button>
                       <button 
                          onClick={() => setSettingsTab('preferences')}
                          className={`flex-1 pb-3 text-sm font-medium border-b-2 transition-colors ${settingsTab === 'preferences' ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-400'}`}
                       >
                          Preferences
                       </button>
                    </div>
                 </div>

                 {/* Content */}
                 <div className="p-5 pb-24">
                    {settingsTab === 'profile' ? (
                       <div className="space-y-6">
                          {/* Profile Image */}
                          <div className="flex flex-col items-center space-y-4">
                             <div className="w-24 h-24 rounded-full bg-gray-200 overflow-hidden relative">
                                {state.userData.avatar ? (
                                   <img src={state.userData.avatar} alt="Profile" className="w-full h-full object-cover" />
                                ) : (
                                   <div className="w-full h-full flex items-center justify-center bg-gray-900 text-white text-3xl font-medium">
                                      {state.userData.name.charAt(0)}
                                   </div>
                                )}
                             </div>
                             <div className="flex flex-col gap-2 w-full max-w-[200px]">
                                <button className="w-full py-2.5 bg-gray-900 text-white text-xs font-bold uppercase tracking-widest rounded-lg">
                                   Update Image
                                </button>
                                <button className="w-full py-2.5 bg-white border border-gray-200 text-gray-900 text-xs font-bold uppercase tracking-widest rounded-lg">
                                   Remove
                                </button>
                             </div>
                          </div>

                          {/* Personal Info */}
                          <div className="space-y-4">
                             <div>
                                <label className="block text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Full Name</label>
                                <input type="text" defaultValue={state.userData.name} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 outline-none focus:border-gray-900 transition-colors" />
                             </div>
                             <div>
                                <label className="block text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Email Address</label>
                                <div className="relative">
                                   <input type="email" defaultValue={state.userData.email} disabled className="w-full p-3 bg-gray-100 border border-gray-200 rounded-lg text-sm text-gray-500 cursor-not-allowed" />
                                   <Lock className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
                                </div>
                                <p className="text-[10px] text-gray-400 mt-1.5">Verified residency email cannot be changed</p>
                             </div>
                             <div>
                                <label className="block text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Phone Number</label>
                                <input type="tel" defaultValue="+91 98765 43210" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 outline-none focus:border-gray-900 transition-colors" />
                             </div>
                             <div>
                                <label className="block text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Agency / Company</label>
                                <input type="text" defaultValue="Urban Luxury Partners" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 outline-none focus:border-gray-900 transition-colors" />
                             </div>
                             <div>
                                <label className="block text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Primary Location</label>
                                <div className="relative">
                                   <input type="text" defaultValue="Mumbai, MH" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 outline-none focus:border-gray-900 transition-colors" />
                                   <MapPin className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2" />
                                </div>
                             </div>
                          </div>

                          {/* Actions */}
                          <div className="pt-4 space-y-3">
                             <button className="w-full py-3.5 bg-gray-900 text-white text-xs font-bold uppercase tracking-widest rounded-lg shadow-lg shadow-gray-200">
                                Save Profile Changes
                             </button>
                             <button className="w-full py-3.5 bg-white border border-gray-200 text-gray-500 text-xs font-bold uppercase tracking-widest rounded-lg hover:text-red-500 hover:border-red-200 transition-colors">
                                Discard
                             </button>
                          </div>
                       </div>
                    ) : (
                       <div className="space-y-8">
                          {/* Alert Preferences */}
                          <div>
                             <h3 className="text-sm font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Alert Preferences</h3>
                             <div className="space-y-4">
                                {['Email Notifications', 'SMS Alerts', 'Lead Notifications', 'Performance Alerts'].map((label, i) => (
                                   <div key={i} className="flex items-center justify-between">
                                      <span className="text-sm text-gray-700">{label}</span>
                                      <div className="w-11 h-6 bg-green-500 rounded-full relative cursor-pointer">
                                         <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                                      </div>
                                   </div>
                                ))}
                             </div>
                          </div>

                          {/* Account Security */}
                          <div>
                             <h3 className="text-sm font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Account Security</h3>
                             <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                   <span className="text-sm text-gray-700">Two-Factor Authentication</span>
                                   <div className="w-11 h-6 bg-gray-200 rounded-full relative cursor-pointer">
                                      <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                                   </div>
                                </div>
                                <button className="w-full py-3 bg-white border border-gray-200 text-gray-900 text-xs font-bold uppercase tracking-widest rounded-lg">
                                   Update Password
                                </button>
                             </div>
                          </div>

                          {/* Plan & Billing */}
                          <div>
                             <h3 className="text-sm font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Plan & Billing</h3>
                             <div className="bg-gray-900 rounded-xl p-5 text-white mb-4">
                                <div className="text-[10px] uppercase tracking-widest text-gray-400 mb-2">Current Plan</div>
                                <h4 className="text-lg font-light mb-1">Bespoke Portfolio Plan</h4>
                                <p className="text-xs text-gray-400">20 Residencies • 6 Month Commitment</p>
                             </div>
                             <div className="space-y-4">
                                <button className="w-full py-3 bg-white border border-gray-200 text-gray-900 text-xs font-bold uppercase tracking-widest rounded-lg">
                                   Manage Plan
                                </button>
                                <div className="flex items-center justify-between">
                                   <span className="text-sm text-gray-700">Auto-Renew Subscription</span>
                                   <div className="w-11 h-6 bg-green-500 rounded-full relative cursor-pointer">
                                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                                   </div>
                                </div>
                             </div>
                          </div>

                          {/* Platform Settings */}
                          <div>
                             <h3 className="text-sm font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Platform Settings</h3>
                             <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                   <span className="text-sm text-gray-700">Language</span>
                                   <div className="flex items-center gap-2 text-sm text-gray-500">
                                      English <ChevronRight className="w-4 h-4" />
                                   </div>
                                </div>
                                <div className="flex items-center justify-between">
                                   <span className="text-sm text-gray-700">Display Mode (Dawn)</span>
                                   <div className="w-11 h-6 bg-gray-200 rounded-full relative cursor-pointer">
                                      <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                                   </div>
                                </div>
                             </div>
                          </div>

                          {/* Bottom Actions */}
                          <div className="pt-4 space-y-3">
                             <button className="w-full py-3.5 bg-green-600 text-white text-xs font-bold uppercase tracking-widest rounded-lg shadow-lg shadow-green-200">
                                Apply All Preferences
                             </button>
                             <button className="w-full py-3.5 bg-white border border-gray-200 text-red-500 text-xs font-bold uppercase tracking-widest rounded-lg hover:bg-red-50 transition-colors">
                                Reset Registry
                             </button>
                          </div>
                       </div>
                    )}
                 </div>
              </div>
            ) : (
              <div className="space-y-8 animate-fadeIn">
                {/* 2. Welcome Section */}
                <div className="bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-6 mx-5 mt-2 border border-gray-100">
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">The Overview</div>
                  <h2 className="text-2xl text-gray-900 mb-2 font-light tracking-tight">Welcome back, <br /><span className="font-normal">{state.userData.name}</span></h2>
                  <p className="text-xs text-gray-500 leading-relaxed max-w-[260px]">
                    Your luxury residency portfolio is maintained with cinematic precision.
                  </p>
                </div>

                {/* 3. Performance Pulse */}
                <div className="pl-5">
                  <div className="flex items-center justify-between pr-5 mb-4">
                    <h3 className="text-sm font-medium text-gray-900">Performance Index</h3>
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-800"></div>
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-200"></div>
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-200"></div>
                    </div>
                  </div>
                  
                  {/* Scrollable Metrics */}
                  <div className="flex overflow-x-auto gap-3 pb-4 pr-5 hide-scrollbar">
                    {/* Metric 1 */}
                    <div className="min-w-[140px] bg-white border border-gray-100 rounded-xl p-4 shadow-sm flex flex-col justify-between h-[100px]">
                      <div className="flex items-start justify-between">
                        <Eye className="w-4 h-4 text-gray-400" strokeWidth={1.5} />
                        <span className="text-[10px] text-green-600 font-medium bg-green-50 px-1.5 py-0.5 rounded-full">+24%</span>
                      </div>
                      <div>
                        <div className="text-xl font-light text-gray-900">1,234</div>
                        <div className="text-[10px] text-gray-500 mt-1">Total Views</div>
                      </div>
                    </div>

                    {/* Metric 2 */}
                    <div className="min-w-[140px] bg-white border border-gray-100 rounded-xl p-4 shadow-sm flex flex-col justify-between h-[100px]">
                      <div className="flex items-start justify-between">
                        <Clock className="w-4 h-4 text-gray-400" strokeWidth={1.5} />
                        <span className="text-[10px] text-gray-400 font-medium bg-gray-50 px-1.5 py-0.5 rounded-full">--</span>
                      </div>
                      <div>
                        <div className="text-xl font-light text-gray-900">847m</div>
                        <div className="text-[10px] text-gray-500 mt-1">Engaged Time</div>
                      </div>
                    </div>

                    {/* Metric 3 */}
                    <div className="min-w-[140px] bg-white border border-gray-100 rounded-xl p-4 shadow-sm flex flex-col justify-between h-[100px]">
                      <div className="flex items-start justify-between">
                        <Zap className="w-4 h-4 text-gray-400" strokeWidth={1.5} />
                        <span className="text-[10px] text-green-600 font-medium bg-green-50 px-1.5 py-0.5 rounded-full">+18%</span>
                      </div>
                      <div>
                        <div className="text-xl font-light text-gray-900">47</div>
                        <div className="text-[10px] text-gray-500 mt-1">Direct Leads</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. Status Card */}
                <div className="px-5">
                  <div className="bg-[#111] rounded-xl p-6 text-white relative overflow-hidden shadow-lg">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl pointer-events-none"></div>
                    
                    <div className="flex justify-between items-start mb-6 relative z-10">
                      <div>
                        <div className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Status</div>
                        <div className="text-lg font-light">Professional</div>
                      </div>
                      <div className="bg-white/10 backdrop-blur-md px-2 py-1 rounded text-[10px] uppercase tracking-wide border border-white/5">
                        Premium Residency
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6 relative z-10">
                      <div>
                        <div className="text-2xl font-light mb-1">17 <span className="text-sm text-gray-500">/ 25</span></div>
                        <div className="text-[10px] text-gray-400 uppercase tracking-wide">Cinematic Slots</div>
                      </div>
                      <div>
                        <div className="text-2xl font-light mb-1">143 <span className="text-sm text-gray-500">days</span></div>
                        <div className="text-[10px] text-gray-400 uppercase tracking-wide">Vault Access</div>
                      </div>
                    </div>

                    <button className="w-full bg-white text-black py-3 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-gray-100 transition-colors relative z-10 active:scale-[0.98]">
                      Upgrade Access
                    </button>
                  </div>
                </div>

                {/* 5. Quick Stats Grid */}
                <div className="px-5">
                  <div className="grid grid-cols-2 gap-3">
                    <button className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-left active:bg-gray-100 transition-colors">
                      <div className="text-[10px] text-gray-500 uppercase tracking-wide mb-2">Total Posts</div>
                      <div className="text-xl font-medium text-gray-900">24</div>
                    </button>
                    <button className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-left active:bg-gray-100 transition-colors">
                      <div className="text-[10px] text-gray-500 uppercase tracking-wide mb-2">Total Views</div>
                      <div className="text-xl font-medium text-gray-900">12.8k</div>
                    </button>
                    <button className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-left active:bg-gray-100 transition-colors">
                      <div className="text-[10px] text-gray-500 uppercase tracking-wide mb-2">Incoming Calls</div>
                      <div className="text-xl font-medium text-gray-900">156</div>
                    </button>
                    <button className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-left active:bg-gray-100 transition-colors">
                      <div className="text-[10px] text-gray-500 uppercase tracking-wide mb-2">WhatsApp Leads</div>
                      <div className="text-xl font-medium text-gray-900">89</div>
                    </button>
                  </div>
                </div>

                {/* 6. Top Performers */}
                <div className="pl-5">
                  <div className="flex items-center justify-between pr-5 mb-4">
                    <h3 className="text-sm font-medium text-gray-900">Top Performers</h3>
                    <button 
                      onClick={() => setActiveNav('listings')}
                      className="text-xs text-green-600 flex items-center gap-1 font-medium"
                    >
                      View All <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                  
                  <div 
                    className="flex overflow-x-auto gap-3 pb-4 pr-5 snap-x snap-mandatory"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                  >
                    {[
                      { 
                        title: 'Oberoi Sky City, Borivali', 
                        image: 'https://images.unsplash.com/photo-1765766601592-ac2936aa87e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBhcGFydG1lbnQlMjBpbnRlcmlvciUyMGRhcmslMjBhZXN0aGV0aWN8ZW58MXx8fHwxNzY4MzA0NjM4fDA&ixlib=rb-4.1.0&q=80&w=1080',
                        views: '4.2k',
                        leads: '12',
                        growth: '+45%',
                        price: '₹3.45 Cr'
                      },
                      { 
                        title: 'Lodha World One, Worli', 
                        image: 'https://images.unsplash.com/photo-1750271329214-a7dbce880e85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB2aWxsYSUyMGV4dGVyaW9yJTIwbmlnaHR8ZW58MXx8fHwxNzY4MzA0NjQyfDA&ixlib=rb-4.1.0&q=80&w=1080',
                        views: '3.8k',
                        leads: '8',
                        growth: '+32%',
                        price: '₹8.50 Cr'
                      },
                      { 
                        title: 'Piramal Mahalaxmi, South', 
                        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=300',
                        views: '2.1k',
                        leads: '5',
                        growth: '+18%',
                        price: '₹4.10 Cr'
                      }
                    ].map((prop, idx) => (
                      <button 
                        key={idx} 
                        onClick={() => navigate('property-details', { 
                          selectedProperty: {
                            id: `prop-perf-${idx}`,
                            title: prop.title,
                            price: prop.price,
                            location: prop.title.split(', ')[1] || 'Mumbai',
                            beds: 3,
                            baths: 3,
                            area: 1800,
                            type: 'buy',
                            category: 'Apartment',
                            views: prop.views,
                            calls: prop.leads,
                            images: [prop.image],
                            description: 'High-performing luxury unit with premium amenities and excellent view.'
                          }
                        })}
                        className="min-w-[280px] snap-center flex gap-4 p-3 bg-white border border-gray-100 rounded-xl shadow-sm text-left active:bg-gray-50 transition-colors"
                      >
                        <div className="w-16 h-16 rounded-lg bg-gray-200 bg-cover bg-center flex-shrink-0 relative overflow-hidden" style={{ backgroundImage: `url(${prop.image})` }}>
                           <div className="absolute top-1 right-1 bg-green-500 text-white text-[8px] font-bold px-1 py-0.5 rounded-sm">
                             {prop.growth}
                           </div>
                        </div>
                        <div className="flex-1 py-0.5 min-w-0">
                          <h4 className="text-sm font-medium text-gray-900 mb-2 truncate pr-2">{prop.title}</h4>
                          <div className="flex items-center gap-4">
                            <div>
                              <div className="text-[10px] text-gray-400 uppercase tracking-wide">Views</div>
                              <div className="text-xs font-semibold text-gray-700">{prop.views}</div>
                            </div>
                            <div>
                              <div className="text-[10px] text-gray-400 uppercase tracking-wide">Leads</div>
                              <div className="text-xs font-semibold text-gray-700">{prop.leads}</div>
                            </div>
                            <div>
                              <div className="text-[10px] text-gray-400 uppercase tracking-wide">Interest</div>
                              <div className="text-xs font-semibold text-green-600">High</div>
                            </div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 7. Recent Posts (Carousel) */}
                <div className="pl-5">
                   <h3 className="text-sm font-medium text-gray-900 mb-4 pr-5">Recent Posts</h3>
                   <div className="flex overflow-x-auto gap-3 pb-4 pr-5 hide-scrollbar">
                     {[1, 2, 3].map((i) => (
                       <button key={i} className="min-w-[120px] aspect-[4/5] bg-gray-100 rounded-xl relative overflow-hidden group active:scale-95 transition-transform">
                         <div 
                            className="absolute inset-0 bg-cover bg-center transition-transform group-hover:scale-110"
                            style={{ 
                              backgroundImage: i === 1 ? "url('https://images.unsplash.com/photo-1765766601592-ac2936aa87e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtb2Rlcm4lMjBhcGFydG1lbnQlMjBpbnRlcmlvciUyMGRhcmslMjBhZXN0aGV0aWN8ZW58MXx8fHwxNzY4MzA0NjM4fDA&ixlib=rb-4.1.0&q=80&w=1080')" : 
                                              "url('https://images.unsplash.com/photo-1750271329214-a7dbce880e85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB2aWxsYSUyMGV4dGVyaW9yJTIwbmlnaHR8ZW58MXx8fHwxNzY4MzA0NjQyfDA&ixlib=rb-4.1.0&q=80&w=1080')" 
                            }}
                         />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                         <div className="absolute bottom-3 left-3">
                           <div className="bg-white/20 backdrop-blur-md text-white text-[9px] px-2 py-1 rounded">
                             2 days ago
                           </div>
                         </div>
                       </button>
                     ))}
                   </div>
                </div>

                {/* 8. Needs Attention */}
                <div className="px-5">
                   <h3 className="text-sm font-medium text-gray-900 mb-4">Needs Attention</h3>
                   <div className="space-y-3">
                     <div className="bg-white border border-amber-100 rounded-xl shadow-sm overflow-hidden">
                       <div className="px-4 py-3 bg-amber-50/50 border-b border-amber-100 flex items-center gap-2">
                         <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                         <span className="text-xs font-semibold text-amber-900">Low Engagement</span>
                       </div>
                       
                       <div className="flex overflow-x-auto gap-3 p-3 snap-x snap-mandatory hide-scrollbar">
                         {[
                           { name: 'Lodha Park Side', views: 124, img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=300' },
                           { name: 'Rustomjee Crown', views: 89, img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=300' },
                           { name: 'Oberoi Sky City', views: 56, img: 'https://images.unsplash.com/photo-1600596542815-2a4d04774c13?auto=format&fit=crop&q=80&w=300' }
                         ].map((prop, i) => (
                           <div key={i} className="min-w-[240px] snap-center flex gap-3 p-2 border border-gray-100 rounded-lg bg-gray-50/50">
                             <div className="w-14 h-14 rounded-md bg-gray-200 bg-cover bg-center shrink-0" style={{ backgroundImage: `url('${prop.img}')` }}></div>
                             <div className="flex-1 min-w-0 flex flex-col justify-between">
                               <div>
                                 <h4 className="text-xs font-medium text-gray-900 truncate">{prop.name}</h4>
                                 <p className="text-[9px] text-gray-500">Low views</p>
                               </div>
                               <div className="flex items-center justify-between">
                                 <div className="text-[9px] text-gray-400">{prop.views} views</div>
                                 <button className="px-2 py-1 bg-amber-500 text-white text-[9px] font-bold rounded uppercase tracking-wide">
                                   Boost
                                 </button>
                               </div>
                             </div>
                           </div>
                         ))}
                       </div>
                     </div>

                     <div className="bg-white border border-red-100 rounded-xl shadow-sm overflow-hidden">
                       <div className="px-4 py-3 bg-red-50/50 border-b border-red-100 flex items-center gap-2">
                         <Phone className="w-3.5 h-3.5 text-red-500" />
                         <span className="text-xs font-semibold text-red-900">No Calls Yet</span>
                       </div>
                       
                       <div className="flex overflow-x-auto gap-3 p-3 snap-x snap-mandatory hide-scrollbar">
                         {[
                           { name: 'Godrej Reserve', days: 5, img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=300' },
                           { name: 'Runwal Forests', days: 8, img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=300' },
                           { name: 'Kalpataru Vistara', days: 12, img: 'https://images.unsplash.com/photo-1600566753086-00f18cf27f43?auto=format&fit=crop&q=80&w=300' }
                         ].map((prop, i) => (
                           <div key={i} className="min-w-[240px] snap-center flex gap-3 p-2 border border-gray-100 rounded-lg bg-gray-50/50">
                             <div className="w-14 h-14 rounded-md bg-gray-200 bg-cover bg-center shrink-0" style={{ backgroundImage: `url('${prop.img}')` }}></div>
                             <div className="flex-1 min-w-0 flex flex-col justify-between">
                               <div>
                                 <h4 className="text-xs font-medium text-gray-900 truncate">{prop.name}</h4>
                                 <p className="text-[9px] text-gray-500">Active for {prop.days} days</p>
                               </div>
                               <div className="flex items-center justify-between">
                                 <div className="text-[9px] text-gray-400">0 calls</div>
                                 <button className="px-2 py-1 bg-red-600 text-white text-[9px] font-bold rounded uppercase tracking-wide">
                                   Optimize
                                 </button>
                               </div>
                             </div>
                           </div>
                         ))}
                       </div>
                     </div>
                   </div>
                </div>

                {/* 9. Geographic Suite */}
                <div className="px-5">
                  <div className="bg-gray-50 p-5 rounded-xl border border-gray-100 active:bg-gray-100 transition-colors">
                     <div className="flex items-center justify-between mb-6">
                       <h3 className="text-sm font-medium text-gray-900">Geographic Suite</h3>
                       <PieChart className="w-4 h-4 text-gray-400" />
                     </div>
                     <div className="flex items-center gap-8">
                       {/* Simplified Donut Chart Visual */}
                       <div className="w-24 h-24 rounded-full border-[12px] border-gray-200 border-t-gray-900 border-r-gray-900 rotate-45 flex items-center justify-center relative">
                         <div className="absolute inset-0 border-[12px] border-transparent border-l-gray-300 rotate-[120deg]"></div>
                         <div className="text-xs font-bold text-gray-900">Geo</div>
                       </div>
                       
                       <div className="space-y-3 flex-1">
                         <div className="flex items-center justify-between text-xs">
                           <div className="flex items-center gap-2">
                             <div className="w-2 h-2 rounded-full bg-gray-900"></div>
                             <span className="text-gray-600">Mumbai</span>
                           </div>
                           <span className="font-semibold text-gray-900">75%</span>
                         </div>
                         <div className="flex items-center justify-between text-xs">
                           <div className="flex items-center gap-2">
                             <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                             <span className="text-gray-600">Pune</span>
                           </div>
                           <span className="font-semibold text-gray-900">15%</span>
                         </div>
                         <div className="flex items-center justify-between text-xs">
                           <div className="flex items-center gap-2">
                             <div className="w-2 h-2 rounded-full bg-gray-200"></div>
                             <span className="text-gray-600">Others</span>
                           </div>
                           <span className="font-semibold text-gray-900">10%</span>
                         </div>
                       </div>
                     </div>
                  </div>
                </div>

                {/* 10. Suite Controls */}
                <div className="px-5 pb-8">
                   <div className="space-y-1">
                     <button className="w-full flex items-center justify-between p-4 bg-white border-b border-gray-100 last:border-0 active:bg-gray-50 transition-colors">
                       <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center">
                           <Plus className="w-4 h-4 text-green-600" />
                         </div>
                         <span className="text-sm font-medium text-gray-900">Post New Residency</span>
                       </div>
                       <ChevronRight className="w-4 h-4 text-gray-400" />
                     </button>

                     <button className="w-full flex items-center justify-between p-4 bg-white border-b border-gray-100 last:border-0 active:bg-gray-50 transition-colors">
                       <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                           <BarChart3 className="w-4 h-4 text-blue-600" />
                         </div>
                         <span className="text-sm font-medium text-gray-900">Cinematic Analytics</span>
                       </div>
                       <ChevronRight className="w-4 h-4 text-gray-400" />
                     </button>

                     <button className="w-full flex items-center justify-between p-4 bg-white border-b border-gray-100 last:border-0 active:bg-gray-50 transition-colors">
                       <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center">
                           <Users className="w-4 h-4 text-purple-600" />
                         </div>
                         <span className="text-sm font-medium text-gray-900">Lead Registry</span>
                       </div>
                       <ChevronRight className="w-4 h-4 text-gray-400" />
                     </button>
                   </div>
                </div>
              </div>
            ))}

            {/* Bottom padding */}
            <div className="h-8"></div>
          </div>
        </div>

        {/* Overlay */}
        {sidebarOpen && (
          <div 
            className="absolute inset-0 bg-black/50 z-40 transition-opacity"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar Drawer */}
        <div
          className={`absolute top-0 left-0 h-full bg-white shadow-2xl z-50 transition-transform duration-300 ease-out ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          style={{ width: '85%', maxWidth: '320px' }}
        >
          <div className="h-full flex flex-col bg-white">
            {/* Menu Header */}
            <div className="px-6 pt-12 pb-6 border-b border-gray-100">
              <div className="mb-6">
                <h1 className="text-xl font-bold tracking-tight text-gray-900">URBANSHELTER</h1>
                <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Seller Portal</p>
              </div>

              {/* User Card */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                   <div className="w-12 h-12 rounded-full bg-gray-900 flex items-center justify-center text-white font-medium text-lg">
                     {state.userData.name.split(' ').map(n => n[0]).join('')}
                   </div>
                   <div className="absolute -bottom-1 -right-1 bg-white p-0.5 rounded-full">
                     <CheckCircle2 className="w-4 h-4 text-green-500" fill="white" />
                   </div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{state.userData.name}</div>
                  <div className="inline-flex items-center px-2 py-0.5 rounded-full bg-green-50 text-green-700 text-[10px] font-medium tracking-wide uppercase mt-1 border border-green-100">
                    Verified Seller
                  </div>
                </div>
              </div>

              {/* Notifications Shortcut */}
              <button 
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 active:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-1.5 bg-white rounded-md border border-gray-200 shadow-sm">
                    <Bell className="w-3.5 h-3.5 text-gray-600" />
                  </div>
                  <span className="text-xs font-medium text-gray-700">Notifications</span>
                </div>
                {unreadCount > 0 && (
                  <div className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md min-w-[20px] text-center">
                    {unreadCount}
                  </div>
                )}
              </button>
            </div>

            {/* Scrollable Menu Content */}
            <div className="flex-1 overflow-y-auto py-2">
              {/* Main Menu */}
              <div className="px-6 py-4">
                <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-3 pl-2">Main Menu</div>
                <nav className="space-y-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeNav === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all relative group ${
                          isActive 
                            ? 'bg-green-50/50 text-green-700' 
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                      >
                        {isActive && (
                          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-green-600 rounded-r-full" />
                        )}
                        <Icon className={`w-5 h-5 ${isActive ? 'text-green-600' : 'text-gray-400 group-hover:text-gray-600'}`} strokeWidth={1.5} />
                        <span className={`text-sm ${isActive ? 'font-medium' : 'font-normal'}`}>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Language Selector */}
              <div className="px-6 py-4 border-t border-gray-50">
                <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-3 pl-2">Language</div>
                <div className="relative">
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 appearance-none focus:outline-none focus:border-green-500 transition-colors"
                  >
                    <option value="English">English</option>
                    <option value="Hindi">हिंदी (Hindi)</option>
                    <option value="Marathi">मराठी (Marathi)</option>
                  </select>
                  <Globe className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Support Section */}
              <div className="px-6 py-4 border-t border-gray-50">
                <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-3 pl-2">Support</div>
                <div className="space-y-1">
                  <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
                    <HelpCircle className="w-5 h-5 text-gray-400" strokeWidth={1.5} />
                    <span className="text-sm">Help Center</span>
                  </button>
                  <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
                    <MessageCircle className="w-5 h-5 text-gray-400" strokeWidth={1.5} />
                    <span className="text-sm">Live Chat</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-6 border-t border-gray-100 bg-gray-50/30">
              <div className="space-y-2">
                <button 
                  onClick={() => {
                    setSidebarOpen(false);
                    navigate('home-buy');
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 text-sm font-medium text-gray-700 hover:text-gray-900 bg-white border border-gray-200 rounded-lg shadow-sm active:scale-[0.98] transition-all"
                >
                  <Home className="w-4 h-4" />
                  Go Home
                </button>
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 py-3 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg active:scale-[0.98] transition-all"
                >
                  <LogOut className="w-4 h-4" />
                  Log Out
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* QR Code Modal */}
        {showQRModal && (
          <>
            <div 
              className="absolute inset-0 bg-black/50 z-50"
              onClick={() => setShowQRModal(false)}
            />
            <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 z-50 animate-slide-up">
              <div className="flex flex-col items-center text-center mb-6">
                <h3 className="text-lg mb-4">QR Code</h3>
                <div className="w-[250px] h-[250px] bg-white border-2 border-gray-200 p-4 mb-4">
                  <img 
                    src="https://api.qrserver.com/v1/create-qr-code/?size=600x600&data=https://urbanshelter.com/ref/USER123ABC"
                    alt="QR Code"
                    className="w-full h-full"
                  />
                </div>
                <p className="text-sm text-gray-600">Scan to access your referral link</p>
              </div>
              <div className="space-y-3">
                <a
                  href="https://api.qrserver.com/v1/create-qr-code/?size=600x600&data=https://urbanshelter.com/ref/USER123ABC"
                  download="urbanshelter-qr-USER123ABC.png"
                  className="w-full bg-gray-900 text-white rounded-xl flex items-center justify-center gap-2 active:bg-gray-800 transition-colors"
                  style={{ minHeight: '48px' }}
                >
                  <Download className="w-4 h-4" />
                  Download QR Code
                </a>
                <button
                  onClick={() => setShowQRModal(false)}
                  className="w-full bg-gray-100 text-gray-900 rounded-xl active:bg-gray-200 transition-colors"
                  style={{ minHeight: '48px' }}
                >
                  Close
                </button>
              </div>
            </div>
          </>
        )}

        {/* Logout Confirmation Bottom Sheet */}
        {showLogoutConfirm && (
          <>
            <div 
              className="absolute inset-0 bg-black/50 z-50"
              onClick={() => setShowLogoutConfirm(false)}
            />
            <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 z-50 animate-slide-up">
              <div className="flex flex-col items-center text-center mb-6">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                  <LogOut className="w-6 h-6 text-gray-400" />
                </div>
                <h3 className="text-lg mb-2">Logout</h3>
                <p className="text-sm text-gray-600">Are you sure you want to logout?</p>
              </div>
              <div className="space-y-3">
                <button
                  onClick={confirmLogout}
                  className="w-full bg-red-600 text-white rounded-xl active:bg-red-700 transition-colors"
                  style={{ minHeight: '48px' }}
                >
                  Logout
                </button>
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  className="w-full bg-gray-100 text-gray-900 rounded-xl active:bg-gray-200 transition-colors"
                  style={{ minHeight: '48px' }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </IPhoneFrame>
  );
}