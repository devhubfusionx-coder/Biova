import React, { useState } from 'react';
import MetricCards from './MetricCards';
import PerformanceChart from './PerformanceChart';
import SalesGauge from './SalesGauge';
import RecentOrdersTable from './RecentOrdersTable';
import { 
  ChevronDown, 
  Upload, 
  SlidersHorizontal 
} from 'lucide-react';

/**
 * OverviewView Component
 * - Exact layout & hierarchy matching the reference image:
 *   1. Sales Overview Header (Title + This Month dropdown + Export + Filter)
 *   2. 4-Card KPI metrics row (swipeable on mobile)
 *   3. 2-Column Performance Overview Bar Chart & Sales Overview Speedometer Gauge
 *   4. Full-width Recent Orders Table
 */
export default function OverviewView({ currency = 'NGN', onNavigateTab }) {
  const [selectedPeriod, setSelectedPeriod] = useState('This Month');

  return (
    <div className="space-y-6 sm:space-y-7 pb-8 max-w-[1400px] mx-auto">
      
      {/* ================= 1. SALES OVERVIEW HEADER ROW ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Sales Overview
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
            Your current sales summary and activity
          </p>
        </div>

        {/* Right Action Bar (Period + Export + Filter) */}
        <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
          
          {/* Period Dropdown */}
          <div className="relative">
            <button
              type="button"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200/90 text-xs sm:text-sm font-semibold text-slate-700 shadow-2xs transition-colors cursor-pointer"
            >
              <span>{selectedPeriod}</span>
              <ChevronDown className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          {/* Export Button */}
          <button
            type="button"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200/90 text-xs sm:text-sm font-semibold text-slate-700 shadow-2xs transition-colors cursor-pointer"
          >
            <Upload className="w-4 h-4 text-slate-500" />
            <span>Export</span>
          </button>

          {/* Filter Primary Button */}
          <button
            type="button"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#000066] hover:bg-[#000080] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#FFFF99]" />
            <span>Filter</span>
          </button>

        </div>
      </div>

      {/* ================= 2. 4-CARD KPI METRICS (SWIPEABLE ON MOBILE) ================= */}
      <MetricCards currency={currency} />

      {/* ================= 3. PERFORMANCE CHART & SALES GAUGE ROW ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Performance Overview Bar Chart (~65%) */}
        <div className="lg:col-span-8">
          <PerformanceChart currency={currency} />
        </div>

        {/* Right Column: Sales Overview Radial Speedometer Gauge (~35%) */}
        <div className="lg:col-span-4">
          <SalesGauge currency={currency} />
        </div>
      </div>

      {/* ================= 4. RECENT ORDERS TABLE ================= */}
      <RecentOrdersTable onViewAllOrders={() => onNavigateTab && onNavigateTab('payouts')} />

    </div>
  );
}
