import React from 'react';
import WordReveal from '../../common/WordReveal';
import ScrollReveal from '../../common/ScrollReveal';

/**
 * Biova "How It Works" Section (With Scroll & Word Reveal Animations)
 * - Section headline reveals word-by-word from gray to Deep Navy Blue
 * - 3 stepped cards stagger into view on scroll
 */
export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Set up your bio store in 60 seconds',
      description: 'Upload your e-books, Notion templates, or calendar booking slots and customize your storefront colors.',
      bgColor: 'bg-[#E3E8EC]',
      offsetClass: 'lg:translate-y-0',
      delay: 100,
    },
    {
      number: '02',
      title: 'Share your link across your socials',
      description: 'Add your custom biova.me link to your Instagram, TikTok, and Twitter/X bio or Telegram VIP channel.',
      bgColor: 'bg-[#D6E2EE]',
      offsetClass: 'lg:translate-y-12',
      delay: 250,
    },
    {
      number: '03',
      title: 'Receive instant 60-second bank payouts',
      description: 'Buyers checkout in 1-click via Bank Transfer, OPay, or Card. Funds settle directly into your bank account immediately.',
      bgColor: 'bg-[#C9DFF6]',
      offsetClass: 'lg:translate-y-24',
      delay: 400,
    },
  ];

  return (
    <section id="how-it-works" className="relative bg-white py-16 sm:py-24 lg:py-32 overflow-hidden">
      
      {/* Background Architectural Outline Art */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.12] select-none">
        <svg 
          viewBox="0 0 1200 800" 
          fill="none" 
          stroke="#000066" 
          strokeWidth="1" 
          className="w-full h-full object-cover"
        >
          <rect x="60" y="240" width="160" height="480" />
          <line x1="80" y1="280" x2="200" y2="280" />
          <line x1="80" y1="320" x2="200" y2="320" />
          <line x1="80" y1="360" x2="200" y2="360" />
          <line x1="80" y1="400" x2="200" y2="400" />
          <line x1="80" y1="440" x2="200" y2="440" />
          <line x1="80" y1="480" x2="200" y2="480" />
          <line x1="80" y1="520" x2="200" y2="520" />
          <line x1="80" y1="560" x2="200" y2="560" />
          <line x1="80" y1="600" x2="200" y2="600" />
          <rect x="420" y="440" width="220" height="340" />
          <rect x="440" y="480" width="80" height="80" />
          <rect x="540" y="480" width="80" height="80" />
          <rect x="440" y="580" width="80" height="80" />
          <rect x="540" y="580" width="80" height="80" />
          <rect x="940" y="160" width="180" height="600" />
          <line x1="960" y1="200" x2="1100" y2="200" />
          <line x1="960" y1="230" x2="1100" y2="230" />
          <line x1="960" y1="260" x2="1100" y2="260" />
          <line x1="960" y1="290" x2="1100" y2="290" />
          <line x1="960" y1="320" x2="1100" y2="320" />
          <line x1="960" y1="350" x2="1100" y2="350" />
          <line x1="960" y1="380" x2="1100" y2="380" />
          <line x1="960" y1="410" x2="1100" y2="410" />
          <line x1="960" y1="440" x2="1100" y2="440" />
          <line x1="960" y1="470" x2="1100" y2="470" />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ================= SECTION HEADER ================= */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 lg:mb-20 space-y-3">
          {/* Top Pill Badge */}
          <ScrollReveal delay={50}>
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#000066]" />
              <span>Experience Biova</span>
            </div>
          </ScrollReveal>

          {/* Headline with Word-by-Word Scroll Color Reveal */}
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-normal tracking-tight leading-tight px-2">
            <WordReveal
              text="Get started with Biova in three easy steps"
              activeColor="text-[#000066]"
              inactiveColor="text-slate-300"
              stagger={55}
            />
          </h2>
        </div>

        {/* ================= 3 STAGGERED CASCADING CARDS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 items-start pb-6 lg:pb-20">
          {steps.map((step) => (
            <ScrollReveal
              key={step.number}
              delay={step.delay}
              duration={700}
              className={`relative rounded-3xl ${step.bgColor} p-6 sm:p-8 min-h-[260px] sm:min-h-[320px] flex flex-col justify-between shadow-2xs transition-all duration-300 hover:shadow-md hover:-translate-y-1 ${step.offsetClass}`}
            >
              {/* Top Row with Chalk Yellow Number Badge */}
              <div className="flex justify-end items-start">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#FFFF99] text-[#000066] font-serif font-bold text-base sm:text-lg flex items-center justify-center shadow-xs select-none">
                  {step.number}
                </div>
              </div>

              {/* Bottom Content */}
              <div className="space-y-2 pt-8 sm:pt-12">
                <h3 className="font-serif text-lg sm:text-2xl text-[#000066] font-medium leading-snug">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans">
                  {step.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
