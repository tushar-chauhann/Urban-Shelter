import { 
  Copy, 
  CheckCircle, 
  Link2, 
  Globe, 
  QrCode, 
  Mail, 
  Download, 
  Loader2,
  ChevronDown
} from 'lucide-react';

interface ReferralLinksContentProps {
  linkCopied: boolean;
  handleCopyLink: () => void;
  expandedSource: string | null;
  toggleSource: (sourceId: string) => void;
  handleWhatsAppShare: () => void;
  handleGenerateQR: () => void;
  handleDownloadReport: () => void;
  downloadingReport: boolean;
}

export default function ReferralLinksContent({
  linkCopied,
  handleCopyLink,
  expandedSource,
  toggleSource,
  handleWhatsAppShare,
  handleGenerateQR,
  handleDownloadReport,
  downloadingReport,
}: ReferralLinksContentProps) {
  return (
    <>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-[28px] mb-2" style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 300, lineHeight: 1.2 }}>
          Referral Link Management
        </h1>
        <p className="text-sm text-gray-500" style={{ lineHeight: 1.5 }}>
          Track your unique referral link performance and traffic sources
        </p>
      </div>

      {/* Primary Referral Link Card */}
      <div className="border border-gray-200 p-6 mb-8">
        <div className="text-[11px] text-gray-500 uppercase mb-5" style={{ letterSpacing: '0.05em' }}>
          Your Unique Referral Link
        </div>

        {/* Link Display & Copy Button */}
        <div className="flex flex-col gap-3 mb-5">
          <div 
            className="w-full px-5 py-4 bg-gray-50 border border-gray-200 text-[13px] text-gray-900 break-all"
            style={{ fontFamily: "'Monaco', 'Courier New', monospace", lineHeight: 1.5, minHeight: '52px' }}
          >
            https://urbanshelter.com/ref/USER123ABC
          </div>
          
          <button
            onClick={handleCopyLink}
            className={`w-full flex items-center justify-center gap-2 uppercase text-xs transition-all active:scale-98 ${
              linkCopied 
                ? 'bg-green-600 text-white' 
                : 'bg-gray-900 text-white active:bg-gray-800'
            }`}
            style={{ 
              minHeight: '52px', 
              fontWeight: 500, 
              letterSpacing: '0.1em',
              transition: 'background-color 200ms, transform 100ms'
            }}
          >
            {linkCopied ? (
              <>
                <CheckCircle className="w-4 h-4" strokeWidth={1.5} />
                COPIED!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" strokeWidth={1.5} />
                COPY LINK
              </>
            )}
          </button>
        </div>

        {/* Performance Overview Grid */}
        <div className="pt-5 mt-5 border-t border-gray-200 space-y-4">
          {[
            { label: 'Total Clicks', value: '1,247', subtext: '+18% vs last week' },
            { label: 'Registrations', value: '156', subtext: '12.5% conversion' },
            { label: 'Active Subscriptions', value: '12', subtext: 'Earning commissions' },
            { label: 'Total Earnings', value: '₹2,15,800', subtext: 'Lifetime' },
          ].map((stat, idx, arr) => (
            <div 
              key={idx} 
              className={`py-4 ${idx < arr.length - 1 ? 'border-b border-gray-100' : ''}`}
            >
              <div className="text-[11px] text-gray-500 mb-2">{stat.label}</div>
              <div className="text-[28px] mb-1" style={{ fontWeight: 300, lineHeight: 1.1 }}>
                {stat.value}
              </div>
              <div className="text-[11px] text-gray-500">{stat.subtext}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Traffic Source Analytics */}
      <div className="border border-gray-200 p-6 mb-8">
        <div className="text-[11px] text-gray-500 uppercase mb-6" style={{ letterSpacing: '0.05em' }}>
          Traffic Source Analytics
        </div>
        <div className="text-[13px] text-gray-600 mb-6">
          Where your clicks are coming from
        </div>

        <div className="space-y-6">
          {/* WhatsApp Source */}
          <div className="pb-6 border-b border-gray-100">
            <button 
              onClick={() => toggleSource('whatsapp')}
              className="w-full active:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 border border-gray-200 flex items-center justify-center flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-gray-900">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div className="flex-1 text-left">
                  <div className="text-sm mb-0.5" style={{ fontWeight: 500 }}>WhatsApp</div>
                  <div className="text-[11px] text-gray-500">Groups, Personal Chats, Status</div>
                </div>
                <div className="text-right">
                  <div className="text-[28px] mb-1" style={{ fontWeight: 500, lineHeight: 1.1 }}>687</div>
                  <div className="text-[11px] text-gray-500">55.1% of total</div>
                </div>
              </div>
            </button>
            <div className="w-full h-2 bg-gray-100 mt-3 overflow-hidden">
              <div 
                className="h-2 bg-gray-900 transition-all duration-1000 ease-out" 
                style={{ width: expandedSource === 'whatsapp' || expandedSource === null ? '55.1%' : '55.1%' }}
              ></div>
            </div>
            
            {expandedSource === 'whatsapp' && (
              <div className="mt-4 pt-4 border-t border-gray-100 space-y-3 animate-in slide-in-from-top duration-300">
                {[
                  { label: 'Personal Chats', value: '412 clicks' },
                  { label: 'WhatsApp Groups', value: '203 clicks' },
                  { label: 'WhatsApp Status', value: '72 clicks' },
                ].map((item, idx, arr) => (
                  <div 
                    key={idx} 
                    className={`py-3 ${idx < arr.length - 1 ? 'border-b border-gray-50' : ''}`}
                  >
                    <div className="text-[11px] text-gray-500 mb-1">{item.label}</div>
                    <div className="text-[13px] text-gray-900">{item.value}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Direct Link Source */}
          <div className="pb-6 border-b border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 border border-gray-200 flex items-center justify-center flex-shrink-0">
                <Link2 className="w-5 h-5 text-gray-900" strokeWidth={1.5} />
              </div>
              <div className="flex-1 text-left">
                <div className="text-sm mb-0.5" style={{ fontWeight: 500 }}>Direct Link</div>
                <div className="text-[11px] text-gray-500">Copied & shared directly</div>
              </div>
              <div className="text-right">
                <div className="text-[28px] mb-1" style={{ fontWeight: 500, lineHeight: 1.1 }}>286</div>
                <div className="text-[11px] text-gray-500">22.9% of total</div>
              </div>
            </div>
            <div className="w-full h-2 bg-gray-100 mt-3 overflow-hidden">
              <div className="h-2 bg-gray-900 transition-all duration-1000 ease-out" style={{ width: '22.9%' }}></div>
            </div>
          </div>

          {/* Social Media Source */}
          <div className="pb-6 border-b border-gray-100">
            <button 
              onClick={() => toggleSource('social')}
              className="w-full active:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 border border-gray-200 flex items-center justify-center flex-shrink-0">
                  <Globe className="w-5 h-5 text-gray-900" strokeWidth={1.5} />
                </div>
                <div className="flex-1 text-left">
                  <div className="text-sm mb-0.5" style={{ fontWeight: 500 }}>Social Media</div>
                  <div className="text-[11px] text-gray-500">Facebook, Instagram, LinkedIn</div>
                </div>
                <div className="text-right">
                  <div className="text-[28px] mb-1" style={{ fontWeight: 500, lineHeight: 1.1 }}>174</div>
                  <div className="text-[11px] text-gray-500">14% of total</div>
                </div>
              </div>
            </button>
            <div className="w-full h-2 bg-gray-100 mt-3 overflow-hidden">
              <div className="h-2 bg-gray-900 transition-all duration-1000 ease-out" style={{ width: '14%' }}></div>
            </div>
            
            {expandedSource === 'social' && (
              <div className="mt-4 pt-4 border-t border-gray-100 space-y-3 animate-in slide-in-from-top duration-300">
                {[
                  { label: 'Facebook', value: '89 clicks' },
                  { label: 'Instagram', value: '52 clicks' },
                  { label: 'LinkedIn', value: '33 clicks' },
                ].map((item, idx, arr) => (
                  <div 
                    key={idx} 
                    className={`py-3 ${idx < arr.length - 1 ? 'border-b border-gray-50' : ''}`}
                  >
                    <div className="text-[11px] text-gray-500 mb-1">{item.label}</div>
                    <div className="text-[13px] text-gray-900">{item.value}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* QR Code Source */}
          <div className="pb-6 border-b border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 border border-gray-200 flex items-center justify-center flex-shrink-0">
                <QrCode className="w-5 h-5 text-gray-900" strokeWidth={1.5} />
              </div>
              <div className="flex-1 text-left">
                <div className="text-sm mb-0.5" style={{ fontWeight: 500 }}>QR Code</div>
                <div className="text-[11px] text-gray-500">Printed materials, posters</div>
              </div>
              <div className="text-right">
                <div className="text-[28px] mb-1" style={{ fontWeight: 500, lineHeight: 1.1 }}>62</div>
                <div className="text-[11px] text-gray-500">5% of total</div>
              </div>
            </div>
            <div className="w-full h-2 bg-gray-100 mt-3 overflow-hidden">
              <div className="h-2 bg-gray-900 transition-all duration-1000 ease-out" style={{ width: '5%' }}></div>
            </div>
          </div>

          {/* Email Source */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 border border-gray-200 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-gray-900" strokeWidth={1.5} />
              </div>
              <div className="flex-1 text-left">
                <div className="text-sm mb-0.5" style={{ fontWeight: 500 }}>Email</div>
                <div className="text-[11px] text-gray-500">Email campaigns, signatures</div>
              </div>
              <div className="text-right">
                <div className="text-[28px] mb-1" style={{ fontWeight: 500, lineHeight: 1.1 }}>38</div>
                <div className="text-[11px] text-gray-500">3% of total</div>
              </div>
            </div>
            <div className="w-full h-2 bg-gray-100 mt-3 overflow-hidden">
              <div className="h-2 bg-gray-900 transition-all duration-1000 ease-out" style={{ width: '3%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Click Performance Over Time */}
      <div className="border border-gray-200 p-6 mb-8">
        <div className="text-[11px] text-gray-500 uppercase mb-6" style={{ letterSpacing: '0.05em' }}>
          Click Performance (Last 7 Days)
        </div>

        <div className="space-y-4">
          {[
            { day: 'Monday', clicks: 234, conversions: 28 },
            { day: 'Tuesday', clicks: 189, conversions: 22 },
            { day: 'Wednesday', clicks: 156, conversions: 19 },
            { day: 'Thursday', clicks: 201, conversions: 25 },
            { day: 'Friday', clicks: 178, conversions: 21 },
            { day: 'Saturday', clicks: 143, conversions: 17 },
            { day: 'Sunday', clicks: 146, conversions: 24 },
          ].map((data, idx) => {
            const maxClicks = 234;
            const percentage = (data.clicks / maxClicks) * 100;
            
            return (
              <div key={idx}>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-[13px] text-gray-900">{data.day}</div>
                  <div className="text-[11px] text-gray-500">{data.conversions} conversions</div>
                </div>
                <div className="w-full h-10 bg-gray-100 relative overflow-hidden">
                  <div 
                    className="h-10 bg-gray-900 flex items-center justify-end pr-3 transition-all duration-1000 ease-out"
                    style={{ width: `${percentage}%` }}
                  >
                    {percentage > 20 && (
                      <span className="text-xs text-white" style={{ fontWeight: 500 }}>
                        {data.clicks}
                      </span>
                    )}
                  </div>
                  {percentage <= 20 && (
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-900" style={{ fontWeight: 500 }}>
                      {data.clicks}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Share Tools */}
      <div className="border border-gray-200 p-6 mb-8">
        <div className="text-[11px] text-gray-500 uppercase mb-5" style={{ letterSpacing: '0.05em' }}>
          Quick Share Tools
        </div>

        <div className="space-y-4">
          {/* WhatsApp Share */}
          <button
            onClick={handleWhatsAppShare}
            className="w-full border border-gray-200 p-6 flex flex-col items-center text-center active:border-gray-900 active:bg-gray-50 transition-all active:scale-98"
            style={{ minHeight: '140px' }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-gray-900 mb-3">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            <div className="text-sm mb-1" style={{ fontWeight: 500 }}>Share via WhatsApp</div>
            <div className="text-[11px] text-gray-500">Quick message template</div>
          </button>

          {/* Generate QR Code */}
          <button
            onClick={handleGenerateQR}
            className="w-full border border-gray-200 p-6 flex flex-col items-center text-center active:border-gray-900 active:bg-gray-50 transition-all active:scale-98"
            style={{ minHeight: '140px' }}
          >
            <QrCode className="w-8 h-8 text-gray-900 mb-3" strokeWidth={1.5} />
            <div className="text-sm mb-1" style={{ fontWeight: 500 }}>Generate QR Code</div>
            <div className="text-[11px] text-gray-500">For print materials</div>
          </button>

          {/* Download Analytics Report */}
          <button
            onClick={handleDownloadReport}
            disabled={downloadingReport}
            className="w-full border border-gray-200 p-6 flex flex-col items-center text-center active:border-gray-900 active:bg-gray-50 transition-all active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ minHeight: '140px' }}
          >
            {downloadingReport ? (
              <Loader2 className="w-8 h-8 text-gray-900 mb-3 animate-spin" strokeWidth={1.5} />
            ) : (
              <Download className="w-8 h-8 text-gray-900 mb-3" strokeWidth={1.5} />
            )}
            <div className="text-sm mb-1" style={{ fontWeight: 500 }}>
              {downloadingReport ? 'Generating...' : 'Download Report'}
            </div>
            <div className="text-[11px] text-gray-500">Full analytics PDF</div>
          </button>
        </div>
      </div>
    </>
  );
}
