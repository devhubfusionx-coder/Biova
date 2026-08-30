import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  ShieldCheck, 
  Check, 
  Copy, 
  ExternalLink, 
  Camera, 
  Globe, 
  QrCode, 
  CheckCircle2, 
  Sparkles, 
  AtSign, 
  Play, 
  Send, 
  MessageSquare,
  Landmark,
  X,
  CreditCard,
  Building2
} from 'lucide-react';

/**
 * ProfileView Component
 * - Clean, mature, and professional Creator Profile management
 * - Zero emojis, no blinking elements, pure Lucide icons
 * - Complete creator identity, bio, social verification, and live store preview
 */
export default function ProfileView({ onNavigateToStorefront }) {
  const navigate = useNavigate();

  const [name, setName] = useState('Tobi Adeyemi');
  const [handle, setHandle] = useState('tobi');
  const [headline, setHeadline] = useState('Product Designer & Notion Creator');
  const [email, setEmail] = useState('tobi@biova.me');
  const [phone, setPhone] = useState('+234 803 000 0000');
  const [location, setLocation] = useState('Lagos, Nigeria');
  const [niche, setNiche] = useState('Design & UI/UX');
  const [bio, setBio] = useState('Helping 14,000+ creators and designers scale digital assets, master Notion workflows, and build automated bio stores.');
  const [avatarUrl, setAvatarUrl] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80');
  const [bannerUrl, setBannerUrl] = useState('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80');
  
  const [copied, setCopied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);

  // Social Links
  const [socials, setSocials] = useState({
    instagram: 'https://instagram.com/tobiadeyemi',
    twitter: 'https://x.com/tobiadeyemi',
    youtube: 'https://youtube.com/@tobicreator',
    telegram: 'https://t.me/tobialpha',
    website: 'https://tobiadeyemi.design'
  });

  const categories = [
    'Design & UI/UX',
    'Tech, AI & Coding',
    'E-Books & Writing',
    'Coaching & Consulting',
    'Business & Finance',
    'Fitness & Health',
    'Music & Creative Arts'
  ];

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(`https://biova.me/${handle}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto select-none pb-12">
      
      {/* ================= 1. TOP HEADER & SAVE ACTION ================= */}
      <div className="bg-white p-5 lg:p-6 rounded-2xl border border-slate-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Creator Profile
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage your personal identity, bio information, and verified public profile
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
            <span>{copied ? 'Copied URL' : 'Copy Store Link'}</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-xl bg-[#000066] hover:bg-[#000080] text-white text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
          >
            {isSaved ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-white" />
                <span>Saved Changes</span>
              </>
            ) : (
              <span>Save Profile</span>
            )}
          </button>
        </div>
      </div>

      {/* ================= 2. PROFILE HERO BANNER & AVATAR CARD ================= */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        
        {/* Cover Banner */}
        <div className="h-32 sm:h-44 w-full relative bg-[#000066] overflow-hidden">
          <img
            src={bannerUrl}
            alt="Banner"
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
          <button
            type="button"
            className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-black/40 hover:bg-black/60 text-white text-xs font-medium backdrop-blur-xs transition-colors cursor-pointer"
          >
            Change Cover
          </button>
        </div>

        {/* Profile Info Header */}
        <div className="px-5 sm:px-8 pb-6 pt-0 relative">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12 sm:-mt-14 mb-4">
            
            {/* Avatar */}
            <div className="relative inline-block">
              <img
                src={avatarUrl}
                alt={name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover p-1 bg-white ring-2 ring-slate-200 shadow-sm"
              />
              <button
                type="button"
                className="absolute bottom-1 right-1 p-1.5 rounded-lg bg-[#000066] text-white shadow-xs hover:bg-[#000080] transition-colors cursor-pointer"
                title="Change Avatar"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick Public Store Button */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setQrModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
              >
                <QrCode className="w-3.5 h-3.5 text-slate-500" />
                <span>QR Code</span>
              </button>

              <button
                type="button"
                onClick={() => navigate(`/store/${handle}`)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800 transition-colors cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5 text-slate-600" />
                <span>View Public Store</span>
              </button>
            </div>

          </div>

          {/* Name & Headline */}
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">{name}</h2>
              <span className="text-[10px] font-bold text-white bg-[#000066] rounded-full w-4 h-4 inline-flex items-center justify-center">
                ✓
              </span>
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                Pro Tier
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              @{handle} • {headline}
            </p>

            <div className="flex items-center gap-4 text-xs text-slate-400 pt-2 flex-wrap">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{location}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Member since Aug 2026</span>
              </span>
              <span>•</span>
              <span className="font-semibold text-slate-700">
                2,500+ Buyers Served
              </span>
            </div>
          </div>

        </div>

      </div>

      {/* ================= 3. TWO-COLUMN DETAILS GRID ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Creator Information Form (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Personal Info Box */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900">
              Personal & Creator Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name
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
                  Public Store Handle
                </label>
                <div className="flex rounded-xl bg-slate-50 border border-slate-200 overflow-hidden">
                  <span className="px-2.5 py-2 bg-slate-100 text-slate-500 font-mono text-xs font-semibold border-r border-slate-200">
                    biova.me/
                  </span>
                  <input
                    type="text"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ''))}
                    className="flex-1 px-2.5 py-2 bg-transparent text-xs font-semibold text-slate-800 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#000066]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Support WhatsApp / Phone
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#000066]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Primary Niche / Category
                </label>
                <div className="relative">
                  <select
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    className="w-full appearance-none px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#000066] pr-8 cursor-pointer"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Location / City
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 focus:outline-none focus:border-[#000066]"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-slate-700">Creator Bio & Mission</label>
                <span className="text-[10px] text-slate-400">{bio.length} / 250</span>
              </div>
              <textarea
                rows={3}
                maxLength={250}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-[#000066]"
              />
            </div>

          </div>

          {/* Social Profiles & Channel Links */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900">
              Social Links & Web Presence
            </h3>

            <div className="space-y-3 pt-1">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Instagram URL</label>
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">
                  <Camera className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="url"
                    value={socials.instagram}
                    onChange={(e) => setSocials({ ...socials, instagram: e.target.value })}
                    className="w-full bg-transparent text-xs text-slate-800 font-mono focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Twitter / X URL</label>
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">
                  <AtSign className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="url"
                    value={socials.twitter}
                    onChange={(e) => setSocials({ ...socials, twitter: e.target.value })}
                    className="w-full bg-transparent text-xs text-slate-800 font-mono focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">YouTube Channel</label>
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">
                  <Play className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="url"
                    value={socials.youtube}
                    onChange={(e) => setSocials({ ...socials, youtube: e.target.value })}
                    className="w-full bg-transparent text-xs text-slate-800 font-mono focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Website / Portfolio</label>
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">
                  <Globe className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="url"
                    value={socials.website}
                    onChange={(e) => setSocials({ ...socials, website: e.target.value })}
                    className="w-full bg-transparent text-xs text-slate-800 font-mono focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Account Status & Verification Summary (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Creator Verification Status Box */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900">
              Account Verification & Trust
            </h3>

            <div className="space-y-3 pt-1">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <div>
                    <p className="text-xs font-bold text-slate-900">Email Verified</p>
                    <p className="text-[10px] text-slate-400">{email}</p>
                  </div>
                </div>
                <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                  Active
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Landmark className="w-4 h-4 text-emerald-600" />
                  <div>
                    <p className="text-xs font-bold text-slate-900">Settlement Bank</p>
                    <p className="text-[10px] text-slate-400">Moniepoint MFB • 9021882910</p>
                  </div>
                </div>
                <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                  Connected
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <div>
                    <p className="text-xs font-bold text-slate-900">2FA Protection</p>
                    <p className="text-[10px] text-slate-400">Authenticator active</p>
                  </div>
                </div>
                <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                  Protected
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#000066]" />
                  <div>
                    <p className="text-xs font-bold text-slate-900">Biova Pro Plan</p>
                    <p className="text-[10px] text-slate-400">0% take rate active</p>
                  </div>
                </div>
                <span className="text-[10px] font-semibold text-[#000066] bg-[#000066]/10 px-2 py-0.5 rounded-md">
                  Active Pro
                </span>
              </div>
            </div>
          </div>

          {/* Quick Bio Store Card */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-[#000066] to-slate-900 text-white shadow-md space-y-3">
            <h4 className="text-xs font-bold text-[#FFFF99] uppercase tracking-wider">
              Public Bio Link
            </h4>
            <p className="text-sm font-mono font-bold text-white">
              biova.me/{handle}
            </p>
            <p className="text-[11px] text-slate-300">
              Share this link in your Instagram, TikTok, and Twitter/X bio to accept 1-click customer payments.
            </p>
            <div className="pt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyLink}
                className="flex-1 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors cursor-pointer text-center"
              >
                {copied ? 'Copied URL!' : 'Copy Link'}
              </button>
              <button
                type="button"
                onClick={() => navigate(`/store/${handle}`)}
                className="flex-1 py-2 rounded-xl bg-[#FFFF99] hover:bg-[#f6f685] text-[#000066] text-xs font-bold transition-colors cursor-pointer text-center"
              >
                Open Store ↗
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* ================= QR CODE MODAL ================= */}
      {qrModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-2xs select-none">
          <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl border border-slate-200 p-6 space-y-4 text-center animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">Storefront QR Code</h3>
              <button
                type="button"
                onClick={() => setQrModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Generated QR Code Box */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 inline-block mx-auto">
              <div className="w-40 h-40 bg-white rounded-xl p-3 border border-slate-200 flex items-center justify-center">
                <QrCode className="w-32 h-32 text-slate-900" />
              </div>
            </div>

            <p className="text-xs text-slate-600 font-semibold">
              Scan to view <strong>biova.me/{handle}</strong>
            </p>

            <button
              type="button"
              onClick={() => {
                alert('QR Code image downloaded');
                setQrModalOpen(false);
              }}
              className="w-full py-2.5 rounded-xl bg-[#000066] hover:bg-[#000080] text-white text-xs font-semibold transition-colors"
            >
              Download PNG
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
