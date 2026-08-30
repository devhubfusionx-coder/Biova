import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  Store, 
  Zap, 
  Settings 
} from 'lucide-react';

/**
 * MobileBottomNav Component
 * - Appears strictly on mobile devices (hidden md:hidden)
 * - Fixed bottom navigation bar for intuitive thumb-friendly routing
 */
export default function MobileBottomNav({ activeTab = 'overview', setActiveTab }) {
  const tabs = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'storefront', label: 'Storefront', icon: Store },
    { id: 'payouts', label: 'Payouts', icon: Zap },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200/90 px-2 py-1.5 flex items-center justify-around shadow-lg">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab && setActiveTab(tab.id)}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
              isActive
                ? 'text-[#000066] font-bold'
                : 'text-slate-400 hover:text-slate-600 font-medium'
            }`}
          >
            <div className={`p-1 rounded-lg ${isActive ? 'bg-[#000066]/10' : ''}`}>
              <Icon className={`w-5 h-5 ${isActive ? 'text-[#000066] stroke-[2.5]' : 'stroke-[1.8]'}`} />
            </div>
            <span className="text-[10px] mt-0.5 leading-tight">
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
