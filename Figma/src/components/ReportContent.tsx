import { useState } from 'react';
import { 
  ArrowLeft,
  Download, 
  TrendingUp,
  Users,
  FileText,
  Calendar,
  Loader2
} from 'lucide-react';

interface ReportContentProps {
  availableBalance: number;
  pendingAmount: number;
  onWithdraw: () => void;
  exportingReport: boolean;
  onExportReport: () => void;
  dateRange: string;
  onDateRangeChange: (value: string) => void;
  showFilterPanel: boolean;
  onToggleFilter: () => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  earningsFilter: string;
  onEarningsFilterChange: (value: string) => void;
  sortOption: string;
  onSortOptionChange: (value: string) => void;
  expandedSeller: string | null;
  onToggleSeller: (id: string) => void;
  onBackToDashboard: () => void;
}

export default function ReportContent({
  onBackToDashboard,
}: ReportContentProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [downloadingReports, setDownloadingReports] = useState<{ [key: string]: boolean }>({});

  // Reports data
  const allReports = [
    {
      id: 'jan-2025',
      title: 'January 2025 Monthly Report',
      dateRange: '1 Jan 2025 - 31 Jan 2025',
      status: 'Final',
      type: 'monthly',
      metrics: {
        clicks: 1247,
        trials: 38,
        subscriptions: 12,
        conversionRate: 0.96
      }
    },
    {
      id: 'q4-2024',
      title: 'Q4 2024 Quarterly Report',
      dateRange: '1 Oct 2024 - 31 Dec 2024',
      status: 'Final',
      type: 'quarterly',
      metrics: {
        clicks: 3892,
        trials: 127,
        subscriptions: 35,
        conversionRate: 0.90
      }
    },
    {
      id: 'dec-2024',
      title: 'December 2024 Monthly Report',
      dateRange: '1 Dec 2024 - 31 Dec 2024',
      status: 'Draft',
      type: 'monthly',
      metrics: {
        clicks: 1156,
        trials: 42,
        subscriptions: 9,
        conversionRate: 0.78
      }
    },
    {
      id: 'nov-2024',
      title: 'November 2024 Monthly Report',
      dateRange: '1 Nov 2024 - 30 Nov 2024',
      status: 'Final',
      type: 'monthly',
      metrics: {
        clicks: 982,
        trials: 34,
        subscriptions: 11,
        conversionRate: 1.12
      }
    },
    {
      id: '2024-annual',
      title: '2024 Annual Report',
      dateRange: '1 Jan 2024 - 31 Dec 2024',
      status: 'Final',
      type: 'annual',
      metrics: {
        clicks: 12847,
        trials: 456,
        subscriptions: 128,
        conversionRate: 1.00
      }
    },
  ];

  // Filter reports based on active tab
  const filteredReports = activeTab === 'all' 
    ? allReports 
    : allReports.filter(report => report.type === activeTab);

  const handleDownloadReport = async (reportId: string, reportTitle: string) => {
    setDownloadingReports(prev => ({ ...prev, [reportId]: true }));
    
    // Simulate PDF generation
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setDownloadingReports(prev => ({ ...prev, [reportId]: false }));
    
    // Show success message
    alert(`${reportTitle} downloaded successfully!`);
  };

  return (
    <div className="relative">
      {/* BACK BUTTON */}
      <button
        onClick={onBackToDashboard}
        className="inline-flex items-center gap-2 h-11 px-0 mb-5 text-gray-600 active:text-gray-900 active:scale-98 transition-all"
        style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.1em' }}
      >
        <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
        <span>BACK TO DASHBOARD</span>
      </button>

      {/* PAGE HEADER */}
      <div className="mb-8">
        <h1 className="mb-2" style={{ fontSize: '28px', fontFamily: 'Libre Baskerville, serif', fontWeight: 300, lineHeight: 1.2, color: '#111827' }}>
          Performance Reports
        </h1>
        <p className="text-sm text-gray-500 mb-6" style={{ lineHeight: 1.5 }}>
          Comprehensive analytics and downloadable reports of your referral activities
        </p>
      </div>

      {/* QUICK STATS CARDS */}
      <div className="space-y-4 mb-8">
        {/* Card 1: This Month */}
        <div className="bg-white border border-gray-200 p-5 active:bg-gray-50 active:border-gray-900 transition-all">
          <div className="w-10 h-10 border border-gray-300 flex items-center justify-center mb-4">
            <TrendingUp className="w-5 h-5 text-gray-900" strokeWidth={1.5} />
          </div>
          <div className="text-xs text-gray-500 uppercase tracking-wider mb-2" style={{ letterSpacing: '0.1em' }}>
            This Month
          </div>
          <div className="text-4xl mb-1" style={{ fontWeight: 300, color: '#111827', lineHeight: 1.1 }}>
            12
          </div>
          <div className="text-xs text-gray-600">Subscriptions</div>
        </div>

        {/* Card 2: Total Clicks */}
        <div className="bg-white border border-gray-200 p-5 active:bg-gray-50 active:border-gray-900 transition-all">
          <div className="w-10 h-10 border border-gray-300 flex items-center justify-center mb-4">
            <Users className="w-5 h-5 text-gray-900" strokeWidth={1.5} />
          </div>
          <div className="text-xs text-gray-500 uppercase tracking-wider mb-2" style={{ letterSpacing: '0.1em' }}>
            Total Clicks
          </div>
          <div className="text-4xl mb-1" style={{ fontWeight: 300, color: '#111827', lineHeight: 1.1 }}>
            324
          </div>
          <div className="text-xs text-gray-600">This month</div>
        </div>

        {/* Card 3: Conversion Rate */}
        <div className="bg-white border border-gray-200 p-5 active:bg-gray-50 active:border-gray-900 transition-all">
          <div className="w-10 h-10 border border-gray-300 flex items-center justify-center mb-4">
            <FileText className="w-5 h-5 text-gray-900" strokeWidth={1.5} />
          </div>
          <div className="text-xs text-gray-500 uppercase tracking-wider mb-2" style={{ letterSpacing: '0.1em' }}>
            Conv. Rate
          </div>
          <div className="text-4xl mb-1" style={{ fontWeight: 300, color: '#111827', lineHeight: 1.1 }}>
            3.7%
          </div>
          <div className="text-xs text-gray-600">Avg this month</div>
        </div>

        {/* Card 4: Reports */}
        <div className="bg-white border border-gray-200 p-5 active:bg-gray-50 active:border-gray-900 transition-all">
          <div className="w-10 h-10 border border-gray-300 flex items-center justify-center mb-4">
            <Calendar className="w-5 h-5 text-gray-900" strokeWidth={1.5} />
          </div>
          <div className="text-xs text-gray-500 uppercase tracking-wider mb-2" style={{ letterSpacing: '0.1em' }}>
            Reports
          </div>
          <div className="text-4xl mb-1" style={{ fontWeight: 300, color: '#111827', lineHeight: 1.1 }}>
            {allReports.length}
          </div>
          <div className="text-xs text-gray-600">Available</div>
        </div>
      </div>

      {/* FILTER TABS */}
      <div className="mb-6 overflow-x-auto pb-1 -mx-5 px-5" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <style>{`
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
        `}</style>
        <div className="flex gap-2 hide-scrollbar" style={{ scrollSnapType: 'x mandatory' }}>
          {[
            { id: 'all', label: 'All Reports' },
            { id: 'monthly', label: 'Monthly' },
            { id: 'quarterly', label: 'Quarterly' },
            { id: 'annual', label: 'Annual' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 h-11 px-5 border transition-all active:scale-98 ${
                activeTab === tab.id
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-600 border-gray-200 active:border-gray-900'
              }`}
              style={{ 
                fontSize: '11px', 
                fontWeight: 500, 
                letterSpacing: '0.1em',
                minWidth: '100px',
                scrollSnapAlign: 'start',
                whiteSpace: 'nowrap'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* REPORTS LIST */}
      <div className="space-y-4 mb-8">
        {filteredReports.length === 0 ? (
          // Empty State
          <div className="text-center py-16">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" strokeWidth={1.5} />
            <div className="text-sm text-gray-900 mb-2">No {activeTab} reports available yet</div>
            <div className="text-xs text-gray-500">Reports are generated automatically</div>
          </div>
        ) : (
          filteredReports.map((report) => {
            const isDownloading = downloadingReports[report.id];
            
            return (
              <div
                key={report.id}
                className="bg-white border border-gray-200 p-5 active:bg-gray-50 active:border-gray-900 transition-all"
              >
                {/* Row 1: Title + Status */}
                <div className="flex items-start gap-3 flex-wrap mb-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg mb-1" style={{ fontWeight: 300, lineHeight: 1.3 }}>
                      {report.title}
                    </h3>
                  </div>
                  <span
                    className={`flex-shrink-0 px-3 py-1 text-xs border ${
                      report.status === 'Final'
                        ? 'bg-gray-900 text-white border-gray-900'
                        : 'bg-gray-100 text-gray-700 border-gray-300'
                    }`}
                    style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '0.1em' }}
                  >
                    {report.status.toUpperCase()}
                  </span>
                </div>

                {/* Row 2: Date Range */}
                <div className="text-sm text-gray-600 mb-5">
                  {report.dateRange}
                </div>

                {/* Row 3: Metrics Grid */}
                <div className="grid grid-cols-2 gap-4 pt-5 border-t border-gray-200 mb-5">
                  {/* Link Clicks */}
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-2" style={{ letterSpacing: '0.05em' }}>
                      Link Clicks
                    </div>
                    <div className="text-3xl" style={{ fontWeight: 300, lineHeight: 1.1 }}>
                      {report.metrics.clicks.toLocaleString()}
                    </div>
                  </div>

                  {/* Trials Started */}
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-2" style={{ letterSpacing: '0.05em' }}>
                      Trials Started
                    </div>
                    <div className="text-3xl" style={{ fontWeight: 300, lineHeight: 1.1 }}>
                      {report.metrics.trials}
                    </div>
                  </div>

                  {/* Subscriptions */}
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-2" style={{ letterSpacing: '0.05em' }}>
                      Subscriptions
                    </div>
                    <div className="text-3xl" style={{ fontWeight: 300, lineHeight: 1.1 }}>
                      {report.metrics.subscriptions}
                    </div>
                  </div>

                  {/* Conversion Rate */}
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-2" style={{ letterSpacing: '0.05em' }}>
                      Conv. Rate
                    </div>
                    <div className="text-3xl" style={{ fontWeight: 300, lineHeight: 1.1 }}>
                      {report.metrics.conversionRate}%
                    </div>
                  </div>
                </div>

                {/* Row 4: Download Button */}
                <button
                  onClick={() => handleDownloadReport(report.id, report.title)}
                  disabled={isDownloading}
                  className="w-full h-13 bg-gray-900 text-white flex items-center justify-center gap-2 active:bg-gray-800 active:scale-98 transition-all disabled:bg-gray-600 disabled:cursor-not-allowed"
                  style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.1em' }}
                >
                  {isDownloading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} />
                      <span>GENERATING...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" strokeWidth={1.5} />
                      <span>DOWNLOAD PDF</span>
                    </>
                  )}
                </button>
              </div>
            );
          })
        )}
      </div>

      {/* INFO CARD */}
      <div className="bg-gray-50 border border-gray-200 p-6 mb-8">
        <div className="text-xs text-gray-500 uppercase tracking-wider mb-5" style={{ letterSpacing: '0.05em' }}>
          Report Information
        </div>
        <div className="space-y-3 text-sm text-gray-700" style={{ lineHeight: 1.6 }}>
          <div className="flex gap-2">
            <span className="text-gray-500">•</span>
            <span>Monthly reports are generated on the 1st of each month</span>
          </div>
          <div className="flex gap-2">
            <span className="text-gray-500">•</span>
            <span>Quarterly reports are available for commission calculation</span>
          </div>
          <div className="flex gap-2">
            <span className="text-gray-500">•</span>
            <span>All reports include detailed breakdown of clicks, trials, and conversions</span>
          </div>
          <div className="flex gap-2">
            <span className="text-gray-500">•</span>
            <span>Download reports as PDF for your records</span>
          </div>
          <div className="flex gap-2">
            <span className="text-gray-500">•</span>
            <span>Reports show performance metrics for each referral link</span>
          </div>
        </div>
      </div>
    </div>
  );
}
