import { useState } from 'react';
import { Download, ChevronDown, TrendingUp, CheckCircle2, Filter, ChevronRight, DollarSign, CreditCard, AlertCircle, Loader2 } from 'lucide-react';

interface EarningsContentProps {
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
}

export default function EarningsContent({
  availableBalance,
  pendingAmount,
  onWithdraw,
  exportingReport,
  onExportReport,
  dateRange,
  onDateRangeChange,
  showFilterPanel,
  onToggleFilter,
  statusFilter,
  onStatusFilterChange,
  earningsFilter,
  onEarningsFilterChange,
  sortOption,
  onSortOptionChange,
  expandedSeller,
  onToggleSeller
}: EarningsContentProps) {

  // Mock seller data
  const sellers = [
    { id: '1', name: 'Amit Deshmukh', joinDate: 'Dec 2024', status: 'Subscribed', duration: '3 months', totalPaid: 3750, monthlyCommission: 1250, plan: 'Premium', nextBilling: '15 Feb 2025', paymentMethod: 'UPI' },
    { id: '2', name: 'Priya Sharma', joinDate: 'Nov 2024', status: 'Subscribed', duration: '4 months', totalPaid: 5000, monthlyCommission: 1250, plan: 'Premium', nextBilling: '12 Feb 2025', paymentMethod: 'Card' },
    { id: '3', name: 'Sanjay Kumar', joinDate: 'Jan 2025', status: 'Active Trial', duration: '12 days left', totalPaid: 0, monthlyCommission: 1000, plan: 'Trial', nextBilling: '28 Jan 2025', paymentMethod: '-' },
  ];

  const transactions = [
    { date: '15 Jan 2025', seller: 'Amit Deshmukh', plan: 'Premium', amount: 1250, commission: 250, status: 'Paid', txnId: 'TXN12345678' },
    { date: '12 Jan 2025', seller: 'Priya Sharma', plan: 'Premium', amount: 1250, commission: 250, status: 'Paid', txnId: 'TXN12345679' },
    { date: '10 Jan 2025', seller: 'Rahul Verma', plan: 'Basic', amount: 800, commission: 160, status: 'Paid', txnId: 'TXN12345680' },
  ];

  const withdrawals = [
    { date: '5 Jan 2025', amount: 15000, bank: 'HDFC Bank ••••1234', status: 'Completed', txnId: 'WTH12345678' },
    { date: '20 Dec 2024', amount: 12000, bank: 'HDFC Bank ••••1234', status: 'Completed', txnId: 'WTH12345679' },
  ];

  return (
    <>
      {/* Page Header */}
      <div className="mb-6">
        <h2 className="text-2xl mb-2" style={{ fontFamily: 'Georgia, serif', fontWeight: 300, lineHeight: 1.2 }}>
          Earnings & Wallet
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          Transparent tracking of all your commissions and payouts
        </p>

        {/* Action Buttons */}
        <div className="flex gap-3 mb-8">
          <button
            onClick={onExportReport}
            disabled={exportingReport}
            className="flex-1 border border-gray-200 bg-white flex items-center justify-center gap-2 text-xs uppercase tracking-wider active:border-gray-900 active:bg-gray-50 transition-all disabled:opacity-50"
            style={{ minHeight: '48px', letterSpacing: '0.1em' }}
          >
            {exportingReport ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>GENERATING...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>EXPORT REPORT</span>
              </>
            )}
          </button>

          <div className="relative flex-1">
            <select
              value={dateRange}
              onChange={(e) => onDateRangeChange(e.target.value)}
              className="w-full border border-gray-200 bg-white text-xs uppercase tracking-wider appearance-none px-4 pr-10 focus:border-gray-900 focus:outline-none cursor-pointer"
              style={{ minHeight: '48px', letterSpacing: '0.1em' }}
            >
              <option value="last-30-days">Last 30 Days</option>
              <option value="last-quarter">Last Quarter</option>
              <option value="last-year">Last Year</option>
              <option value="all-time">All Time</option>
            </select>
            <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Wallet Cards Grid */}
      <div className="space-y-5 mb-8">
        {/* Main Wallet Card (Black) */}
        <div className="bg-gray-900 text-white p-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="text-xs text-gray-400 uppercase tracking-wider mb-3">Available Balance</div>
              <div className="text-4xl mb-2" style={{ fontFamily: 'Georgia, serif', fontWeight: 300, lineHeight: 1.1 }}>
                ₹{availableBalance.toLocaleString()}
              </div>
              <div className="text-sm text-gray-400">Ready to withdraw</div>
            </div>
            <div className="w-12 h-12 bg-white/10 backdrop-blur-sm flex items-center justify-center">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>

          {/* Mini Stats Cards */}
          <div className="space-y-3 mb-6">
            <div className="bg-white/5 border border-white/10 backdrop-blur-sm p-4">
              <div className="text-xs text-gray-400 uppercase tracking-wider mb-2">Pending</div>
              <div className="text-2xl mb-1" style={{ fontWeight: 300 }}>₹{pendingAmount.toLocaleString()}</div>
              <div className="text-xs text-gray-400">Processing</div>
            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-sm p-4">
              <div className="text-xs text-gray-400 uppercase tracking-wider mb-2">This Month</div>
              <div className="text-2xl mb-1" style={{ fontWeight: 300 }}>₹45,200</div>
              <div className="text-xs text-gray-400">Jan 2025</div>
            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-sm p-4">
              <div className="text-xs text-gray-400 uppercase tracking-wider mb-2">Lifetime</div>
              <div className="text-2xl mb-1" style={{ fontWeight: 300 }}>₹2,15,800</div>
              <div className="text-xs text-gray-400">Total earned</div>
            </div>
          </div>

          {/* Withdraw Button */}
          <button
            onClick={onWithdraw}
            disabled={availableBalance < 500}
            className="w-full bg-white text-gray-900 uppercase text-xs tracking-wider flex items-center justify-center gap-2 active:bg-gray-100 transition-all disabled:opacity-50"
            style={{ minHeight: '52px', fontWeight: 500, letterSpacing: '0.1em' }}
          >
            <Download className="w-4 h-4" />
            Withdraw Money
          </button>
        </div>

        {/* Active Sellers & Total Paid Out */}
        <div className="grid grid-cols-2 gap-5">
          <div className="border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 border border-gray-300 flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Active Sellers</div>
            <div className="text-3xl mb-2" style={{ fontWeight: 300 }}>12</div>
            <div className="text-xs text-gray-600 space-y-1">
              <div>Total Sellers: 12</div>
              <div className="font-medium">Monthly: ₹20,492</div>
            </div>
          </div>

          <div className="border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 border border-gray-300 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            </div>
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Total Paid Out</div>
            <div className="text-3xl mb-2" style={{ fontWeight: 300 }}>₹2.1L</div>
            <div className="text-xs text-gray-600 space-y-1">
              <div>This Month: ₹15,600</div>
              <div>Last Month: ₹12,800</div>
            </div>
          </div>
        </div>
      </div>

      {/* Monthly Earnings Trend */}
      <div className="border border-gray-200 p-6 mb-8">
        <div className="text-xs text-gray-500 uppercase tracking-wider mb-5">Monthly Earnings Trend</div>
        
        <div className="space-y-4">
          {[
            { month: 'January 2025', amount: 15600, percent: 100 },
            { month: 'December 2024', amount: 12800, percent: 82 },
            { month: 'November 2024', amount: 11200, percent: 72 },
            { month: 'October 2024', amount: 9800, percent: 63 },
            { month: 'September 2024', amount: 8500, percent: 54 },
          ].map((item, idx) => (
            <div key={idx}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">{item.month}</span>
                <span className="text-sm font-medium">₹{item.amount.toLocaleString()}</span>
              </div>
              <div className="w-full h-2 bg-gray-100">
                <div className="h-full bg-gray-900 transition-all duration-1000" style={{ width: `${item.percent}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Seller Transactions */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm uppercase tracking-wider text-gray-500">Seller Transactions</h3>
          <button
            onClick={onToggleFilter}
            className={`w-12 h-12 border ${showFilterPanel ? 'border-gray-900 bg-gray-900 text-white' : 'border-gray-300 text-gray-700'} flex items-center justify-center active:scale-95 transition-all`}
          >
            <Filter className="w-4 h-4" />
          </button>
        </div>

        {/* Filter Panel */}
        {showFilterPanel && (
          <div className="border border-gray-200 bg-white p-5 mb-4 space-y-5">
            {/* Status Filter */}
            <div>
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-3">Status</div>
              <div className="space-y-2">
                {[
                  { value: 'all', label: 'All (156)' },
                  { value: 'subscribed', label: 'Subscribed (12)' },
                  { value: 'trial', label: 'Active Trial (26)' },
                  { value: 'registered', label: 'Registered (118)' },
                ].map((option) => (
                  <label key={option.value} className="flex items-center gap-3 p-3 active:bg-gray-50 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      value={option.value}
                      checked={statusFilter === option.value}
                      onChange={(e) => onStatusFilterChange(e.target.value)}
                      className="w-5 h-5"
                    />
                    <span className="text-sm">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Earnings Filter */}
            <div>
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-3">Earnings</div>
              <div className="space-y-2">
                {[
                  { value: 'all', label: 'All Earnings' },
                  { value: 'high', label: 'High (₹1,000+/mo)' },
                  { value: 'medium', label: 'Medium (₹500-999/mo)' },
                  { value: 'low', label: 'Low (₹1-499/mo)' },
                ].map((option) => (
                  <label key={option.value} className="flex items-center gap-3 p-3 active:bg-gray-50 cursor-pointer">
                    <input
                      type="radio"
                      name="earnings"
                      value={option.value}
                      checked={earningsFilter === option.value}
                      onChange={(e) => onEarningsFilterChange(e.target.value)}
                      className="w-5 h-5"
                    />
                    <span className="text-sm">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Apply Button */}
            <button
              onClick={onToggleFilter}
              className="w-full bg-gray-900 text-white uppercase text-xs tracking-wider active:bg-gray-800 transition-all"
              style={{ minHeight: '48px', letterSpacing: '0.1em' }}
            >
              Apply Filters
            </button>
          </div>
        )}

        {/* Seller Cards */}
        <div className="space-y-3">
          {sellers.map((seller) => (
            <div
              key={seller.id}
              className="border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => onToggleSeller(seller.id)}
                className="w-full p-5 text-left active:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-sm font-medium mb-1">{seller.name}</div>
                    <div className="text-xs text-gray-500">Joined {seller.joinDate}</div>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 text-gray-400 transition-transform ${expandedSeller === seller.id ? 'rotate-90' : ''}`}
                  />
                </div>

                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs px-3 py-1 border ${
                    seller.status === 'Subscribed' ? 'border-green-500 text-green-600' :
                    seller.status === 'Active Trial' ? 'border-blue-500 text-blue-600' :
                    'border-yellow-500 text-yellow-600'
                  }`}>
                    {seller.status}
                  </span>
                  <span className="text-xs text-gray-600">{seller.duration}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Total Paid</span>
                  <div className="text-right">
                    <div className="text-base font-medium">₹{seller.totalPaid.toLocaleString()}</div>
                    {seller.totalPaid > 0 && (
                      <div className="text-xs text-gray-500">
                        {seller.duration} × ₹{seller.monthlyCommission.toLocaleString()}/mo
                      </div>
                    )}
                  </div>
                </div>
              </button>

              {/* Expanded Details */}
              {expandedSeller === seller.id && (
                <div className="border-t border-gray-200 bg-gray-50 p-5">
                  <div className="text-xs uppercase tracking-wider text-gray-500 mb-4">Subscription Details</div>
                  
                  <div className="space-y-3 mb-5">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Plan Amount</span>
                      <span>₹{seller.monthlyCommission}/month</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Your Commission</span>
                      <span className="font-medium">₹{(seller.monthlyCommission * 0.2).toFixed(0)}/month</span>
                    </div>
                    {seller.nextBilling !== '-' && (
                      <>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Next Billing</span>
                          <span>{seller.nextBilling}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Payment Method</span>
                          <span>{seller.paymentMethod}</span>
                        </div>
                      </>
                    )}
                    <div className="flex justify-between text-sm pt-3 border-t border-gray-200">
                      <span className="text-gray-600">Total Earned</span>
                      <span className="font-medium">₹{(seller.totalPaid * 0.2).toFixed(0)}</span>
                    </div>
                  </div>

                  {seller.status === 'Active Trial' && (
                    <div className="bg-yellow-50 border border-yellow-200 p-4 text-xs text-yellow-900">
                      Trial ending soon! Follow up with {seller.name.split(' ')[0]} to convert to paid subscription.
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Commission Transaction History */}
      <div className="border border-gray-200 mb-8">
        <div className="bg-gray-50 px-5 py-4 border-b border-gray-200">
          <div className="text-xs uppercase tracking-wider text-gray-500">Commission Transaction History</div>
        </div>
        
        <div className="divide-y divide-gray-200">
          {transactions.map((txn, idx) => (
            <div key={idx} className="p-4 active:bg-gray-50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">{txn.date}</span>
                <span className="text-base font-medium">₹{txn.commission.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">{txn.seller}</span>
                <span className="text-xs px-2 py-1 border border-gray-300">{txn.plan}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">{txn.txnId}</span>
                <span className="text-xs px-2 py-1 bg-green-50 text-green-600 border border-green-200">{txn.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Withdrawal History */}
      <div className="border border-gray-200 mb-8">
        <div className="bg-gray-50 px-5 py-4 border-b border-gray-200">
          <div className="text-xs uppercase tracking-wider text-gray-500">Withdrawal History</div>
        </div>
        
        <div className="divide-y divide-gray-200">
          {withdrawals.map((withdrawal, idx) => (
            <div key={idx} className="p-4 active:bg-gray-50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">{withdrawal.date}</span>
                <span className="text-base font-medium">₹{withdrawal.amount.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">{withdrawal.bank}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">{withdrawal.txnId}</span>
                <span className="text-xs px-2 py-1 bg-green-50 text-green-600 border border-green-200">{withdrawal.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
