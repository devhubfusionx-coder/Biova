import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * PerformanceChart Component
 * - Replicates the reference bar chart with interactive August tooltip
 * - Displays Y-axis guidelines (0k, 5k, 10k, 20k, 30k, 40k)
 * - Highlights active month with diagonal stripes / brand gradient
 */
export default function PerformanceChart({ currency = 'NGN' }) {
  const [activeMonth, setActiveMonth] = useState('Aug');
  const [timeframe, setTimeframe] = useState('This Week');

  const monthsData = [
    { month: 'May', height: '85%', sales: 380, revenue: '₦3.8M' },
    { month: 'Jun', height: '45%', sales: 210, revenue: '₦2.1M' },
    { month: 'Jul', height: '28%', sales: 140, revenue: '₦1.4M' },
    { month: 'Aug', height: '70%', sales: 440, revenue: '₦4.5M', active: true },
    { month: 'Sep', height: '35%', sales: 180, revenue: '₦1.8M' },
    { month: 'Oct', height: '62%', sales: 310, revenue: '₦3.1M' },
    { month: 'Nov', height: '80%', sales: 410, revenue: '₦4.1M' },
    { month: 'Dec', height: '32%', sales: 160, revenue: '₦1.6M' },
  ];

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs flex flex-col justify-between h-full relative">
      
      {/* Chart Header */}
      <div className="flex items-center justify-between pb-6">
        <div>
          <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">Performance Overview</h3>
        </div>

        {/* Timeframe Dropdown */}
        <div className="relative">
          <button
            type="button"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700 transition-colors cursor-pointer"
          >
            <span>{timeframe}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>
        </div>
      </div>

      {/* Chart Canvas Area */}
      <div className="relative pt-4 pb-2 flex-1 min-h-[260px] flex items-end">
        
        {/* Y-Axis Labels & Dotted Horizontal Gridlines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-8">
          {[
            { label: '40k', top: '0%' },
            { label: '30k', top: '20%' },
            { label: '20k', top: '40%' },
            { label: '10k', top: '60%' },
            { label: '5k', top: '80%' },
            { label: '0k', top: '100%' },
          ].map((grid, idx) => (
            <div key={idx} className="flex items-center w-full">
              <span className="text-[11px] font-semibold text-slate-400 w-8 shrink-0 text-left">
                {grid.label}
              </span>
              <div className="flex-1 border-b border-dashed border-slate-200/70 ml-2" />
            </div>
          ))}
        </div>

        {/* Floating Tooltip (Positioned over August bar) */}
        <div className="absolute top-6 left-[18%] sm:left-[22%] md:left-[26%] z-20 bg-white rounded-2xl p-3.5 shadow-xl border border-slate-100 transition-all pointer-events-none animate-in fade-in zoom-in-95">
          <p className="text-xs font-bold text-slate-900 mb-1.5">August 2026</p>
          <div className="space-y-1 text-xs">
            <div className="flex items-center justify-between gap-4 text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-slate-300" />
                <span>Total Sales</span>
              </span>
              <span className="font-bold text-slate-800">440</span>
            </div>
            <div className="flex items-center justify-between gap-4 text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#000066]" />
                <span>Total Revenue</span>
              </span>
              <span className="font-extrabold text-[#000066]">₦4.5M</span>
            </div>
          </div>
        </div>

        {/* Bars Container */}
        <div className="w-full pl-10 pr-2 grid grid-cols-8 gap-2 sm:gap-4 items-end h-[210px] z-10">
          {monthsData.map((item) => {
            const isAug = item.month === activeMonth;

            return (
              <div 
                key={item.month}
                onClick={() => setActiveMonth(item.month)}
                className="flex flex-col items-center h-full justify-end group cursor-pointer"
              >
                {/* Bar */}
                <div className="w-full max-w-[48px] h-full flex items-end justify-center relative">
                  
                  {/* Background Pillar Base */}
                  <div
                    style={{ height: item.height }}
                    className={`w-full rounded-2xl transition-all duration-300 relative overflow-hidden ${
                      isAug
                        ? 'bg-gradient-to-t from-[#000066] to-[#2563EB] shadow-lg shadow-[#000066]/20'
                        : 'bg-slate-100 group-hover:bg-slate-200'
                    }`}
                  >
                    {/* Active Month Subtle Diagonal Pattern overlay */}
                    {isAug && (
                      <>
                        <div 
                          className="absolute inset-0 opacity-25 pointer-events-none"
                          style={{
                            backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.4) 0px, rgba(255,255,255,0.4) 2px, transparent 2px, transparent 6px)'
                          }}
                        />
                        {/* Dot indicator at apex */}
                        <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white ring-2 ring-[#000066]" />
                      </>
                    )}
                  </div>
                </div>

                {/* X-Axis Month Label */}
                <span className={`text-xs font-semibold mt-3 transition-colors ${
                  isAug ? 'text-[#000066] font-extrabold' : 'text-slate-500 group-hover:text-slate-800'
                }`}>
                  {item.month}
                </span>
              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
}
