import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CreditCard,
  Palette,
  User,
  Share2,
  Package,
  Globe,
  Copy,
  Check,
  ExternalLink,
  Smartphone,
  Landmark,
  Wallet,
  Coins,
  Plus,
  Eye,
  EyeOff,
  SlidersHorizontal,
  ChevronDown,
  CheckCircle2,
  FileEdit,
  Camera,
  AtSign,
  Play,
  Send,
  MessageSquare
} from 'lucide-react';

/**
 * StorefrontView Component (Admin Dashboard Customizer)
 * - Mature, minimal, and high-end UI
 * - Strictly Lucide icons (No emojis, no blinking elements, no loud badges)
 * - Clear, concise direction for every control
 * - Responsive mobile/tablet/desktop layout
 */
export default function StorefrontView() {
  const navigate = useNavigate();

  // Mobile View Switcher: 'editor' | 'preview'
  const [mobileActiveView, setMobileActiveView] = useState('editor');

  // Active sub-tab in customizer
  const [activeSubTab, setActiveSubTab] = useState('payments');

  // Profile state
  const [handle, setHandle] = useState('tobi');
  const [displayName, setDisplayName] = useState('Tobi Adeyemi');
  const [headline, setHeadline] = useState('Product Designer & Notion Creator');
  const [bio, setBio] = useState('Helping 14,000+ creators and designers scale digital assets, master Notion workflows, and build automated bio stores.');
  const [avatarUrl, setAvatarUrl] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80');
  const [bannerUrl, setBannerUrl] = useState('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80');
  const [isVerified, setIsVerified] = useState(true);

  // Theme & Styling state
  const [selectedTheme, setSelectedTheme] = useState('navy');
  const [cardStyle, setCardStyle] = useState('rounded-2xl');
  const [fontFamily, setFontFamily] = useState('sans');
  const [currency, setCurrency] = useState('NGN');
  const [contactFieldOption, setContactFieldOption] = useState('email_phone');

  // Payment Gateways
  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: 'bank_transfer',
      name: 'Bank Transfer (Moniepoint MFB)',
      description: 'Dynamic virtual accounts with instant settlement.',
      icon: Landmark,
      enabled: true
    },
    {
      id: 'opay_wallet',
      name: 'OPay & PalmPay Wallet',
      description: 'Direct mobile wallet checkout for local customers.',
      icon: Wallet,
      enabled: true
    },
    {
      id: 'cards',
      name: 'Debit & Credit Cards',
      description: 'Visa, Mastercard, Verve, and Apple Pay.',
      icon: CreditCard,
      enabled: true
    },
    {
      id: 'crypto',
      name: 'USDT & Crypto (Binance Pay)',
      description: 'USD stablecoins for international customers.',
      icon: Coins,
      enabled: true
    }
  ]);

  // Creator Payout Bank Details
  const [payoutBank, setPayoutBank] = useState({
    bankName: 'Moniepoint Microfinance Bank',
    accountNumber: '9021882910',
    accountName: 'Tobi Adeyemi'
  });

  const supportedBanks = [
    'Moniepoint Microfinance Bank',
    'OPay Digital Services',
    'Kuda Microfinance Bank',
    'Guaranty Trust Bank (GTBank)',
    'Zenith Bank PLC',
    'Access Bank PLC',
    'First Bank of Nigeria',
    'United Bank for Africa (UBA)',
    'Stanbic IBTC Bank'
  ];

  // Social Links
  const [socials, setSocials] = useState([
    { id: 'instagram', platform: 'Instagram', url: 'https://instagram.com/tobiadeyemi', enabled: true, icon: Camera },
    { id: 'twitter', platform: 'Twitter / X', url: 'https://x.com/tobiadeyemi', enabled: true, icon: AtSign },
    { id: 'youtube', platform: 'YouTube', url: 'https://youtube.com/@tobicreator', enabled: true, icon: Play },
    { id: 'telegram', platform: 'Telegram Channel', url: 'https://t.me/tobialpha', enabled: true, icon: Send },
    { id: 'whatsapp', platform: 'WhatsApp Business', url: 'https://wa.me/2348030000000', enabled: false, icon: MessageSquare },
  ]);

  // Products
  const [products, setProducts] = useState([
    {
      id: 1,
      title: 'UI/UX Design Masterclass 2026',
      description: '180-page design playbook with Figma design system files & UI checklists.',
      type: 'E-Book',
      price: '₦8,500',
      visible: true
    },
    {
      id: 2,
      title: 'Agency OS & Client Portal Notion System',
      description: 'Complete Notion workspace for freelancers and digital creators.',
      type: 'Notion OS',
      price: '₦15,000',
      visible: true
    },
    {
      id: 3,
      title: '1-on-1 Portfolio & Career Strategy Call',
      description: '45-minute live 1-on-1 video session with direct portfolio audit.',
      type: '1:1 Call',
      price: '₦35,000',
      visible: true
    },
    {
      id: 4,
      title: 'VIP Telegram Alpha Community Pass',
      description: 'Automated access to private group with daily design resources.',
      type: 'Telegram VIP',
      price: '₦12,000',
      visible: true
    },
  ]);

  const [customDomain, setCustomDomain] = useState('store.tobi.com');
  const [copied, setCopied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const subTabs = [
    { id: 'payments', label: 'Payments & Payouts', icon: CreditCard },
    { id: 'appearance', label: 'Theme & Style', icon: Palette },
    { id: 'profile', label: 'Profile & Bio', icon: User },
    { id: 'socials', label: 'Social Links', icon: Share2 },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'domain', label: 'Domain & SEO', icon: Globe },
  ];

  const themes = [
    { id: 'navy', name: 'Deep Navy & Chalk', bgClass: 'bg-[#000066]', accentClass: 'bg-[#FFFF99]' },
    { id: 'slate', name: 'Slate Minimal', bgClass: 'bg-slate-900', accentClass: 'bg-white' },
    { id: 'emerald', name: 'Emerald', bgClass: 'bg-emerald-950', accentClass: 'bg-emerald-300' },
    { id: 'chalk', name: 'Chalk & Navy', bgClass: 'bg-[#FFFF99]', accentClass: 'bg-[#000066]' },
  ];

  const currentThemeConfig = themes.find(t => t.id === selectedTheme) || themes[0];

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(`https://biova.me/${handle}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const togglePaymentMethod = (id) => {
    setPaymentMethods(paymentMethods.map(m => m.id === id ? { ...m, enabled: !m.enabled } : m));
  };

  const toggleProductVisibility = (id) => {
    setProducts(products.map(p => p.id === id ? { ...p, visible: !p.visible } : p));
  };

  const toggleSocial = (id) => {
    setSocials(socials.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
  };

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto select-none pb-12">

      {/* ================= 1. CLEAN TOP ACTION BAR ================= */}
      <div className="bg-white p-5 lg:p-6 rounded-2xl border border-slate-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Storefront Settings
            </h1>
            <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-md">
              biova.me/{handle}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage your public bio storefront, payments, theme, and products
          </p>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 sm:gap-2.5 w-full md:w-auto">
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
            <span>{copied ? 'Copied' : 'Copy URL'}</span>
          </button>

          <button
            type="button"
            onClick={() => navigate(`/store/${handle}`)}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800 transition-colors cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5 text-slate-600" />
            <span>View Live</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="col-span-2 sm:col-auto inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-xl bg-[#000066] hover:bg-[#000080] text-white text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
          >
            {isSaved ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-white" />
                <span>Saved</span>
              </>
            ) : (
              <span>Save Changes</span>
            )}
          </button>
        </div>
      </div>

      {/* ================= 2. MOBILE VIEW SWITCHER (EDITOR vs LIVE PREVIEW) ================= */}
      <div className="lg:hidden flex items-center p-1 bg-white rounded-xl border border-slate-200 shadow-2xs">
        <button
          type="button"
          onClick={() => setMobileActiveView('editor')}
          className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${mobileActiveView === 'editor'
              ? 'bg-[#000066] text-white'
              : 'text-slate-600 hover:text-slate-900'
            }`}
        >
          <FileEdit className="w-3.5 h-3.5" />
          <span>Editor</span>
        </button>

        <button
          type="button"
          onClick={() => setMobileActiveView('preview')}
          className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${mobileActiveView === 'preview'
              ? 'bg-[#000066] text-white'
              : 'text-slate-600 hover:text-slate-900'
            }`}
        >
          <Smartphone className="w-3.5 h-3.5" />
          <span>Live Preview</span>
        </button>
      </div>

      {/* ================= 3. 2-COLUMN BUILDER WORKSPACE ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

        {/* ================= LEFT COLUMN: SETTINGS (7 COLS) ================= */}
        <div className={`lg:col-span-7 space-y-5 ${mobileActiveView === 'preview' ? 'hidden lg:block' : 'block'}`}>

          {/* Sub-Tab Navigation Header */}
          <div className="bg-white p-2 sm:p-2.5 rounded-2xl border border-slate-200 shadow-2xs">

            {/* Mobile Dropdown */}
            <div className="md:hidden">
              <div className="relative">
                <select
                  value={activeSubTab}
                  onChange={(e) => setActiveSubTab(e.target.value)}
                  className="w-full appearance-none px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#000066] pr-8 cursor-pointer"
                >
                  {subTabs.map((tab) => (
                    <option key={tab.id} value={tab.id}>
                      {tab.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Desktop Pill Navigation Tabs */}
            <div className="hidden md:flex items-center gap-1 overflow-x-auto scrollbar-none">
              {subTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeSubTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveSubTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${isActive
                        ? 'bg-[#000066] text-white'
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

          {/* ================= SUB-TAB 1: PAYMENTS & PAYOUTS ================= */}
          {activeSubTab === 'payments' && (
            <div className="space-y-5">

              {/* Creator Settlement Bank Card */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      Settlement Bank Account
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Earnings are transferred directly to this account
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    Connected
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div className="sm:col-span-3">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Bank Name
                    </label>
                    <div className="relative">
                      <select
                        value={payoutBank.bankName}
                        onChange={(e) => setPayoutBank({ ...payoutBank, bankName: e.target.value })}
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

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Account Number
                    </label>
                    <input
                      type="text"
                      value={payoutBank.accountNumber}
                      onChange={(e) => setPayoutBank({ ...payoutBank, accountNumber: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono font-semibold text-slate-800 focus:outline-none focus:border-[#000066]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Account Name
                    </label>
                    <input
                      type="text"
                      value={payoutBank.accountName}
                      onChange={(e) => setPayoutBank({ ...payoutBank, accountName: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#000066]"
                    />
                  </div>
                </div>
              </div>

              {/* Supported Payment Gateways */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Buyer Payment Options
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Enable payment methods available at checkout
                  </p>
                </div>

                <div className="space-y-2.5">
                  {paymentMethods.map((method) => {
                    const Icon = method.icon;
                    return (
                      <div
                        key={method.id}
                        className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-colors ${method.enabled ? 'bg-white border-slate-200' : 'bg-slate-50 border-slate-200 opacity-60'
                          }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-xs font-semibold text-slate-900">{method.name}</h4>
                            <p className="text-[11px] text-slate-500 truncate">{method.description}</p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => togglePaymentMethod(method.id)}
                          className={`w-10 h-5 rounded-full transition-colors relative cursor-pointer shrink-0 ${method.enabled ? 'bg-[#000066]' : 'bg-slate-300'
                            }`}
                        >
                          <span className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-transform ${method.enabled ? 'left-5.5' : 'left-0.5'
                            }`} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Currency & Preferences */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
                <h3 className="text-sm font-bold text-slate-900">
                  Currency & Checkout Fields
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Store Currency
                    </label>
                    <div className="relative">
                      <select
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value)}
                        className="w-full appearance-none px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#000066] pr-8 cursor-pointer"
                      >
                        <option value="NGN">NGN (Nigerian Naira)</option>
                        <option value="USD">USD (US Dollar)</option>
                        <option value="GBP">GBP (British Pound)</option>
                        <option value="KES">KES (Kenyan Shilling)</option>
                        <option value="GHS">GHS (Ghanaian Cedi)</option>
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Buyer Contact Requirements
                    </label>
                    <div className="relative">
                      <select
                        value={contactFieldOption}
                        onChange={(e) => setContactFieldOption(e.target.value)}
                        className="w-full appearance-none px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#000066] pr-8 cursor-pointer"
                      >
                        <option value="email_phone">Email & WhatsApp Phone Number</option>
                        <option value="email_only">Email Address Only</option>
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ================= SUB-TAB 2: THEMES & STYLE ================= */}
          {activeSubTab === 'appearance' && (
            <div className="space-y-5">

              {/* Color Themes */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Storefront Theme
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Select a color palette for your store
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {themes.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTheme(t.id)}
                      className={`p-3 rounded-xl border text-center flex flex-col items-center gap-2 transition-all cursor-pointer ${selectedTheme === t.id
                          ? 'border-[#000066] bg-slate-50 ring-1 ring-[#000066]'
                          : 'border-slate-200 hover:bg-slate-50'
                        }`}
                    >
                      <div className="flex items-center -space-x-1.5">
                        <span className={`w-5 h-5 rounded-full ${t.bgClass} ring-1 ring-white`} />
                        <span className={`w-5 h-5 rounded-full ${t.accentClass} ring-1 ring-white`} />
                      </div>
                      <span className="text-xs font-semibold text-slate-800 leading-tight">
                        {t.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Geometry & Typography */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
                <h3 className="text-sm font-bold text-slate-900">
                  Card Style & Typography
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Card Corners
                    </label>
                    <div className="relative">
                      <select
                        value={cardStyle}
                        onChange={(e) => setCardStyle(e.target.value)}
                        className="w-full appearance-none px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#000066] pr-8 cursor-pointer"
                      >
                        <option value="rounded-2xl">Modern Smooth (16px)</option>
                        <option value="rounded-3xl">Pill (24px)</option>
                        <option value="rounded-xl">Subtle (12px)</option>
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Typography
                    </label>
                    <div className="relative">
                      <select
                        value={fontFamily}
                        onChange={(e) => setFontFamily(e.target.value)}
                        className="w-full appearance-none px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#000066] pr-8 cursor-pointer"
                      >
                        <option value="sans">Clean Sans (Mulish / Inter)</option>
                        <option value="serif">Editorial Serif</option>
                        <option value="mono">Monospace</option>
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ================= SUB-TAB 3: PROFILE & BIO ================= */}
          {activeSubTab === 'profile' && (
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Profile Details
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Information displayed on your public storefront header
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                  <img
                    src={avatarUrl}
                    alt={displayName}
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div>
                    <p className="text-xs font-semibold text-slate-900">Profile Photo</p>
                    <button type="button" className="text-[11px] font-semibold text-[#000066] hover:underline mt-0.5">
                      Change Photo
                    </button>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                  <img
                    src={bannerUrl}
                    alt="Banner"
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div>
                    <p className="text-xs font-semibold text-slate-900">Header Banner</p>
                    <button type="button" className="text-[11px] font-semibold text-[#000066] hover:underline mt-0.5">
                      Change Banner
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Display Name</label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#000066]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Headline</label>
                  <input
                    type="text"
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#000066]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-slate-700">Bio</label>
                  <span className="text-[10px] text-slate-400">{bio.length} / 200</span>
                </div>
                <textarea
                  rows={3}
                  maxLength={200}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#000066]"
                />
              </div>

              <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                <div>
                  <p className="text-xs font-semibold text-slate-900">Verified Badge</p>
                  <p className="text-[11px] text-slate-500">Show verification mark next to your name</p>
                </div>
                <input
                  type="checkbox"
                  checked={isVerified}
                  onChange={(e) => setIsVerified(e.target.checked)}
                  className="w-4 h-4 accent-[#000066] rounded cursor-pointer"
                />
              </label>
            </div>
          )}

          {/* ================= SUB-TAB 4: SOCIAL CHANNELS ================= */}
          {activeSubTab === 'socials' && (
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Social Media Links
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Connect your public channels
                </p>
              </div>

              <div className="space-y-2.5">
                {socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <div
                      key={social.id}
                      className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${social.enabled ? 'bg-white border-slate-200' : 'bg-slate-50 border-slate-200 opacity-60'
                        }`}
                    >
                      <div className="flex items-center gap-2.5 flex-1 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-slate-900">{social.platform}</p>
                          <input
                            type="url"
                            value={social.url}
                            onChange={(e) => {
                              const newUrl = e.target.value;
                              setSocials(socials.map(s => s.id === social.id ? { ...s, url: newUrl } : s));
                            }}
                            className="w-full bg-transparent text-[11px] text-slate-500 font-mono focus:outline-none truncate"
                          />
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSocial(social.id)}
                        className={`p-2 rounded-lg transition-colors cursor-pointer ${social.enabled ? 'text-slate-800 bg-slate-100' : 'text-slate-400'
                          }`}
                        title={social.enabled ? 'Enabled' : 'Disabled'}
                      >
                        {social.enabled ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================= SUB-TAB 5: PRODUCT CATALOG ================= */}
          {activeSubTab === 'products' && (
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Product Visibility
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Toggle products displayed on your bio storefront
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {products.map((p) => (
                  <div
                    key={p.id}
                    className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 ${p.visible ? 'bg-white border-slate-200' : 'bg-slate-50 border-slate-200 opacity-60'
                      }`}
                  >
                    <div className="min-w-0">
                      <h4 className="text-xs font-semibold text-slate-900 truncate">{p.title}</h4>
                      <p className="text-[11px] text-slate-500">{p.type} • {p.price}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleProductVisibility(p.id)}
                      className={`p-2 rounded-lg transition-colors cursor-pointer ${p.visible ? 'text-slate-800 bg-slate-100' : 'text-slate-400'
                        }`}
                      title={p.visible ? 'Visible' : 'Hidden'}
                    >
                      {p.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= SUB-TAB 6: DOMAIN & SEO ================= */}
          {activeSubTab === 'domain' && (
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Storefront URL & Custom Domain
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Manage your store link and custom domain
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Store Handle</label>
                <div className="flex rounded-xl bg-slate-50 border border-slate-200 overflow-hidden">
                  <span className="px-3 py-2 bg-slate-100 text-slate-500 font-mono text-xs font-semibold border-r border-slate-200">
                    biova.me/
                  </span>
                  <input
                    type="text"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ''))}
                    className="flex-1 px-3 py-2 bg-transparent text-xs font-semibold text-slate-800 focus:outline-none"
                  />
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-900">Custom Domain</span>
                  <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    Connected
                  </span>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customDomain}
                    onChange={(e) => setCustomDomain(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs font-mono font-semibold text-slate-800 focus:outline-none"
                  />
                  <button
                    type="button"
                    className="px-3 py-2 rounded-lg bg-[#000066] text-white text-xs font-semibold hover:bg-[#000080]"
                  >
                    Verify
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* ================= RIGHT COLUMN: LIVE PHONE SIMULATOR (5 COLS) ================= */}
        <div className={`lg:col-span-5 flex flex-col items-center sticky top-24 select-none ${mobileActiveView === 'editor' ? 'hidden lg:flex' : 'flex'
          }`}>

          <div className="w-full max-w-[320px] flex items-center justify-between mb-2 text-xs px-1">
            <span className="font-semibold text-slate-700 flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-[#000066]" />
              <span>Preview</span>
            </span>

            <button
              type="button"
              onClick={() => navigate(`/store/${handle}`)}
              className="text-xs font-semibold text-[#000066] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Open</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>

          {/* iPhone Frame */}
          <div className="w-full max-w-[320px] bg-slate-900 rounded-[38px] p-2.5 shadow-xl border-2 border-slate-800">
            <div className="w-full bg-[#F8FAFC] rounded-[30px] overflow-hidden min-h-[520px] flex flex-col justify-between text-center">

              <div>
                {/* Banner */}
                <div className={`h-20 w-full relative overflow-hidden ${currentThemeConfig.bgClass}`}>
                  <img
                    src={bannerUrl}
                    alt="Banner"
                    className="w-full h-full object-cover opacity-40 mix-blend-overlay"
                  />
                </div>

                {/* Profile Header */}
                <div className="px-3.5 -mt-8 space-y-1.5">
                  <div className="relative inline-block mx-auto">
                    <img
                      src={avatarUrl}
                      alt={displayName}
                      className="w-14 h-14 rounded-xl object-cover p-0.5 bg-white ring-1 ring-slate-300 mx-auto shadow-xs"
                    />
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-900 flex items-center justify-center gap-1">
                      {displayName}
                      {isVerified && (
                        <span className="text-[8px] text-white bg-[#000066] rounded-full w-3 h-3 inline-flex items-center justify-center font-bold">✓</span>
                      )}
                    </h4>
                    <p className="text-[10px] text-slate-500 font-medium">@{handle} • {headline}</p>
                    <p className="text-[10px] text-slate-600 mt-1 leading-snug px-1 line-clamp-2">
                      {bio}
                    </p>
                  </div>

                  {/* Social Icons */}
                  <div className="flex items-center justify-center gap-2 pt-1 text-slate-600">
                    {socials.filter(s => s.enabled).map(s => {
                      const Icon = s.icon;
                      return (
                        <span key={s.id} className="p-1.5 rounded-full bg-white shadow-2xs">
                          <Icon className="w-3 h-3" />
                        </span>
                      );
                    })}
                  </div>

                  {/* Product Cards */}
                  <div className="space-y-1.5 pt-2 text-left">
                    {products.filter(p => p.visible).map((prod) => (
                      <div
                        key={prod.id}
                        onClick={() => navigate(`/store/${handle}`)}
                        className={`p-2.5 bg-white border border-slate-200 shadow-2xs hover:border-[#000066] transition-colors flex items-center justify-between gap-2 cursor-pointer ${cardStyle}`}
                      >
                        <div className="min-w-0">
                          <p className="text-[11px] font-bold text-slate-900 truncate">{prod.title}</p>
                          <p className="text-[9px] text-slate-400">{prod.type}</p>
                        </div>

                        <span className="text-[10px] font-bold bg-[#000066] text-[#FFFF99] px-2 py-0.5 rounded-md shrink-0">
                          {prod.price}
                        </span>
                      </div>
                    ))}
                  </div>

                </div>
              </div>

              {/* Bottom Footer */}
              <div className="p-2.5 bg-white border-t border-slate-100 text-center">
                <p className="text-[9px] font-medium text-slate-400">
                  Powered by Biova
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
