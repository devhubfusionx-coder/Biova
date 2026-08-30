import React, { useState } from 'react';
import { 
  Landmark, 
  Check, 
  Plus, 
  Clock, 
  Building2,
  Wallet,
  ArrowDownLeft,
  Search,
  ChevronDown,
  ChevronUp,
  X,
  CheckCircle2,
  Maximize2,
  Minimize2,
  ShieldCheck,
  CreditCard,
  Zap,
  ArrowRight
} from 'lucide-react';

/**
 * PayoutsView Component
 * - 1. Top 3 Metric Cards: Horizontal Swipeable / Scroll-Snap Carousel on mobile, 3-column grid on desktop
 * - 2. Linked Bank Account Cards: Expandable / Maximizable cards with round expand buttons
 * - 3. Settlement Log: Responsive table on desktop, card list on mobile
 * - 4. Add Bank Account Modal
 */
export default function PayoutsView() {
  const [activeAccount, setActiveAccount] = useState('moniepoint');
  const [expandedAccount, setExpandedAccount] = useState('moniepoint'); // track which card is maximized
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // New account form state
  const [newBank, setNewBank] = useState('Guaranty Trust Bank (GTBank)');
  const [newAccountNumber, setNewAccountNumber] = useState('');
  const [newAccountName, setNewAccountName] = useState('');

  // Linked accounts
  const [accounts, setAccounts] = useState([
    {
      id: 'moniepoint',
      bank: 'Moniepoint Microfinance Bank',
      accountNumber: '9021882910',
      accountName: 'Tobi Adeyemi',
      isPrimary: true,
      type: 'Microfinance Bank',
      settlementSpeed: '42s Average',
      sortCode: '50515',
      dailyLimit: '₦10,000,000',
      autoTransfer: 'Instant on every sale',
      verified: true
    },
    {
      id: 'opay',
      bank: 'OPay Digital Services',
      accountNumber: '8033119820',
      accountName: 'Tobi Adeyemi',
      isPrimary: false,
      type: 'Digital Wallet',
      settlementSpeed: '49s Average',
      sortCode: '99999',
      dailyLimit: '₦5,000,000',
      autoTransfer: 'Instant on every sale',
      verified: true
    },
    {
      id: 'access',
      bank: 'Access Bank PLC',
      accountNumber: '0129844210',
      accountName: 'Tobi Adeyemi',
      isPrimary: false,
      type: 'Commercial Bank',
      settlementSpeed: '55s Average',
      sortCode: '044150',
      dailyLimit: '₦20,000,000',
      autoTransfer: 'Instant on every sale',
      verified: true
    }
  ]);

  // Settlement Log
  const settlements = [
    {
      id: 'SET-9912',
      amount: '₦8,500.00',
      product: 'UI/UX Design Masterclass',
      bank: 'Moniepoint Microfinance Bank',
      accountNumber: '•••2910',
      settledIn: '42s',
      date: 'Aug 28, 2026',
      time: '2:45 PM',
      status: 'Settled',
      fee: '₦0.00'
    },
    {
      id: 'SET-9911',
      amount: '₦15,000.00',
      product: 'Agency OS Notion Workspace',
      bank: 'Moniepoint Microfinance Bank',
      accountNumber: '•••2910',
      settledIn: '38s',
      date: 'Aug 27, 2026',
      time: '1:12 PM',
      status: 'Settled',
      fee: '₦0.00'
    },
    {
      id: 'SET-9910',
      amount: '₦35,000.00',
      product: '1-on-1 Portfolio & Career Strategy',
      bank: 'Access Bank PLC',
      accountNumber: '•••4210',
      settledIn: '55s',
      date: 'Aug 26, 2026',
      time: '11:30 AM',
      status: 'Settled',
      fee: '₦0.00'
    },
    {
      id: 'SET-9909',
      amount: '₦12,000.00',
      product: 'VIP Telegram Alpha Community',
      bank: 'OPay Digital Services',
      accountNumber: '•••9820',
      settledIn: '49s',
      date: 'Aug 25, 2026',
      time: '8:20 PM',
      status: 'Settled',
      fee: '₦0.00'
    },
    {
      id: 'SET-9908',
      amount: '₦8,500.00',
      product: 'UI/UX Design Masterclass',
      bank: 'Moniepoint Microfinance Bank',
      accountNumber: '•••2910',
      settledIn: '41s',
      date: 'Aug 24, 2026',
      time: '10:05 AM',
      status: 'Settled',
      fee: '₦0.00'
    }
  ];

  const supportedBanks = [
    'Guaranty Trust Bank (GTBank)',
    'Moniepoint Microfinance Bank',
    'OPay Digital Services',
    'Kuda Microfinance Bank',
    'Zenith Bank PLC',
    'Access Bank PLC',
    'First Bank of Nigeria',
    'United Bank for Africa (UBA)',
    'Stanbic IBTC Bank'
  ];

  const filteredSettlements = settlements.filter(s => 
    s.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.bank.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSetPrimary = (id) => {
    setActiveAccount(id);
    setAccounts(accounts.map(a => ({ ...a, isPrimary: a.id === id })));
  };

  const toggleMaximize = (id) => {
    setExpandedAccount(expandedAccount === id ? null : id);
  };

  const handleAddAccount = (e) => {
    e.preventDefault();
    if (!newAccountNumber) return;
    const newAcc = {
      id: `bank-${Date.now()}`,
      bank: newBank,
      accountNumber: newAccountNumber,
      accountName: newAccountName || 'Tobi Adeyemi',
      isPrimary: false,
      type: 'Commercial Bank',
      settlementSpeed: '50s Average',
      sortCode: '00000',
      dailyLimit: '₦10,000,000',
      autoTransfer: 'Instant on every sale',
      verified: true
    };
    setAccounts([...accounts, newAcc]);
    setIsAddModalOpen(false);
    setNewAccountNumber('');
    setNewAccountName('');
  };

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto select-none pb-12">
      
      {/* ================= 1. TOP HEADER ================= */}
      <div className="bg-white p-5 lg:p-6 rounded-2xl border border-slate-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Payouts & Settlements
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real-time automated bank deposits for every product sold through your store
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#000066] hover:bg-[#000080] text-white text-xs font-semibold shadow-2xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-[#FFFF99]" />
          <span>Add Bank Account</span>
        </button>
      </div>

      {/* ================= 2. TOP 3 METRIC CARDS (SWIPEABLE ON MOBILE, GRID ON DESKTOP) ================= */}
      <div>
        {/* Mobile Swipe Guide */}
        <div className="flex sm:hidden items-center justify-between px-1 pb-2 text-[11px] font-semibold text-slate-400">
          <span>Settlement Overview</span>
          <span>Swipe for details →</span>
        </div>

        <div className="flex sm:grid sm:grid-cols-3 gap-3.5 sm:gap-4 overflow-x-auto sm:overflow-x-visible pb-2 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x snap-mandatory scrollbar-none">
          
          {/* Card 1: Total Settled */}
          <div className="min-w-[85vw] sm:min-w-0 snap-center shrink-0 sm:shrink p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">Total Settled</span>
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                0% Fee (Pro)
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2 tracking-tight">
              ₦79,000.00
            </h3>
            <p className="text-[11px] text-slate-400 mt-1 font-medium">
              5 transfers completed this month
            </p>
          </div>

          {/* Card 2: Average Velocity */}
          <div className="min-w-[85vw] sm:min-w-0 snap-center shrink-0 sm:shrink p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">Average Velocity</span>
              <Clock className="w-4 h-4 text-slate-400" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2 tracking-tight">
              44 Seconds
            </h3>
            <p className="text-[11px] text-slate-400 mt-1 font-medium">
              Direct interbank payment rail
            </p>
          </div>

          {/* Card 3: Active Destination */}
          <div className="min-w-[85vw] sm:min-w-0 snap-center shrink-0 sm:shrink p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">Active Destination</span>
              <span className="text-[11px] font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md">
                Primary
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-2 truncate">
              Moniepoint MFB
            </h3>
            <p className="text-[11px] font-mono text-slate-400 mt-0.5 font-medium">
              9021882910 • Tobi Adeyemi
            </p>
          </div>

        </div>
      </div>

      {/* ================= 3. LINKED BANK ACCOUNTS (MAXIMIZABLE / EXPANDABLE CARDS) ================= */}
      <div className="bg-white p-5 lg:p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
        <div>
          <h2 className="text-sm font-bold text-slate-900">
            Linked Settlement Accounts
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Click any account or tap the maximize button to view full routing details
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
          {accounts.map((acc) => {
            const isSelected = activeAccount === acc.id;
            const isExpanded = expandedAccount === acc.id;

            return (
              <div
                key={acc.id}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isSelected
                    ? 'border-[#000066] bg-slate-50/50 ring-1 ring-[#000066]'
                    : 'border-slate-200 bg-white hover:bg-slate-50/40'
                }`}
              >
                {/* Card Header & Compact Bar */}
                <div 
                  onClick={() => handleSetPrimary(acc.id)}
                  className="p-4 cursor-pointer flex items-start justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold shrink-0 ${
                      isSelected ? 'bg-[#000066] text-white' : 'bg-slate-100 text-slate-700'
                    }`}>
                      <Landmark className="w-4 h-4" />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-xs font-bold text-slate-900 truncate">{acc.bank}</h3>
                      </div>
                      <p className="text-xs font-mono text-slate-500">{acc.accountNumber}</p>
                    </div>
                  </div>

                  {/* Top Right Action Pill + Small Round Maximize Button */}
                  <div className="flex items-center gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#000066] bg-[#000066]/10 px-2 py-0.5 rounded-md">
                        <Check className="w-2.5 h-2.5" />
                        Primary
                      </span>
                    )}

                    {/* Small Round Maximize / Minimize Button */}
                    <button
                      type="button"
                      onClick={() => toggleMaximize(acc.id)}
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                        isExpanded
                          ? 'bg-[#000066] text-white'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                      }`}
                      title={isExpanded ? 'Minimize card' : 'Maximize card details'}
                    >
                      {isExpanded ? (
                        <Minimize2 className="w-3.5 h-3.5" />
                      ) : (
                        <Maximize2 className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Account Owner Name Line */}
                <div className="px-4 pb-3 flex items-center justify-between text-[11px] text-slate-400">
                  <span>{acc.accountName}</span>
                  <span className="text-[10px] text-emerald-700 font-medium">Verified ✓</span>
                </div>

                {/* ================= MAXIMIZED / EXPANDED DETAILS SECTION ================= */}
                {isExpanded && (
                  <div className="px-4 pb-4 pt-3 border-t border-slate-200/80 bg-white space-y-3 animate-in fade-in duration-150 text-left">
                    <div className="grid grid-cols-2 gap-2.5 text-xs">
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                        <span className="text-[10px] uppercase font-semibold text-slate-400 block">Bank Type</span>
                        <span className="text-xs font-semibold text-slate-800">{acc.type}</span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                        <span className="text-[10px] uppercase font-semibold text-slate-400 block">Velocity</span>
                        <span className="text-xs font-semibold text-emerald-700">{acc.settlementSpeed}</span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                        <span className="text-[10px] uppercase font-semibold text-slate-400 block">Routing Code</span>
                        <span className="text-xs font-mono font-semibold text-slate-800">{acc.sortCode}</span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                        <span className="text-[10px] uppercase font-semibold text-slate-400 block">Transfer Rail</span>
                        <span className="text-xs font-semibold text-slate-800">Auto Deposit</span>
                      </div>
                    </div>

                    {/* Set Primary Button if not selected */}
                    {!isSelected && (
                      <button
                        type="button"
                        onClick={() => handleSetPrimary(acc.id)}
                        className="w-full py-2 rounded-xl bg-[#000066] hover:bg-[#000080] text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Set as Primary Settlement
                      </button>
                    )}
                  </div>
                )}

              </div>
            );
          })}
        </div>
      </div>

      {/* ================= 4. SETTLEMENT LOG (RESPONSIVE TABLE & CARDS) ================= */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        
        {/* Table Filter Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Settlement History
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Verified automated transfers from store sales
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative flex-1 sm:w-60">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search reference or bank..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#000066]"
              />
            </div>
          </div>
        </div>

        {/* Desktop View: Clean Structured Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider text-[10px] font-semibold border-b border-slate-100">
              <tr>
                <th className="py-3 px-5">Transfer Reference</th>
                <th className="py-3 px-5">Product Sold</th>
                <th className="py-3 px-5">Destination Bank</th>
                <th className="py-3 px-5">Amount Credited</th>
                <th className="py-3 px-5">Duration</th>
                <th className="py-3 px-5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredSettlements.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 px-5 font-mono text-xs font-semibold text-slate-900">
                    {item.id}
                    <span className="block font-sans text-[10px] text-slate-400 font-normal mt-0.5">
                      {item.date} • {item.time}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 font-medium text-slate-800">
                    {item.product}
                  </td>
                  <td className="py-3.5 px-5">
                    <span className="font-medium text-slate-900">{item.bank}</span>
                    <span className="block text-[11px] font-mono text-slate-400">{item.accountNumber}</span>
                  </td>
                  <td className="py-3.5 px-5 font-bold text-slate-900">
                    {item.amount}
                  </td>
                  <td className="py-3.5 px-5 text-slate-500 font-medium">
                    {item.settledIn}
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                      <Check className="w-3 h-3" />
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile View: Clean Card List */}
        <div className="md:hidden divide-y divide-slate-100">
          {filteredSettlements.map((item) => (
            <div key={item.id} className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-slate-900">{item.id}</span>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  <Check className="w-2.5 h-2.5" />
                  {item.status}
                </span>
              </div>

              <div className="flex items-center justify-between pt-0.5">
                <div>
                  <p className="text-xs font-semibold text-slate-800">{item.product}</p>
                  <p className="text-[11px] text-slate-500">{item.bank} ({item.accountNumber})</p>
                </div>
                <span className="text-sm font-bold text-slate-900">{item.amount}</span>
              </div>

              <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-50">
                <span>{item.date} • {item.time}</span>
                <span>Settled in {item.settledIn}</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* ================= 5. ADD BANK ACCOUNT MODAL ================= */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-2xs select-none">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 p-6 space-y-4 text-left animate-in fade-in zoom-in-95 duration-150">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">Add Settlement Bank</h3>
                <p className="text-xs text-slate-500">Connect a destination account for instant earnings</p>
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddAccount} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Bank Name
                </label>
                <div className="relative">
                  <select
                    value={newBank}
                    onChange={(e) => setNewBank(e.target.value)}
                    className="w-full appearance-none px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#000066] pr-8 cursor-pointer"
                  >
                    {supportedBanks.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Account Number (10 Digits)
                </label>
                <input
                  type="text"
                  maxLength={10}
                  required
                  placeholder="e.g. 0123456789"
                  value={newAccountNumber}
                  onChange={(e) => {
                    setNewAccountNumber(e.target.value.replace(/\D/g, ''));
                    if (e.target.value.length === 10) {
                      setNewAccountName('Tobi Adeyemi (Verified)');
                    }
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono font-semibold text-slate-800 focus:outline-none focus:border-[#000066]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Account Name
                </label>
                <input
                  type="text"
                  placeholder="Auto-resolved upon entering 10 digits"
                  value={newAccountName}
                  onChange={(e) => setNewAccountName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#000066]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#000066] hover:bg-[#000080] text-white text-xs font-semibold shadow-2xs"
                >
                  Link Account
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
