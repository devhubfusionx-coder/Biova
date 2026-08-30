import React, { useState } from 'react';
import { 
  User, 
  ShieldCheck, 
  CreditCard, 
  Lock, 
  Link2, 
  Bell, 
  Calendar, 
  Send, 
  MessageSquare, 
  Key, 
  Check, 
  CheckCircle2, 
  X, 
  ChevronDown, 
  Download, 
  ExternalLink,
  RefreshCw,
  Clock,
  FileText,
  AlertCircle
} from 'lucide-react';

/**
 * SettingsView Component
 * - Complete Settings & Configuration Center based on PRD:
 *   1. Account & Security (2FA, Password, Session management)
 *   2. Pro Subscription & Billing (₦5,000/mo, 0% take-rate, Card on file, Invoices)
 *   3. Digital Asset Protection (Signed Expiring URLs, Download limits, PDF Watermarking)
 *   4. Integrations (Google Calendar for 1:1 calls, Telegram VIP Bot, WhatsApp API, Webhooks)
 *   5. Notification Preferences (Order alerts, WhatsApp receipts, Payout notifications)
 * - Mature, clean, responsive, with zero emojis and clean Lucide icons
 */
export default function SettingsView() {
  const [activeTab, setActiveTab] = useState('account');
  const [isSaved, setIsSaved] = useState(false);

  // Account State
  const [name, setName] = useState('Tobi Adeyemi');
  const [email, setEmail] = useState('tobi@biova.me');
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

  // Billing State
  const [plan, setPlan] = useState('pro'); // 'free' | 'pro'
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' | 'annual'

  // Asset Protection State
  const [linkExpiryHours, setLinkExpiryHours] = useState('48');
  const [downloadLimit, setDownloadLimit] = useState('5');
  const [watermarkPdf, setWatermarkPdf] = useState(true);
  const [blockVpn, setBlockVpn] = useState(false);

  // Notifications State
  const [notifyEmailSale, setNotifyEmailSale] = useState(true);
  const [notifyWhatsappReceipt, setNotifyWhatsappReceipt] = useState(true);
  const [notifyPayoutCredit, setNotifyPayoutCredit] = useState(true);

  // Integrations State
  const [integrations, setIntegrations] = useState([
    {
      id: 'google_calendar',
      name: 'Google Calendar & Meet',
      description: 'Automatically schedules 1-on-1 coaching calls and generates Google Meet video links.',
      connected: true,
      account: 'tobi@biova.me',
      icon: Calendar
    },
    {
      id: 'telegram_bot',
      name: 'Telegram VIP Community Bot',
      description: 'Generates single-use automated invite links to private Telegram groups upon verified purchase.',
      connected: true,
      account: '@BiovaAccessBot',
      icon: Send
    },
    {
      id: 'whatsapp_cloud',
      name: 'WhatsApp Business API',
      description: 'Sends instant order receipts and download links to buyer WhatsApp numbers.',
      connected: true,
      account: '+234 803 000 0000',
      icon: MessageSquare
    },
    {
      id: 'webhooks',
      name: 'Developer Webhooks',
      description: 'Send real-time JSON payloads to Zapier, Make, or custom backend endpoints.',
      connected: false,
      account: 'https://api.creator.com/webhook',
      icon: Key
    }
  ]);

  // Modals state
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [integrationModalOpen, setIntegrationModalOpen] = useState(false);
  const [selectedIntegration, setSelectedIntegration] = useState(null);

  const tabs = [
    { id: 'account', label: 'Account & Security', icon: User },
    { id: 'billing', label: 'Plan & Billing', icon: CreditCard },
    { id: 'protection', label: 'Asset Protection', icon: Lock },
    { id: 'integrations', label: 'Integrations & Apps', icon: Link2 },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const toggleIntegration = (id) => {
    setIntegrations(integrations.map(item => 
      item.id === id ? { ...item, connected: !item.connected } : item
    ));
  };

  const openIntegrationModal = (integration) => {
    setSelectedIntegration(integration);
    setIntegrationModalOpen(true);
  };

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto select-none pb-12">
      
      {/* ================= 1. TOP HEADER ================= */}
      <div className="bg-white p-5 lg:p-6 rounded-2xl border border-slate-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Settings & Security
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage your creator credentials, Pro subscription, file protection, and automated integrations
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#000066] hover:bg-[#000080] text-white text-xs font-semibold shadow-2xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          {isSaved ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-white" />
              <span>Saved Successfully</span>
            </>
          ) : (
            <span>Save Settings</span>
          )}
        </button>
      </div>

      {/* ================= 2. RESPONSIVE SUB-TABS NAVIGATION ================= */}
      <div className="bg-white p-2 sm:p-2.5 rounded-2xl border border-slate-200 shadow-2xs">
        
        {/* Mobile Dropdown Navigation */}
        <div className="md:hidden">
          <div className="relative">
            <select
              value={activeTab}
              onChange={(e) => setActiveTab(e.target.value)}
              className="w-full appearance-none px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#000066] pr-8 cursor-pointer"
            >
              {tabs.map((tab) => (
                <option key={tab.id} value={tab.id}>
                  {tab.label}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Desktop Tab Pills */}
        <div className="hidden md:flex items-center gap-1 overflow-x-auto scrollbar-none">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#000066] text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

      </div>

      {/* ================= 3. SETTINGS CONTENT WORKSPACE ================= */}
      <div className="space-y-6">
        
        {/* ================= TAB 1: ACCOUNT & SECURITY ================= */}
        {activeTab === 'account' && (
          <div className="space-y-5 animate-in fade-in duration-150">
            
            {/* Profile Credentials */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Account Credentials
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Your core administrative email and creator identity
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Creator Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#000066]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Login Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#000066]"
                  />
                </div>
              </div>
            </div>

            {/* Security & Password */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Security & Authentication
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Protect your store earnings and digital file inventory
                </p>
              </div>

              <div className="space-y-3 pt-1">
                
                {/* Change Password Row */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Account Password</h4>
                    <p className="text-[11px] text-slate-500">Last changed 4 weeks ago</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPasswordModalOpen(true)}
                    className="px-3.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors"
                  >
                    Change Password
                  </button>
                </div>

                {/* Two-Factor Authentication (2FA) */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">Two-Factor Authentication (2FA)</h4>
                      <p className="text-[11px] text-slate-500">Requires authenticator code when updating payout accounts</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                    className={`w-10 h-5 rounded-full transition-colors relative cursor-pointer shrink-0 ${
                      twoFactorEnabled ? 'bg-[#000066]' : 'bg-slate-300'
                    }`}
                  >
                    <span className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-transform ${
                      twoFactorEnabled ? 'left-5.5' : 'left-0.5'
                    }`} />
                  </button>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* ================= TAB 2: PLAN & BILLING ================= */}
        {activeTab === 'billing' && (
          <div className="space-y-5 animate-in fade-in duration-150">
            
            {/* Active Subscription Banner */}
            <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#000066] to-slate-900 text-white shadow-md space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#FFFF99] tracking-wider block">
                    Current Active Tier
                  </span>
                  <h3 className="text-xl font-bold text-white mt-0.5">
                    Biova Pro Creator Plan
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Enjoying 0% platform commission & verified 60s bank payouts
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-2xl font-bold text-[#FFFF99]">₦5,000</span>
                  <span className="text-xs text-slate-300"> / month</span>
                  <p className="text-[11px] text-emerald-300 font-medium mt-0.5">Renews on Sept 28, 2026</p>
                </div>
              </div>

              {/* Plan Benefits Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-white/10 text-xs">
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>0% Platform Take-Rate</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Custom Domain (store.tobi.com)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Unlimited Digital Asset Delivery</span>
                </div>
              </div>
            </div>

            {/* Payment Method on File */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Subscription Payment Method</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Card charged for monthly Pro membership</p>
                </div>
                <button
                  type="button"
                  className="text-xs font-semibold text-[#000066] hover:underline"
                >
                  Update Card
                </button>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center font-bold">
                    <CreditCard className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-mono font-bold text-slate-900">Mastercard ending in 4242</p>
                    <p className="text-[11px] text-slate-400">Expires 08/28</p>
                  </div>
                </div>

                <span className="text-[10px] font-semibold text-slate-700 bg-slate-200/80 px-2 py-0.5 rounded-md">
                  Default
                </span>
              </div>
            </div>

            {/* Billing Invoices */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Subscription Receipts & Invoices</h3>
                <p className="text-xs text-slate-500 mt-0.5">Download past subscription billing statements</p>
              </div>

              <div className="divide-y divide-slate-100">
                {[
                  { date: 'Aug 28, 2026', invoice: 'INV-2026-08', amount: '₦5,000.00', status: 'Paid' },
                  { date: 'Jul 28, 2026', invoice: 'INV-2026-07', amount: '₦5,000.00', status: 'Paid' },
                ].map((inv, idx) => (
                  <div key={idx} className="py-3 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-semibold text-slate-800">{inv.invoice}</p>
                      <p className="text-[11px] text-slate-400">{inv.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-slate-900">{inv.amount}</span>
                      <button type="button" className="p-1 text-slate-400 hover:text-slate-700" title="Download PDF Receipt">
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ================= TAB 3: ASSET PROTECTION & DELIVERY ================= */}
        {activeTab === 'protection' && (
          <div className="space-y-5 animate-in fade-in duration-150">
            
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-5">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Digital Asset Security & Anti-Piracy
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Protect paid e-books, templates, and courses from unauthorized sharing
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Link Expiry Dropdown */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Download URL Expiration (Signed S3 URLs)
                  </label>
                  <div className="relative">
                    <select
                      value={linkExpiryHours}
                      onChange={(e) => setLinkExpiryHours(e.target.value)}
                      className="w-full appearance-none px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#000066] pr-8 cursor-pointer"
                    >
                      <option value="24">Expires in 24 Hours</option>
                      <option value="48">Expires in 48 Hours (Recommended)</option>
                      <option value="72">Expires in 72 Hours</option>
                      <option value="168">Expires in 7 Days</option>
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Download links automatically invalidate after this window
                  </p>
                </div>

                {/* Download Limit per Purchase */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Max Download Attempts per Order
                  </label>
                  <div className="relative">
                    <select
                      value={downloadLimit}
                      onChange={(e) => setDownloadLimit(e.target.value)}
                      className="w-full appearance-none px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#000066] pr-8 cursor-pointer"
                    >
                      <option value="3">3 Download Attempts</option>
                      <option value="5">5 Download Attempts (Recommended)</option>
                      <option value="10">10 Download Attempts</option>
                      <option value="unlimited">Unlimited Downloads</option>
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Prevents buyers from sharing download links with third parties
                  </p>
                </div>

              </div>

              {/* Security Toggles */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                
                {/* PDF Buyer Watermarking */}
                <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                  <div>
                    <p className="text-xs font-bold text-slate-900">Automated PDF Buyer Watermarking</p>
                    <p className="text-[11px] text-slate-500">Stamps the buyer's email and order ID onto PDF margins to deter leaks</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={watermarkPdf}
                    onChange={(e) => setWatermarkPdf(e.target.checked)}
                    className="w-4 h-4 accent-[#000066] rounded cursor-pointer"
                  />
                </label>

                {/* Block Suspicious VPN / Proxy Downloads */}
                <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                  <div>
                    <p className="text-xs font-bold text-slate-900">Fraud & Bot Shield</p>
                    <p className="text-[11px] text-slate-500">Blocks automated web scrapers and repeated fraudulent download requests</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={blockVpn}
                    onChange={(e) => setBlockVpn(e.target.checked)}
                    className="w-4 h-4 accent-[#000066] rounded cursor-pointer"
                  />
                </label>

              </div>
            </div>

          </div>
        )}

        {/* ================= TAB 4: INTEGRATIONS & APPS ================= */}
        {activeTab === 'integrations' && (
          <div className="space-y-5 animate-in fade-in duration-150">
            
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Connected Platforms & Automation
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Automate meeting scheduling, Telegram group access, and developer webhooks
                </p>
              </div>

              <div className="space-y-3">
                {integrations.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.id}
                      className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 transition-colors ${
                        item.connected ? 'bg-white border-slate-200' : 'bg-slate-50 border-slate-200/60 opacity-80'
                      }`}
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900">{item.name}</h4>
                            {item.connected && (
                              <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                                Connected
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{item.description}</p>
                          <p className="text-[10px] font-mono text-slate-400 mt-1">{item.account}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                        <button
                          type="button"
                          onClick={() => openIntegrationModal(item)}
                          className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors"
                        >
                          Configure
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleIntegration(item.id)}
                          className={`w-10 h-5 rounded-full transition-colors relative cursor-pointer ${
                            item.connected ? 'bg-[#000066]' : 'bg-slate-300'
                          }`}
                        >
                          <span className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-transform ${
                            item.connected ? 'left-5.5' : 'left-0.5'
                          }`} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* ================= TAB 5: NOTIFICATIONS ================= */}
        {activeTab === 'notifications' && (
          <div className="space-y-5 animate-in fade-in duration-150">
            
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Notification Delivery Rules
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Configure real-time alerts for you and your buyers
                </p>
              </div>

              <div className="space-y-3 pt-1">
                
                {/* Instant Sale Email */}
                <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                  <div>
                    <p className="text-xs font-bold text-slate-900">Creator Instant Sale Alert</p>
                    <p className="text-[11px] text-slate-500">Send me an email notification whenever an order is successfully completed</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifyEmailSale}
                    onChange={(e) => setNotifyEmailSale(e.target.checked)}
                    className="w-4 h-4 accent-[#000066] rounded cursor-pointer"
                  />
                </label>

                {/* Buyer WhatsApp Order Receipt */}
                <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                  <div>
                    <p className="text-xs font-bold text-slate-900">Buyer WhatsApp Instant Receipt</p>
                    <p className="text-[11px] text-slate-500">Send customer an automated WhatsApp receipt with their download access link</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifyWhatsappReceipt}
                    onChange={(e) => setNotifyWhatsappReceipt(e.target.checked)}
                    className="w-4 h-4 accent-[#000066] rounded cursor-pointer"
                  />
                </label>

                {/* Payout Bank Credit Alert */}
                <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                  <div>
                    <p className="text-xs font-bold text-slate-900">Bank Settlement Confirmation SMS & Email</p>
                    <p className="text-[11px] text-slate-500">Notify me as soon as 60-second funds arrive in my Moniepoint/OPay account</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifyPayoutCredit}
                    onChange={(e) => setNotifyPayoutCredit(e.target.checked)}
                    className="w-4 h-4 accent-[#000066] rounded cursor-pointer"
                  />
                </label>

              </div>
            </div>

          </div>
        )}

      </div>

      {/* ================= MODAL: CHANGE PASSWORD ================= */}
      {passwordModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-2xs select-none">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 p-6 space-y-4 text-left animate-in fade-in zoom-in-95 duration-150">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Update Password</h3>
              <button
                type="button"
                onClick={() => setPasswordModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); setPasswordModalOpen(false); }} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Current Password</label>
                <input
                  type="password"
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#000066]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">New Password</label>
                <input
                  type="password"
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#000066]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Confirm New Password</label>
                <input
                  type="password"
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#000066]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPasswordModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#000066] hover:bg-[#000080] text-white text-xs font-semibold shadow-2xs"
                >
                  Save Password
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* ================= MODAL: CONFIGURE INTEGRATION ================= */}
      {integrationModalOpen && selectedIntegration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-2xs select-none">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 p-6 space-y-4 text-left animate-in fade-in zoom-in-95 duration-150">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">{selectedIntegration.name}</h3>
              <button
                type="button"
                onClick={() => setIntegrationModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-500">
              {selectedIntegration.description}
            </p>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Connected Identifier / Secret Key
              </label>
              <input
                type="text"
                defaultValue={selectedIntegration.account}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono font-semibold text-slate-800 focus:outline-none focus:border-[#000066]"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setIntegrationModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => setIntegrationModalOpen(false)}
                className="px-5 py-2 rounded-xl bg-[#000066] hover:bg-[#000080] text-white text-xs font-semibold shadow-2xs"
              >
                Save Configuration
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
