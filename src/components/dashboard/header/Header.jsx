import React from 'react';
import { 
  Bell, 
  Settings, 
  ExternalLink,
  ChevronDown
} from 'lucide-react';
import BiovaLogo from '../../common/BiovaLogo';

/**
 * Dashboard Header Component
 * - Exact layout from the reference image:
 *   - Left: Biova Logo & Brand
 *   - Center: Floating pill navigation (Dashboard, Products, Storefront, Payouts, Analytics)
 *   - Right: Notification Bell, Settings, Creator Profile Avatar + Name/Email
 */
export default function Header({ 
  activeTab = 'overview', 
  setActiveTab,
  onNavigateToHome,
  storeHandle = 'tobi'
}) {
  const navTabs = [
    { id: 'overview', label: 'Dashboard' },
    { id: 'products', label: 'Products' },
    { id: 'storefront', label: 'Storefront' },
    { id: 'payouts', label: 'Payouts' },
    { id: 'analytics', label: 'Analytics' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
      
      {/* ================= LEFT: Brand Logo ================= */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={onNavigateToHome}
          className="flex items-center gap-2.5 focus:outline-none group cursor-pointer"
        >
          {/* Biova Logo with lightning bolt icon */}
          <BiovaLogo className="h-7 w-auto" />
        </button>
      </div>

      {/* ================= CENTER: Floating Pill Navigation Tabs ================= */}
      <nav className="hidden md:flex items-center gap-1.5 p-1 rounded-full bg-slate-100/90 border border-slate-200/70">
        {navTabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab && setActiveTab(tab.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* ================= RIGHT: Notifications, Settings & Creator Profile ================= */}
      <div className="flex items-center gap-3 shrink-0">
        
        {/* Notification Bell with Badge Dot */}
        <button
          type="button"
          className="relative p-2.5 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-[#000066] transition-colors cursor-pointer"
          aria-label="Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
        </button>

        {/* Settings Icon */}
        <button
          type="button"
          onClick={() => setActiveTab && setActiveTab('settings')}
          className="p-2.5 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-[#000066] transition-colors cursor-pointer"
          aria-label="Settings"
        >
          <Settings className="w-4 h-4" />
        </button>

        {/* Creator Profile Chip */}
        <button
          type="button"
          onClick={() => setActiveTab && setActiveTab('profile')}
          className={`flex items-center gap-2.5 p-1.5 sm:px-3 sm:py-1.5 rounded-2xl border transition-all cursor-pointer ${
            activeTab === 'profile'
              ? 'border-[#000066] bg-slate-50 ring-1 ring-[#000066]'
              : 'border-slate-200 bg-white hover:bg-slate-50'
          }`}
          title="Creator Profile"
        >
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
            alt="Creator Profile"
            className="w-8 h-8 rounded-full object-cover ring-1 ring-slate-200"
          />
          <div className="hidden sm:block text-left">
            <h4 className="text-xs font-bold text-slate-900 leading-tight">Tobi Adeyemi</h4>
            <p className="text-[10px] text-slate-400 font-medium leading-tight">@tobi</p>
          </div>
        </button>

      </div>

    </header>
  );
}
