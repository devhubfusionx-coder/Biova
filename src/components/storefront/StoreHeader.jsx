import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Share2, 
  Copy, 
  Check, 
  QrCode, 
  Star, 
  Camera, 
  AtSign, 
  Play, 
  Send, 
  Globe,
  Sparkles,
  Zap
} from 'lucide-react';

/**
 * Public Storefront Header Component
 * - Displays creator profile banner, avatar, verified badge, bio, and social links
 */
export default function StoreHeader({ 
  creator = {
    name: 'Tobi Adeyemi',
    handle: 'tobi',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
    headline: 'Product Designer & Notion Creator',
    bio: 'Helping 14,000+ creators and designers scale digital assets, master Notion workflows, and build automated bio stores.',
    verified: true,
    rating: '4.9',
    salesCount: '2,500+ buyers',
    socials: {
      instagram: 'https://instagram.com',
      twitter: 'https://twitter.com',
      youtube: 'https://youtube.com',
      telegram: 'https://telegram.org',
    }
  },
  onShare
}) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="relative w-full text-center select-none">
      
      {/* Top Background Cover Banner */}
      <div className="relative h-40 sm:h-52 w-full rounded-b-3xl overflow-hidden shadow-inner bg-gradient-to-r from-[#000066] to-[#000080]">
        <img
          src={creator.banner}
          alt="Store Banner"
          className="w-full h-full object-cover opacity-40 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#000066]/20 to-[#000066]/60" />
      </div>

      {/* Profile Info Container */}
      <div className="relative max-w-xl mx-auto px-4 -mt-16 sm:-mt-20">
        
        {/* Creator Avatar with Verified Badge */}
        <div className="relative inline-block mx-auto group">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl p-1 bg-white shadow-xl ring-4 ring-[#000066]/10 overflow-hidden mx-auto">
            <img
              src={creator.avatar}
              alt={creator.name}
              className="w-full h-full rounded-2xl object-cover"
            />
          </div>
          
          {/* Online status indicator */}
          <span className="absolute bottom-1 right-1 w-5 h-5 bg-emerald-500 rounded-full border-3 border-white flex items-center justify-center shadow-xs">
            <span className="w-1.5 h-1.5 bg-white rounded-full" />
          </span>
        </div>

        {/* Name & Handle */}
        <div className="mt-4 space-y-1.5">
          <div className="flex items-center justify-center gap-1.5">
            <h1 className="text-xl sm:text-2xl font-black text-[#000066] tracking-tight">
              {creator.name}
            </h1>
            {creator.verified && (
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#000066] text-white text-[11px] font-black shadow-xs">
                ✓
              </span>
            )}
          </div>

          {/* Headline & Rating Pills */}
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-600 flex-wrap">
            <span>@{creator.handle}</span>
            <span>•</span>
            <span className="text-slate-700">{creator.headline}</span>
          </div>

          {/* Social Proof Badges */}
          <div className="flex items-center justify-center gap-2.5 pt-1">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-900 bg-[#FFFF99] px-2.5 py-0.5 rounded-full shadow-2xs">
              <Star className="w-3 h-3 fill-current text-amber-700" />
              <span>{creator.rating}</span>
            </span>

            <span className="text-xs font-semibold text-slate-500">
              {creator.salesCount}
            </span>

            <span className="text-slate-300">•</span>

            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
              <Zap className="w-3 h-3 fill-current text-emerald-600" />
              Instant Delivery
            </span>
          </div>

          {/* Bio Description */}
          <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed pt-2 max-w-md mx-auto">
            {creator.bio}
          </p>

          {/* Social Links & Share Bar */}
          <div className="pt-3 flex items-center justify-center gap-2">
            {/* Social Icons */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-100/80 rounded-full border border-slate-200/80">
              <a
                href={creator.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full hover:bg-white text-slate-600 hover:text-[#000066] transition-colors"
                title="Instagram"
              >
                <Camera className="w-4 h-4" />
              </a>
              <a
                href={creator.socials.twitter}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full hover:bg-white text-slate-600 hover:text-[#000066] transition-colors"
                title="Twitter / X"
              >
                <AtSign className="w-4 h-4" />
              </a>
              <a
                href={creator.socials.youtube}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full hover:bg-white text-slate-600 hover:text-[#000066] transition-colors"
                title="YouTube"
              >
                <Play className="w-4 h-4" />
              </a>
              <a
                href={creator.socials.telegram}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full hover:bg-white text-slate-600 hover:text-[#000066] transition-colors"
                title="Telegram Channel"
              >
                <Send className="w-4 h-4" />
              </a>
            </div>

            {/* Copy / Share Button */}
            <button
              type="button"
              onClick={handleCopyLink}
              className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Share bio link"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            </button>
          </div>

        </div>

      </div>

    </header>
  );
}
