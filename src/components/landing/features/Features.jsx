import React, { useEffect, useRef } from 'react';
import { 
  Camera, 
  Video, 
  AtSign, 
  Play, 
  FileText, 
  Layout, 
  Landmark, 
  Zap, 
  CreditCard, 
  Send, 
  Calendar, 
  Coins 
} from 'lucide-react';
import BiovaLogo from '../../common/BiovaLogo';
import WordReveal from '../../common/WordReveal';
import ScrollReveal from '../../common/ScrollReveal';

/**
 * Biova Features Section (With Scroll & Word Reveal Animations)
 * - Headline reveals word-by-word from gray to Deep Navy Blue
 * - Marquee and bottom feature columns smoothly slide in on scroll
 */
export default function Features() {
  const leftStreamRef = useRef(null);
  const rightStreamRef = useRef(null);
  const leftAnimRef = useRef(null);
  const rightAnimRef = useRef(null);
  const currentRateRef = useRef(1);
  const targetRateRef = useRef(1);
  const rafRef = useRef(null);

  const leftApps = [
    { name: 'Instagram', icon: Camera },
    { name: 'TikTok / Video', icon: Video },
    { name: 'Twitter / X', icon: AtSign },
    { name: 'YouTube', icon: Play },
    { name: 'E-Books & PDFs', icon: FileText },
    { name: 'Notion Templates', icon: Layout },
  ];

  const rightApps = [
    { name: 'Moniepoint / Banks', icon: Landmark },
    { name: 'OPay Instant', icon: Zap },
    { name: 'Paystack Cards', icon: CreditCard },
    { name: 'VIP Telegram Bot', icon: Send },
    { name: 'Calendar Booking', icon: Calendar },
    { name: 'USDT Crypto', icon: Coins },
  ];

  const leftStream = [...leftApps, ...leftApps, ...leftApps, ...leftApps];
  const rightStream = [...rightApps, ...rightApps, ...rightApps, ...rightApps];

  useEffect(() => {
    if (leftStreamRef.current && rightStreamRef.current) {
      leftAnimRef.current = leftStreamRef.current.animate(
        [
          { transform: 'translateX(-50%)' },
          { transform: 'translateX(0%)' },
        ],
        {
          duration: 22000,
          iterations: Infinity,
          easing: 'linear',
        }
      );

      rightAnimRef.current = rightStreamRef.current.animate(
        [
          { transform: 'translateX(0%)' },
          { transform: 'translateX(-50%)' },
        ],
        {
          duration: 22000,
          iterations: Infinity,
          easing: 'linear',
        }
      );

      const tick = () => {
        if (leftAnimRef.current && rightAnimRef.current) {
          currentRateRef.current += (targetRateRef.current - currentRateRef.current) * 0.08;
          leftAnimRef.current.playbackRate = currentRateRef.current;
          rightAnimRef.current.playbackRate = currentRateRef.current;
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    }

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (leftAnimRef.current) leftAnimRef.current.cancel();
      if (rightAnimRef.current) rightAnimRef.current.cancel();
    };
  }, []);

  const handleMouseEnter = () => {
    targetRateRef.current = 2.2;
  };

  const handleMouseLeave = () => {
    targetRateRef.current = 1.0;
  };

  const features = [
    {
      title: 'Universal Bank Settlements',
      description: 'Instant automated payouts directly to Moniepoint, OPay, Kuda, and all Nigerian commercial banks in 60s.',
      delay: 100,
    },
    {
      title: '60-Second Storefront',
      description: 'Set up in under a minute with mobile-first themes, bio links, and zero technical setup required.',
      delay: 200,
    },
    {
      title: 'Automated VIP Delivery',
      description: 'Encrypted digital file downloads and instant single-use Telegram & WhatsApp VIP community invite links.',
      delay: 300,
    },
    {
      title: 'Calendar & 1-on-1 Calls',
      description: 'Built-in meeting scheduler synced with Google Calendar + upfront payment processing in one flow.',
      delay: 400,
    },
  ];

  return (
    <section id="features" className="relative bg-white py-16 sm:py-24 lg:py-32 overflow-hidden border-t border-slate-200">
      
      {/* Background Wireframe Dot/Grid Texture */}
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
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight">
            <WordReveal
              text="Customize, sell and connect."
              activeColor="text-[#000066]"
              inactiveColor="text-slate-300"
              stagger={60}
            />
          </h2>
          <ScrollReveal delay={200}>
            <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Biova connects your bio link to automated 1-click checkouts, instant local bank transfers (Moniepoint, OPay, Paystack), and encrypted digital file delivery.
            </p>
          </ScrollReveal>
        </div>

        {/* ================= WIDE WIREFRAME FUNNEL & CONTINUOUS FLOW MARQUEE ================= */}
        <ScrollReveal delay={150} duration={800}>
          <div 
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="relative my-6 sm:my-10 py-10 sm:py-14 flex items-center justify-center cursor-default"
          >
            
            {/* SVG Gray Wireframe Architectural Contour Rails */}
            <svg 
              className="absolute inset-0 w-full h-full pointer-events-none hidden sm:block" 
              viewBox="0 0 1200 320" 
              fill="none" 
              preserveAspectRatio="none"
            >
              <path 
                d="M0,35 C320,35 400,80 500,80 L700,80 C800,80 880,35 1200,35" 
                stroke="#94A3B8" 
                strokeWidth="1.5" 
                strokeDasharray="4 3"
              />
              <path 
                d="M0,285 C320,285 400,240 500,240 L700,240 C800,240 880,285 1200,285" 
                stroke="#94A3B8" 
                strokeWidth="1.5" 
                strokeDasharray="4 3"
              />
              <line 
                x1="0" 
                y1="160" 
                x2="1200" 
                y2="160" 
                stroke="#E2E8F0" 
                strokeWidth="1" 
              />
            </svg>

            {/* Interactive Flow Strip Container */}
            <div className="relative z-10 w-full flex items-center justify-between overflow-hidden py-2">
              
              {/* 1. LEFT STREAM: Flowing INWARD towards the Center Hub */}
              <div className="relative flex-1 overflow-hidden py-2">
                <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-white via-white/80 to-transparent z-20 pointer-events-none" />
                
                <div ref={leftStreamRef} className="flex items-center gap-2 sm:gap-4 pr-2 sm:pr-4 w-max">
                  {leftStream.map((app, idx) => {
                    const IconComponent = app.icon;
                    return (
                      <div
                        key={`left-${idx}`}
                        className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white border border-slate-300/80 shadow-2xs flex items-center justify-center text-slate-600 hover:text-[#000066] hover:border-[#000066] hover:bg-slate-50 transition-all select-none flex-shrink-0 group cursor-pointer"
                        title={app.name}
                      >
                        <IconComponent className="w-4 h-4 sm:w-6 sm:h-6" />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 2. CENTER BIOVA HUB */}
              <div className="flex-shrink-0 mx-2 sm:mx-6 z-30">
                <div className="w-16 h-16 sm:w-28 sm:h-28 rounded-2xl sm:rounded-3xl bg-white border border-slate-300 flex flex-col items-center justify-center p-2 sm:p-3 shadow-sm select-none relative">
                  <BiovaLogo color="#000066" className="w-full h-auto object-contain relative z-10" />
                </div>
              </div>

              {/* 3. RIGHT STREAM: Flowing OUTWARD from the Center Hub */}
              <div className="relative flex-1 overflow-hidden py-2">
                <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-white via-white/80 to-transparent z-20 pointer-events-none" />
                
                <div ref={rightStreamRef} className="flex items-center gap-2 sm:gap-4 pl-2 sm:pr-4 w-max">
                  {rightStream.map((app, idx) => {
                    const IconComponent = app.icon;
                    return (
                      <div
                        key={`right-${idx}`}
                        className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white border border-slate-300/80 shadow-2xs flex items-center justify-center text-slate-600 hover:text-[#000066] hover:border-[#000066] hover:bg-slate-50 transition-all select-none flex-shrink-0 group cursor-pointer"
                        title={app.name}
                      >
                        <IconComponent className="w-4 h-4 sm:w-6 sm:h-6" />
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

          </div>
        </ScrollReveal>

        {/* ================= BOTTOM 4 FEATURE COLUMNS ================= */}
        <div className="mt-10 sm:mt-16 pt-6 sm:pt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-6 border-t border-slate-200">
          {features.map((feature, idx) => (
            <ScrollReveal key={idx} delay={feature.delay} duration={700}>
              <div className="flex items-start gap-3 group">
                <div className="w-1 h-8 sm:h-10 rounded-full bg-slate-300 group-hover:bg-[#000066] transition-colors flex-shrink-0 mt-0.5" />
                
                <div className="space-y-1 text-left">
                  <h3 className="font-semibold text-sm sm:text-base text-[#000066] tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {feature.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
