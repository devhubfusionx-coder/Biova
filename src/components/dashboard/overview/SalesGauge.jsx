import React from 'react';
import { MoreHorizontal, ArrowUpRight } from 'lucide-react';

/**
 * SalesGauge Component
 * - Semi-circular radial gauge with segmented gradient arc ticks matching reference
 * - Displays 70.8% Sales Growth and bottom two KPI sub-boxes
 */
export default function SalesGauge({ currency = 'NGN' }) {
  // 14 segmented ticks arranged along a semi-circle arch
  const totalTicks = 14;
  const activeTicks = Math.round(totalTicks * 0.71); // ~10 active filled ticks

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs flex flex-col justify-between h-full">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-2">
        <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">Sales Overview</h3>
        <button
          type="button"
          className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
        >
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Radial Speedometer Gauge Area */}
      <div className="relative flex flex-col items-center justify-center my-auto py-4">
        
        {/* SVG Segmented Arc Gauge */}
        <div className="relative w-64 h-36 flex items-center justify-center">
          <svg
            viewBox="0 0 240 140"
            className="w-full h-full overflow-visible"
          >
            <defs>
              <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F59E0B" />
                <stop offset="50%" stopColor="#FB923C" />
                <stop offset="100%" stopColor="#FDE68A" />
              </linearGradient>
            </defs>

            {/* Render 14 Segmented Radial Ticks */}
            {Array.from({ length: totalTicks }).map((_, i) => {
              // Angles from 180 deg (left) to 0 deg (right)
              const angleDeg = 180 - (i * (180 / (totalTicks - 1)));
              const angleRad = (angleDeg * Math.PI) / 180;
              const cx = 120;
              const cy = 125;
              const innerR = 74;
              const outerR = 104;

              const x1 = cx + innerR * Math.cos(angleRad);
              const y1 = cy - innerR * Math.sin(angleRad);
              const x2 = cx + outerR * Math.cos(angleRad);
              const y2 = cy - outerR * Math.sin(angleRad);

              const isActive = i < activeTicks;

              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isActive ? 'url(#gaugeGradient)' : '#E2E8F0'}
                  strokeWidth="11"
                  strokeLinecap="round"
                  className="transition-all duration-300"
                />
              );
            })}
          </svg>

          {/* Center Value */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-center pointer-events-none">
            <h4 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-none">
              70.8%
            </h4>
            <p className="text-xs font-bold text-slate-500 mt-1 uppercase tracking-wider">
              Sales Growth
            </p>
          </div>
        </div>

      </div>

      {/* Bottom KPI Badges (2 Columns) */}
      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
        
        {/* Left Badge: Number of Sales */}
        <div className="p-3 sm:p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
          <p className="text-[11px] font-semibold text-slate-500">Number of Sales</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-base sm:text-lg font-black text-slate-900">2,343</span>
            <span className="inline-flex items-center text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-amber-500 text-white">
              4.5% <ArrowUpRight className="w-2.5 h-2.5" />
            </span>
          </div>
        </div>

        {/* Right Badge: Total Revenue */}
        <div className="p-3 sm:p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
          <p className="text-[11px] font-semibold text-slate-500">Total Revenue</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-base sm:text-lg font-black text-slate-900">
              {currency === 'NGN' ? '₦30.9M' : '$30.9k'}
            </span>
            <span className="inline-flex items-center text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-slate-900 text-white">
              4.5% <ArrowUpRight className="w-2.5 h-2.5" />
            </span>
          </div>
        </div>

      </div>

    </div>
  );
}
