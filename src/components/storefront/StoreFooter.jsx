import React from 'react';
import { Zap, ArrowRight } from 'lucide-react';
import BiovaLogo from '../common/BiovaLogo';

/**
 * Public Storefront Footer Component
 * - Implements the viral growth loop from PRD §6:
 *   "Every free creator store includes a subtle footer: Powered by Biova • Create your free store in 60s"
 */
export default function StoreFooter({ onNavigateToSignup }) {
  return (
    <footer className="pt-12 pb-16 text-center space-y-6 select-none">
      
      {/* Viral Growth Flywheel Card */}
      <div className="max-w-md mx-auto p-5 rounded-3xl bg-gradient-to-r from-slate-900 via-[#000066] to-[#000080] text-white shadow-xl border border-white/10 relative overflow-hidden group">
        <div className="absolute right-0 top-0 w-32 h-32 bg-[#FFFF99]/10 rounded-full blur-xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-black text-[#FFFF99]">
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>SELL YOUR DIGITAL PRODUCTS</span>
            </div>
            <p className="text-xs text-slate-300 font-medium mt-0.5">
              Launch your 60-second store with instant bank settlements
            </p>
          </div>

          <a
            href="/signup"
            onClick={(e) => {
              if (onNavigateToSignup) {
                e.preventDefault();
                onNavigateToSignup();
              }
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#FFFF99] hover:bg-[#f6f685] text-[#000066] font-bold text-xs shadow-md transition-all group-hover:scale-105 shrink-0"
          >
            <span>Create Free Store</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Powered by Biova Brand Tag */}
      <div className="text-center space-y-2 text-slate-400 text-xs">
        <div className="inline-flex items-center gap-1.5 font-bold text-slate-600">
          <BiovaLogo className="h-4 w-auto" />
          <span>Biova Bio-Store Engine</span>
        </div>
        <p className="text-[11px] text-slate-400">
          Secure 256-bit checkout • Instant settlement to Moniepoint & OPay
        </p>
      </div>

    </footer>
  );
}
