import React, { useState } from 'react';
import { 
  Store, 
  Copy, 
  Check, 
  ExternalLink, 
  Palette, 
  Smartphone, 
  Zap, 
  Download,
  Share2
} from 'lucide-react';

/**
 * Dashboard StorefrontPreviewCard Component
 * - Displays a live preview widget of the creator's mobile bio link storefront
 */
export default function StorefrontPreviewCard({ onCustomizeStorefront }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText('https://biova.me/tobi');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-xs flex flex-col justify-between">
      <div>
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#000066] text-[#FFFF99] flex items-center justify-center">
              <Smartphone className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#000066]">Live Bio Storefront</h3>
              <p className="text-xs text-slate-500">biova.me/tobi</p>
            </div>
          </div>

          <button
            onClick={onCustomizeStorefront}
            className="p-2 text-slate-500 hover:text-[#000066] hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
            title="Edit Store Appearance"
          >
            <Palette className="w-4 h-4" />
          </button>
        </div>

        {/* Mini Bio Store Visual Mockup Frame */}
        <div className="p-4 rounded-2xl bg-gradient-to-b from-slate-100 to-slate-50 border border-slate-200 text-center space-y-3">
          
          {/* Creator Mini Avatar */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                alt="Avatar"
                className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-sm"
              />
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white" />
            </div>
            <h4 className="text-xs font-bold text-slate-900 mt-1.5 flex items-center gap-1">
              Tobi Adeyemi
              <span className="text-[#000066] text-[10px]">✓</span>
            </h4>
            <p className="text-[10px] text-slate-500">UI/UX Designer & Notion Creator</p>
          </div>

          {/* Mini Product Cards */}
          <div className="space-y-1.5 text-left">
            <div className="p-2 rounded-xl bg-white border border-slate-200/80 shadow-2xs flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-800 truncate">UI Masterclass PDF</span>
              <span className="text-[10px] font-extrabold text-[#000066] bg-[#FFFF99] px-2 py-0.5 rounded-full">₦8,500</span>
            </div>
            <div className="p-2 rounded-xl bg-white border border-slate-200/80 shadow-2xs flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-800 truncate">Agency OS Workspace</span>
              <span className="text-[10px] font-extrabold text-[#000066] bg-[#FFFF99] px-2 py-0.5 rounded-full">₦15,000</span>
            </div>
          </div>

          {/* Settlement Badge in Store */}
          <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-100/70 px-2.5 py-0.5 rounded-full">
            <Zap className="w-2.5 h-2.5 fill-current" />
            <span>Instant Moniepoint & OPay Checkout</span>
          </div>

        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-4 mt-4 border-t border-slate-100 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy Link'}</span>
        </button>

        <button
          type="button"
          onClick={onCustomizeStorefront}
          className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#000066] hover:bg-[#000080] text-white font-semibold text-xs transition-colors cursor-pointer"
        >
          <Palette className="w-3.5 h-3.5 text-[#FFFF99]" />
          <span>Customize</span>
        </button>
      </div>
    </div>
  );
}
