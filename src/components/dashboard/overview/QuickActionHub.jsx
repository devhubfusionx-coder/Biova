import React from 'react';
import { 
  FileText, 
  Layout, 
  Calendar, 
  Send, 
  Landmark, 
  Plus, 
  Sparkles,
  ArrowUpRight
} from 'lucide-react';

/**
 * Dashboard QuickActionHub Component
 * - 60-second product creators and setup launchers
 */
export default function QuickActionHub({ onSelectAction }) {
  const actions = [
    {
      id: 'ebook',
      title: 'Upload E-Book / PDF',
      desc: 'Instant encrypted file delivery',
      icon: FileText,
      color: 'bg-blue-50 text-blue-700 border-blue-200/60',
      iconBg: 'bg-blue-600 text-white',
    },
    {
      id: 'notion',
      title: 'Sell Notion Template',
      desc: 'Duplicate link + onboarding video',
      icon: Layout,
      color: 'bg-amber-50 text-amber-800 border-amber-200/60',
      iconBg: 'bg-amber-500 text-white',
    },
    {
      id: 'coaching',
      title: 'Schedule 1-on-1 Call',
      desc: 'Calendar booking + auto Meet link',
      icon: Calendar,
      color: 'bg-indigo-50 text-indigo-800 border-indigo-200/60',
      iconBg: 'bg-indigo-600 text-white',
    },
    {
      id: 'telegram',
      title: 'Monetize Telegram VIP',
      desc: 'Automated paid invite bot link',
      icon: Send,
      color: 'bg-sky-50 text-sky-800 border-sky-200/60',
      iconBg: 'bg-sky-500 text-white',
    },
  ];

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-xs">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
        <div>
          <h3 className="text-base font-bold text-[#000066]">Quick Create Launchers</h3>
          <p className="text-xs text-slate-500">Launch a new digital asset in under 60 seconds</p>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
          <Sparkles className="w-3.5 h-3.5 text-[#000066]" />
          Zero tech setup
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {actions.map((act) => {
          const Icon = act.icon;

          return (
            <button
              key={act.id}
              onClick={() => onSelectAction && onSelectAction(act.id)}
              className="p-4 rounded-xl border border-slate-200/80 hover:border-[#000066]/30 bg-slate-50/60 hover:bg-slate-50 text-left transition-all duration-150 hover:-translate-y-0.5 hover:shadow-xs group cursor-pointer flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-9 h-9 rounded-lg ${act.iconBg} flex items-center justify-center shadow-xs`}>
                  <Icon className="w-4 h-4" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#000066] transition-colors" />
              </div>

              <div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-[#000066] transition-colors">
                  {act.title}
                </h4>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-tight">
                  {act.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
