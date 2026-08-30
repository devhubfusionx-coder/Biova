import React, { useState } from 'react';
import { Check, X, Sparkles } from 'lucide-react';
import ArrowButton from '../../common/ArrowButton';
import BiovaLogo from '../../common/BiovaLogo';
import WordReveal from '../../common/WordReveal';
import ScrollReveal from '../../common/ScrollReveal';

/**
 * Biova Competitor Comparison Section (With Scroll & Word Reveal Animations)
 * - Headline reveals word-by-word from gray to Deep Navy Blue
 * - Comparison cards/table smoothly animate up on scroll
 */
export default function Comparison({ onNavigateToSignup }) {
  const [selectedMobileCompetitor, setSelectedMobileCompetitor] = useState('gumroad');

  const comparisonData = [
    {
      feature: 'Bank Payout Speed',
      biova: { text: 'Instant (60 Seconds)', positive: true, highlight: true },
      gumroad: { text: '7–14 Days (Blocked in Africa)', positive: false },
      selar: { text: '24–48 Hours', positive: false },
      linktree: { text: 'No native payouts', positive: false },
    },
    {
      feature: 'Transaction Take Rate',
      biova: { text: '0% on Pro (5% on Free)', positive: true, highlight: true },
      gumroad: { text: '10% Flat Fee', positive: false },
      selar: { text: '4%–5% + ₦50 fee', positive: false },
      linktree: { text: '$9–$24/mo sub required', positive: false },
    },
    {
      feature: 'Local African Checkout (Moniepoint, OPay, Transfers)',
      biova: { text: 'Native 1-Click Transfers, Cards & USDT', positive: true },
      gumroad: { text: 'Credit Card only (High decline rates)', positive: false },
      selar: { text: 'Cards & Transfers', positive: true },
      linktree: { text: 'Stripe / PayPal only', positive: false },
    },
    {
      feature: 'Automated VIP Telegram / WhatsApp Invites',
      biova: { text: 'Built-in single-use invite bot', positive: true },
      gumroad: { text: 'Requires paid Zapier setup', positive: false },
      selar: { text: 'Basic link redirect only', positive: false },
      linktree: { text: 'Not supported', positive: false },
    },
    {
      feature: 'Expiring & Signed File Download Security',
      biova: { text: 'Encrypted & time-expiring links', positive: true },
      gumroad: { text: 'Standard static link', positive: true },
      selar: { text: 'Standard download link', positive: true },
      linktree: { text: 'External hosting needed', positive: false },
    },
    {
      feature: '1-on-1 Calendar Booking + Payments',
      biova: { text: 'Native Google Calendar sync', positive: true },
      gumroad: { text: 'Not available natively', positive: false },
      selar: { text: 'Basic calendar support', positive: true },
      linktree: { text: 'Requires Calendly embed', positive: false },
    },
  ];

  return (
    <section id="comparison" className="relative bg-white py-16 sm:py-24 lg:py-32 overflow-hidden border-t border-slate-200">
      
      {/* Background Architectural Grid Pattern */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.35]" 
        style={{
          backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ================= HEADER AREA ================= */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <ScrollReveal delay={50}>
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#000066]" />
              <span>Competitive Analysis (PRD §2)</span>
            </div>
          </ScrollReveal>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-medium tracking-tight px-2">
            <WordReveal
              text="Stop losing 10% in fees and waiting days for payouts."
              activeColor="text-[#000066]"
              inactiveColor="text-slate-300"
              stagger={45}
            />
          </h2>
          
          <ScrollReveal delay={200}>
            <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Traditional platforms charge excessive commissions, delay your settlements, or lock out African creator bank accounts. Here is why creators choose Biova.
            </p>
          </ScrollReveal>
        </div>

        {/* ================= MOBILE VIEW: COMPARISON CARDS (< md) ================= */}
        <div className="md:hidden space-y-4">
          <div className="flex items-center p-1 bg-slate-100 rounded-2xl border border-slate-200 text-xs font-semibold">
            {[
              { id: 'gumroad', label: 'vs Gumroad' },
              { id: 'selar', label: 'vs Selar' },
              { id: 'linktree', label: 'vs Linktree' },
            ].map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedMobileCompetitor(c.id)}
                className={`flex-1 py-2 rounded-xl transition-all ${
                  selectedMobileCompetitor === c.id
                    ? 'bg-[#000066] text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {comparisonData.map((item, idx) => {
              const compData = item[selectedMobileCompetitor];
              return (
                <ScrollReveal key={idx} delay={idx * 60} duration={600}>
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2.5">
                    <h4 className="text-xs font-bold text-slate-900">{item.feature}</h4>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-200 text-emerald-900">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block mb-0.5">
                          Biova
                        </span>
                        <p className="font-semibold">{item.biova.text}</p>
                      </div>

                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5 capitalize">
                          {selectedMobileCompetitor}
                        </span>
                        <p className="font-medium text-slate-600">{compData.text}</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* ================= DESKTOP VIEW: COMPARISON TABLE (>= md) ================= */}
        <ScrollReveal delay={150} duration={800} className="hidden md:block">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80">
                    <th className="py-5 px-6 text-xs font-bold uppercase tracking-wider text-slate-500 w-1/3">
                      Features & Economics
                    </th>
                    
                    <th className="py-5 px-6 bg-[#000066] text-white w-1/4 relative">
                      <div className="flex items-center justify-between">
                        <BiovaLogo color="#ffffff" className="h-6 w-auto" />
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide bg-[#FFFF99] text-[#000066] px-2.5 py-0.5 rounded-full shadow-2xs">
                          <Sparkles className="w-3 h-3" />
                          Best Choice
                        </span>
                      </div>
                    </th>

                    <th className="py-5 px-6 text-sm font-bold text-slate-700 w-1/5">
                      Gumroad
                    </th>

                    <th className="py-5 px-6 text-sm font-bold text-slate-700 w-1/5">
                      Selar
                    </th>

                    <th className="py-5 px-6 text-sm font-bold text-slate-700 w-1/5">
                      Linktree
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {comparisonData.map((row, idx) => (
                    <tr 
                      key={idx} 
                      className="hover:bg-slate-50/60 transition-colors"
                    >
                      <td className="py-4 px-6 font-medium text-slate-900 pr-4">
                        {row.feature}
                      </td>

                      <td className="py-4 px-6 bg-[#000066]/[0.03] border-x border-[#000066]/10 font-semibold text-[#000066]">
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded-full bg-[#000066] text-[#FFFF99] flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                          <span className={row.biova.highlight ? 'text-emerald-700 font-bold' : 'text-[#000066]'}>
                            {row.biova.text}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 px-6 text-slate-600">
                        <div className="flex items-center gap-2">
                          {row.gumroad.positive ? (
                            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <X className="w-4 h-4 text-rose-500 shrink-0" />
                          )}
                          <span className={!row.gumroad.positive ? 'text-slate-500' : 'text-slate-700'}>
                            {row.gumroad.text}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 px-6 text-slate-600">
                        <div className="flex items-center gap-2">
                          {row.selar.positive ? (
                            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <X className="w-4 h-4 text-rose-500 shrink-0" />
                          )}
                          <span className={!row.selar.positive ? 'text-slate-500' : 'text-slate-700'}>
                            {row.selar.text}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 px-6 text-slate-600">
                        <div className="flex items-center gap-2">
                          {row.linktree.positive ? (
                            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <X className="w-4 h-4 text-rose-500 shrink-0" />
                          )}
                          <span className={!row.linktree.positive ? 'text-slate-500' : 'text-slate-700'}>
                            {row.linktree.text}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

            <div className="bg-slate-50 border-t border-slate-200 px-6 py-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <h4 className="font-bold text-sm text-[#000066]">
                  Ready to upgrade your creator business?
                </h4>
                <p className="text-xs text-slate-500">
                  Migrate in 60 seconds with zero downtime and instant bank settlements.
                </p>
              </div>

              <ArrowButton 
                onClick={onNavigateToSignup}
                bg="#000066"
                text="#ffffff"
                iconBg="#FFFF99"
                iconColor="#000066"
                hoverBg="#000080"
                className="w-full sm:w-auto"
              >
                Get started with Biova
              </ArrowButton>
            </div>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
