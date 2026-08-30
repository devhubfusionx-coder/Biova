import React, { useState } from 'react';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import WordReveal from '../../common/WordReveal';
import ScrollReveal from '../../common/ScrollReveal';

/**
 * Biova FAQ Section (With Scroll & Word Reveal Animations)
 * - Headline illuminates word-by-word into Deep Navy Blue on scroll
 * - Accordion items smoothly fade and slide in
 */
export default function Faq() {
  const [activeTab, setActiveTab] = useState('features');
  const [openIndex, setOpenIndex] = useState(0);

  const tabs = [
    { id: 'features', label: 'Store & Features' },
    { id: 'payouts', label: 'Payouts & Fees' },
    { id: 'security', label: 'Security & Support' },
  ];

  const faqData = {
    features: [
      {
        question: 'What makes Biova different from other digital storefronts?',
        answer:
          'Unlike legacy platforms that charge 10% take rates or delay payouts by weeks, Biova settles payments directly into your local Nigerian bank account in 60 seconds with 0% platform fees on Pro.',
      },
      {
        question: 'What types of digital products can I sell on Biova?',
        answer:
          'You can sell E-books (PDF/EPUB), Notion templates, video courses, 1-on-1 calendar coaching sessions, paid newsletters, and automated VIP Telegram/WhatsApp community memberships.',
      },
      {
        question: 'How does the 1-on-1 calendar booking integration work?',
        answer:
          'Biova natively connects to your Google Calendar. Clients select available slots, pay upfront in 1 click, and calendar invites with Google Meet links are dispatched automatically.',
      },
      {
        question: 'How do automated VIP Telegram & WhatsApp groups work?',
        answer:
          'When a customer buys VIP community access, our automated bot creates a single-use invite link. When their subscription expires, access is automatically revoked.',
      },
      {
        question: 'Can I connect my own custom domain to my storefront?',
        answer:
          'Yes! You can use your default free handle (biova.me/yourname) or connect your own custom domain (e.g. store.yourbrand.com) with free SSL included.',
      },
    ],
    payouts: [
      {
        question: 'How fast do I receive funds in my bank account after a sale?',
        answer:
          'Payouts are automated and real-time. Within 60 seconds of a customer completing checkout, funds settle directly into your Moniepoint, OPay, Kuda, or commercial bank account.',
      },
      {
        question: 'What are the platform transaction fees?',
        answer:
          'Biova Pro users enjoy 0% platform fees. On our Starter free plan, we charge a low 5% flat fee with no monthly subscription required.',
      },
      {
        question: 'What payment methods can my buyers use to pay me?',
        answer:
          'Buyers can pay via direct Bank Transfers, USSD, Naira Debit Cards, international Visa/Mastercards, Apple Pay, and multi-chain USDT crypto.',
      },
      {
        question: 'Do I need a registered company or CAC documents to receive payouts?',
        answer:
          'No CAC registration is required. Individual creators and freelancers can begin selling and receiving automated bank payouts immediately with standard BVN/NIN verification.',
      },
    ],
    security: [
      {
        question: 'How does Biova protect against unauthorized file sharing?',
        answer:
          'All digital files are stored securely and delivered via encrypted, time-expiring download links that expire after 24 hours, preventing unauthorized link sharing.',
      },
      {
        question: 'How does customer support work if I need help setting up?',
        answer:
          'Our creator concierge team provides 24/7 support via WhatsApp, Telegram, and live chat to help you migrate from Gumroad or Selar in under 5 minutes.',
      },
      {
        question: 'Is customer payment data encrypted and safe?',
        answer:
          'Yes, all payments are processed through PCI-DSS Level 1 certified banking infrastructure with 256-bit SSL encryption.',
      },
    ],
  };

  const currentFaqs = faqData[activeTab] || [];

  return (
    <section id="faq" className="relative bg-[#FAFAFA] py-16 sm:py-24 lg:py-32 overflow-hidden border-t border-slate-200">
      
      {/* Background Subtle Dot Matrix */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.25]" 
        style={{
          backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* ================= LEFT COLUMN ================= */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            
            <ScrollReveal delay={50}>
              <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-700 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#000066]" />
                <span>Frequently Asked Questions</span>
              </div>
            </ScrollReveal>

            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-medium tracking-tight leading-tight">
              <WordReveal
                text="Answers to Your Questions About Biova"
                activeColor="text-[#000066]"
                inactiveColor="text-slate-300"
                stagger={55}
              />
            </h2>

            <ScrollReveal delay={200}>
              <div className="relative rounded-2xl sm:rounded-3xl border-2 border-dashed border-slate-300 bg-white/80 backdrop-blur-2xs p-5 sm:p-7 space-y-3 sm:space-y-4">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Don't see your question answered? Our creator support team can provide personalized guidance.
                </p>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-300 hover:border-[#000066] text-[#000066] font-semibold text-xs sm:text-sm shadow-2xs hover:shadow-xs transition-all"
                >
                  <span>Contact Us</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </ScrollReveal>

          </div>

          {/* ================= RIGHT COLUMN ================= */}
          <div className="lg:col-span-7 space-y-5">
            
            {/* Top Category Segmented Tabs */}
            <ScrollReveal delay={100}>
              <div className="flex items-center p-1 sm:p-1.5 rounded-xl sm:rounded-2xl bg-slate-200/60 border border-slate-300/60 gap-1 overflow-x-auto scrollbar-none">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setActiveTab(tab.id);
                        setOpenIndex(0);
                      }}
                      className={`flex-1 min-w-[100px] py-2 px-3 sm:px-4 rounded-lg sm:rounded-xl text-xs sm:text-sm font-semibold transition-all select-none cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-white text-[#000066] shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-white/40'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </ScrollReveal>

            {/* Accordion Cards List */}
            <div className="space-y-2.5 sm:space-y-3 pt-1">
              {currentFaqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <ScrollReveal key={idx} delay={idx * 50} duration={600}>
                    <div
                      className={`rounded-xl sm:rounded-2xl border transition-all duration-200 overflow-hidden ${
                        isOpen
                          ? 'bg-white border-[#000066]/30 shadow-md ring-1 ring-[#000066]/10'
                          : 'bg-white border-slate-200/90 shadow-2xs hover:border-slate-300'
                      }`}
                    >
                      <button
                        onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                        className="w-full flex items-center justify-between p-4 sm:p-6 text-left gap-3 cursor-pointer select-none"
                      >
                        <span className="font-semibold text-sm sm:text-base text-[#000066] leading-snug">
                          {faq.question}
                        </span>
                        
                        <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                          isOpen 
                            ? 'bg-[#000066] border-[#000066] text-[#FFFF99]' 
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                        }`}>
                          {isOpen ? (
                            <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                          ) : (
                            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                          )}
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
