import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  Store, 
  ArrowLeftRight, 
  Calendar, 
  Users, 
  Settings, 
  Sparkles, 
  ExternalLink,
  ChevronRight,
  LogOut,
  Zap,
  HelpCircle
} from 'lucide-react';
import BiovaLogo from '../../common/BiovaLogo';

/**
 * Dashboard Sidebar Component
 * - Light theme layout with Deep Navy (#000066) active states & Chalk (#FFFF99) highlights
 * - Clean navigation items, live store quick link, Pro plan status, and creator profile
 */
export default function Sidebar({ 
  activeTab = 'overview', 
  setActiveTab, 
  onNavigateToHome,
  mobileOpen = false,
  setMobileOpen
}) {
  const navigationItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'products', label: 'Digital Products', icon: Package, badge: '5' },
    { id: 'storefront', label: 'Bio Storefront', icon: Store },
    { id: 'payouts', label: 'Instant Payouts', icon: ArrowLeftRight, badge: '60s' },
    { id: 'calendar', label: '1:1 Bookings', icon: Calendar, badge: '2 new' },
    { id: 'customers', label: 'Customers & CRM', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-white border-r border-slate-200/90 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top Branding & Store Switcher */}
        <div className="p-5">
          {/* Biova Logo */}
          <div className="flex items-center justify-between pb-5 border-b border-slate-100">
            <button 
              onClick={onNavigateToHome}
              className="flex items-center gap-2 text-left focus:outline-none group cursor-pointer"
            >
              <BiovaLogo className="h-6 w-auto" />
            </button>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#000066]/5 border border-[#000066]/10 text-[11px] font-bold text-[#000066]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live
            </span>
          </div>

          {/* Quick Bio Link Launcher */}
          <div className="mt-4 p-3 rounded-2xl bg-slate-50 hover:bg-[#D6E2EE]/30 border border-slate-200/80 transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-[#000066] text-[#FFFF99] flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                  TB
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-800 truncate">biova.me/tobi</p>
                  <p className="text-[10px] text-slate-500 font-medium truncate">14.8k Store Visitors</p>
                </div>
              </div>
              <button 
                onClick={() => setActiveTab('storefront')}
                className="p-1.5 text-slate-400 hover:text-[#000066] hover:bg-white rounded-lg transition-colors cursor-pointer"
                title="Customize Storefront"
              >
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="mt-6 space-y-1.5">
            <p className="px-3 pb-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Creator Hub
            </p>
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (setMobileOpen) setMobileOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-[#000066] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#000066] hover:bg-slate-100/80'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#FFFF99]' : 'text-slate-400 group-hover:text-[#000066]'}`} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span 
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isActive 
                          ? 'bg-[#FFFF99] text-[#000066]' 
                          : item.badge === '60s'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60'
                            : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section: Pro Upgrade Card & Creator Profile */}
        <div className="p-4 border-t border-slate-200/80 space-y-3">
          
          {/* Pro Plan Card */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#000066] to-[#00004d] text-white relative overflow-hidden shadow-sm">
            <div className="absolute -right-3 -bottom-3 w-16 h-16 bg-[#FFFF99]/10 rounded-full blur-lg pointer-events-none" />
            <div className="flex items-center justify-between mb-1.5">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFFF99] text-[#000066]">
                <Zap className="w-2.5 h-2.5 fill-current" />
                0% Take-Rate
              </span>
              <span className="text-[10px] text-slate-300 font-medium">Pro Active</span>
            </div>
            <p className="text-xs font-bold text-white">Keep 100% of Sales</p>
            <p className="text-[10px] text-slate-300 mt-0.5">Instant settlements direct to bank</p>
          </div>

          {/* User Profile Mini Bar */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2.5">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                alt="Creator Profile"
                className="w-9 h-9 rounded-xl object-cover ring-2 ring-slate-100"
              />
              <div className="text-left">
                <p className="text-xs font-bold text-slate-800 leading-tight">Tobi Adeyemi</p>
                <p className="text-[10px] text-slate-400 font-medium">tobi@biova.me</p>
              </div>
            </div>

            <button
              onClick={onNavigateToHome}
              className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

        </div>
      </aside>
    </>
  );
}
