import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import BiovaLogo from '../../common/BiovaLogo';
import ArrowButton from '../../common/ArrowButton';
import WordReveal from '../../common/WordReveal';
import ScrollReveal from '../../common/ScrollReveal';

/**
 * Biova Footer Section (With Scroll & Word Reveal Animations)
 * - Headline reveals word-by-word into Deep Navy Blue on scroll
 * - Navigation matrix and giant brand wordmark smoothly fade in
 */
export default function Footer({ onNavigateToSignup }) {
  const linkColumns = [
    {
      title: 'Product',
      links: [
        { label: '60s Store Builder', href: '#store-builder' },
        { label: 'Instant Settlements', href: '#how-it-works' },
        { label: 'VIP Telegram Bot', href: '#features' },
        { label: 'Calendar Booking', href: '#calendar' },
        { label: 'Competitor Comparison', href: '#comparison' },
        { label: 'Pricing Plans', href: '#pricing' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Creator Playbook 2026', href: '#playbook' },
        { label: 'How to Sell Notion Templates', href: '#notion' },
        { label: 'E-Book Pricing Guide', href: '#ebook' },
        { label: 'Take-Rate Fee Calculator', href: '#calculator' },
        { label: 'Creator Community', href: '#community' },
      ],
    },
    {
      title: 'Payouts & Banks',
      links: [
        { label: 'Moniepoint Direct', href: '#moniepoint' },
        { label: 'OPay Real-Time', href: '#opay' },
        { label: 'Kuda & Commercial Banks', href: '#banks' },
        { label: 'Paystack & Cards', href: '#paystack' },
        { label: 'USDT Multi-Chain', href: '#usdt' },
      ],
    },
    {
      title: 'Careers',
      links: [
        { label: 'Senior Full-Stack Engineer', href: '#careers' },
        { label: 'Creator Success Specialist', href: '#careers' },
        { label: 'Fintech Partnerships Lead', href: '#careers' },
        { label: 'Growth Marketing Manager', href: '#careers' },
      ],
    },
  ];

  return (
    <footer className="relative bg-[#FFFF99] text-[#000066] pt-16 sm:pt-24 lg:pt-28 pb-10 sm:pb-16 overflow-hidden border-t-2 border-[#000066]/10">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-20">
        
        {/* ================= TOP CTA AREA ================= */}
        <div className="space-y-6">
          <h2 className="text-3xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
            <WordReveal
              text="Start selling with Biova today."
              activeColor="text-[#000066]"
              inactiveColor="text-[#000066]/30"
              stagger={60}
            />
          </h2>

          <ScrollReveal delay={150}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center justify-between pt-1">
              <div className="md:col-span-4">
                <ArrowButton
                  onClick={onNavigateToSignup}
                  bg="#000066"
                  text="#ffffff"
                  iconBg="#FFFF99"
                  iconColor="#000066"
                  hoverBg="#000080"
                  className="w-full sm:w-auto"
                >
                  Start Selling Now
                </ArrowButton>
              </div>

              <div className="md:col-span-8 md:text-right">
                <p className="text-sm sm:text-base lg:text-lg text-[#000066]/80 max-w-xl md:ml-auto leading-relaxed font-medium">
                  Create your store in 60 seconds and start receiving instant bank payouts on every sale. Zero setup fees.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* ================= MIDDLE NAVIGATION MATRIX ================= */}
        <ScrollReveal delay={200}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 lg:gap-12 pt-6 sm:pt-8 border-t border-[#000066]/15">
            {linkColumns.map((col, idx) => (
              <div key={idx} className="space-y-3">
                <h3 className="font-bold text-xs sm:text-sm text-[#000066] tracking-tight">
                  {col.title}
                </h3>
                <ul className="space-y-2 text-xs">
                  {col.links.map((link, lIdx) => (
                    <li key={lIdx}>
                      <a
                        href={link.href}
                        className="text-[#000066]/75 hover:text-[#000066] hover:underline underline-offset-4 transition-colors font-medium block py-0.5"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* ================= MASSIVE BRAND WORDMARK & CROSSHAIRS ================= */}
        <ScrollReveal delay={250} scale={true}>
          <div className="relative pt-8 sm:pt-14 border-t border-[#000066]/20">
            
            <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 text-[#000066]/40 font-mono text-xs sm:text-base select-none pointer-events-none">
              +
            </div>
            <div className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 text-[#000066]/40 font-mono text-xs sm:text-base select-none pointer-events-none">
              +
            </div>

            <div className="w-full flex items-center justify-center py-2 select-none">
              <BiovaLogo color="#000066" className="w-full h-auto max-h-16 sm:max-h-36 md:max-h-52 object-contain" />
            </div>

            {/* Sub-footer Copyright & Legal Bar */}
            <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] sm:text-xs text-[#000066]/70 gap-3 border-t border-[#000066]/10 text-center sm:text-left">
              <p className="font-medium">
                &copy; {new Date().getFullYear()} Biova Technologies Inc. All rights reserved.
              </p>
              <div className="flex items-center gap-4 sm:gap-6 font-medium">
                <a href="#privacy" className="hover:text-[#000066] transition-colors">Privacy Policy</a>
                <a href="#terms" className="hover:text-[#000066] transition-colors">Terms of Service</a>
                <a href="#security" className="hover:text-[#000066] transition-colors">Security & Trust</a>
              </div>
            </div>

          </div>
        </ScrollReveal>

      </div>
    </footer>
  );
}
