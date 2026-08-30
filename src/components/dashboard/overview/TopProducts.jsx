import React from 'react';
import { 
  Download, 
  Layers, 
  Calendar, 
  Send, 
  TrendingUp, 
  MoreVertical,
  Edit2
} from 'lucide-react';

/**
 * Dashboard TopProducts Component
 * - Displays creator's digital products ranked by revenue and units sold
 */
export default function TopProducts({ onManageProducts }) {
  const products = [
    {
      id: 1,
      title: 'UI/UX Design Masterclass 2026',
      type: 'E-Book & Video',
      price: '₦8,500',
      sales: 42,
      revenue: '₦357,000',
      icon: Download,
      iconBg: 'bg-[#000066] text-[#FFFF99]',
    },
    {
      id: 2,
      title: 'Agency OS Notion Workspace',
      type: 'Notion Template',
      price: '₦15,000',
      sales: 11,
      revenue: '₦165,000',
      icon: Layers,
      iconBg: 'bg-[#FFFF99] text-[#000066] border border-black/5',
    },
    {
      id: 3,
      title: '1-on-1 Portfolio & Career Strategy',
      type: '45m Coaching Call',
      price: '₦35,000',
      sales: 3,
      revenue: '₦105,000',
      icon: Calendar,
      iconBg: 'bg-indigo-600 text-white',
    },
  ];

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-xs flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-[#000066]">Top Performing Products</h3>
            <p className="text-xs text-slate-500">Your highest-converting digital assets</p>
          </div>
          <button 
            onClick={onManageProducts}
            className="text-xs font-bold text-[#000066] hover:underline cursor-pointer"
          >
            Manage all
          </button>
        </div>

        <div className="space-y-3 pt-4">
          {products.map((prod) => {
            const Icon = prod.icon;

            return (
              <div 
                key={prod.id}
                className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/70 hover:bg-slate-100/70 transition-all flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-10 h-10 rounded-xl ${prod.iconBg} flex items-center justify-center shrink-0 shadow-xs`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs sm:text-sm font-bold text-slate-800 truncate">
                      {prod.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                      <span>{prod.type}</span>
                      <span>•</span>
                      <span className="font-semibold text-slate-700">{prod.price}</span>
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs sm:text-sm font-extrabold text-[#000066] block">
                    {prod.revenue}
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium">
                    {prod.sales} sold
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <span>Average Order Value: <strong className="text-slate-800">₦10,800</strong></span>
        <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">0% platform fee</span>
      </div>
    </div>
  );
}
