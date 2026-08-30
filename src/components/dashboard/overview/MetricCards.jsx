import React from 'react';
import { 
  ShoppingCart, 
  UserPlus, 
  RotateCcw, 
  DollarSign, 
  ArrowUp, 
  ArrowDown, 
  Zap 
} from 'lucide-react';

/**
 * MetricCards Component
 * - Desktop: 4-card grid matching reference
 * - Mobile: Horizontal swipeable scroll-snap carousel where each card expands to full focus
 */
export default function MetricCards({ currency = 'NGN' }) {
  const isNgn = currency === 'NGN';

  return (
    <div className="relative">
      
      {/* Mobile Swipe Guide Pills */}
      <div className="flex sm:hidden items-center justify-between px-1 pb-2 text-[11px] font-bold text-slate-400">
        <span>Metrics Overview</span>
        <span className="text-slate-400 font-medium">Swipe to see more →</span>
      </div>

      {/* Cards Container: Horizontal Scroll on Mobile, Grid on Tablet/Desktop */}
      <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto sm:overflow-x-visible pb-3 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x snap-mandatory scrollbar-none">
        
        {/* ================= CARD 1: TOTAL SALES (HIGHLIGHTED) ================= */}
        <div className="min-w-[85vw] sm:min-w-0 snap-center shrink-0 sm:shrink relative rounded-3xl p-6 sm:p-7 bg-gradient-to-br from-[#000066] to-[#000080] text-white shadow-lg shadow-[#000066]/15 flex flex-col justify-between overflow-hidden">
          {/* Subtle ambient glow */}
          <div className="absolute -right-6 -bottom-6 w-28 h-28 bg-[#FFFF99]/15 rounded-full blur-xl pointer-events-none" />

          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-200">Total Sales</p>
              <div className="flex items-center gap-2.5 mt-2">
                <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-none">
                  2500
                </h3>
                <span className="inline-flex items-center gap-0.5 text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/20 text-[#FFFF99]">
                  <ArrowUp className="w-3 h-3" /> 4.9%
                </span>
              </div>
            </div>

            {/* Icon Circle */}
            <div className="w-13 h-13 rounded-full bg-white text-[#000066] flex items-center justify-center shadow-md shrink-0">
              <ShoppingCart className="w-6 h-6 stroke-[2.2]" />
            </div>
          </div>

          <p className="text-xs text-slate-300 font-medium mt-5 pt-1 border-t border-white/10 flex items-center justify-between">
            <span>Last month: <strong className="text-white">2345</strong></span>
            <span className="text-[10px] text-[#FFFF99] font-bold">100% 60s settled</span>
          </p>
        </div>

        {/* ================= CARD 2: NEW CUSTOMERS ================= */}
        <div className="min-w-[85vw] sm:min-w-0 snap-center shrink-0 sm:shrink relative rounded-3xl p-6 sm:p-7 bg-white border border-slate-200/90 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">New Customer</p>
              <div className="flex items-center gap-2.5 mt-2">
                <h3 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-none">
                  110
                </h3>
                <span className="inline-flex items-center gap-0.5 text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-bold">
                  <ArrowUp className="w-3 h-3" /> 7.5%
                </span>
              </div>
            </div>

            {/* Icon Circle */}
            <div className="w-13 h-13 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-sm shrink-0">
              <UserPlus className="w-6 h-6 stroke-[2.2]" />
            </div>
          </div>

          <p className="text-xs text-slate-400 font-medium mt-5 pt-1 border-t border-slate-100 flex items-center justify-between">
            <span>Last month: <strong className="text-slate-800">89</strong></span>
            <span className="text-[10px] text-emerald-600 font-bold">+23.6% growth</span>
          </p>
        </div>

        {/* ================= CARD 3: RETURN PRODUCTS / 60S PAYOUTS ================= */}
        <div className="min-w-[85vw] sm:min-w-0 snap-center shrink-0 sm:shrink relative rounded-3xl p-6 sm:p-7 bg-white border border-slate-200/90 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Return Products</p>
              <div className="flex items-center gap-2.5 mt-2">
                <h3 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-none">
                  72
                </h3>
                <span className="inline-flex items-center gap-0.5 text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 font-bold">
                  <ArrowDown className="w-3 h-3" /> 5.0%
                </span>
              </div>
            </div>

            {/* Icon Circle */}
            <div className="w-13 h-13 rounded-full bg-sky-500 text-white flex items-center justify-center shadow-sm shrink-0">
              <RotateCcw className="w-6 h-6 stroke-[2.2]" />
            </div>
          </div>

          <p className="text-xs text-slate-400 font-medium mt-5 pt-1 border-t border-slate-100 flex items-center justify-between">
            <span>Last month: <strong className="text-slate-800">60</strong></span>
            <span className="text-[10px] text-slate-400 font-medium">Low chargeback</span>
          </p>
        </div>

        {/* ================= CARD 4: TOTAL REVENUE ================= */}
        <div className="min-w-[85vw] sm:min-w-0 snap-center shrink-0 sm:shrink relative rounded-3xl p-6 sm:p-7 bg-white border border-slate-200/90 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Total Revenue</p>
              <div className="mt-2">
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                  {isNgn ? '₦8,220.64k' : '$8,220.64'}
                </h3>
              </div>
            </div>

            {/* Icon Circle */}
            <div className="w-13 h-13 rounded-full bg-[#000066] text-[#FFFF99] flex items-center justify-center shadow-sm shrink-0">
              <DollarSign className="w-6 h-6 stroke-[2.5]" />
            </div>
          </div>

          <p className="text-xs text-slate-400 font-medium mt-5 pt-1 border-t border-slate-100 flex items-center justify-between">
            <span>Last month: <strong className="text-slate-800">{isNgn ? '₦620.00k' : '$620.00'}</strong></span>
            <span className="text-[10px] text-emerald-600 font-bold">0% Pro fee</span>
          </p>
        </div>

      </div>
    </div>
  );
}
