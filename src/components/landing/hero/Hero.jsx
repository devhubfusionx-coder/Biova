import React, { useEffect, useRef, useState } from 'react';
import { Zap, CheckCircle2 } from 'lucide-react';
import ArrowButton from '../../common/ArrowButton';
import ScrollReveal from '../../common/ScrollReveal';

/**
 * Biova Hero Section (With Scroll & Word Reveal Animations)
 * - Mobile: Full width and full viewport height (min-h-[calc(100dvh-4rem)]) vertically centered below navbar
 * - Desktop: Wide hero canvas with bold top headline, bottom-left CTAs & Trust badges, and bottom-right value proposition
 */
export default function Hero({ onNavigateToSignup }) {
  const [headlineActive, setHeadlineActive] = useState(false);

  useEffect(() => {
    // Initial reveal trigger for hero on page mount
    const timer = setTimeout(() => {
      setHeadlineActive(true);
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  const headlineWords = ['Fuel', 'growth', 'with'];
  const headlineWordsEnd = ['instant', 'payouts.'];

  return (
    <section className="relative w-full min-h-[calc(100dvh-4rem)] sm:min-h-[calc(100dvh-5rem)] lg:min-h-0 bg-white flex flex-col justify-center overflow-hidden">

      {/* Background Subtle Dot Pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      <div className="relative max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 lg:py-24 flex-1 flex flex-col justify-center">

        <div className="w-full relative z-10 my-auto space-y-6 sm:space-y-8 lg:space-y-12">

          {/* Main Headline with Word-by-Word Color Reveal */}
          <div className="max-w-5xl text-left">
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.15] sm:leading-[1.1]">
              {headlineWords.map((word, idx) => (
                <span
                  key={idx}
                  className={`inline-block mr-[0.25em] transition-colors duration-700 ease-out ${
                    headlineActive ? 'text-[#000066]' : 'text-slate-300'
                  }`}
                  style={{ transitionDelay: `${150 + idx * 90}ms` }}
                >
                  {word}
                </span>
              ))}

              {/* Lightning Accent Badge */}
              <span
                className={`inline-flex items-center justify-center align-middle mx-1 sm:mx-2 w-8 h-8 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl sm:rounded-2xl bg-[#000066] text-[#FFFF99] shadow-md -rotate-3 hover:rotate-0 transition-all duration-700 ${
                  headlineActive ? 'opacity-100 scale-100' : 'opacity-20 scale-90'
                }`}
                style={{ transitionDelay: '420ms' }}
              >
                <Zap className="w-4 h-4 sm:w-8 sm:h-8 fill-current" />
              </span>{' '}

              {headlineWordsEnd.map((word, idx) => (
                <span
                  key={idx}
                  className={`inline-block mr-[0.25em] last:mr-0 transition-colors duration-700 ease-out ${
                    headlineActive ? 'text-[#000066]' : 'text-slate-300'
                  }`}
                  style={{ transitionDelay: `${510 + idx * 90}ms` }}
                >
                  {word}
                </span>
              ))}
            </h1>
          </div>

          {/* Mobile Description (Shown in natural flow on mobile < lg) */}
          <div className="block lg:hidden max-w-2xl text-left">
            <ScrollReveal delay={300} duration={800}>
              <p className="text-sm sm:text-lg text-slate-600 leading-relaxed font-normal">
                Turn your bio link into an automated digital store. Sell e-books, Notion templates, and 1-on-1 coaching with 60-second bank settlements and 0% platform fees on Pro.
              </p>
            </ScrollReveal>
          </div>

          {/* Bottom Section on Desktop: Left has CTAs & Trust, Right has Value Proposition Description */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            
            {/* Left Column: Dual CTA Buttons & Trust Indicators */}
            <div className="lg:col-span-7 text-left space-y-4 sm:space-y-6">
              
              {/* Dual CTA Buttons */}
              <ScrollReveal delay={450} duration={800}>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-3 sm:gap-4">
                  <ArrowButton
                    onClick={onNavigateToSignup}
                    bg="#000066"
                    text="#ffffff"
                    iconBg="#FFFF99"
                    iconColor="#000066"
                    hoverBg="#000080"
                    className="w-full sm:w-auto justify-center sm:justify-start"
                  >
                    Get started
                  </ArrowButton>

                  <a
                    href="#how-it-works"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white hover:bg-slate-50 text-[#000066] font-semibold text-sm sm:text-base border border-slate-300 hover:border-slate-400 shadow-xs transition-all duration-200 w-full sm:w-auto cursor-pointer text-center"
                  >
                    How it works
                  </a>
                </div>
              </ScrollReveal>

              {/* Trust Indicators */}
              <ScrollReveal delay={600} duration={800}>
                <div className="text-xs sm:text-sm text-slate-500 font-medium flex flex-wrap items-center justify-start gap-y-2 gap-x-3 sm:gap-x-0">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    60-second automated payouts
                  </span>
                  <span className="mx-3 text-slate-300 hidden sm:inline">•</span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    0% take-rate on Pro
                  </span>
                  <span className="mx-3 text-slate-300 hidden sm:inline">•</span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    Moniepoint, OPay & Banks
                  </span>
                </div>
              </ScrollReveal>

            </div>

            {/* Right Column (Desktop Only): Value Proposition Text placed at the right bottom */}
            <div className="hidden lg:flex lg:col-span-5 flex-col justify-end text-left pl-6 lg:pl-8 border-l-2 border-[#000066]/15">
              <ScrollReveal delay={300} duration={800}>
                <p className="text-base lg:text-lg text-slate-600 leading-relaxed font-normal">
                  Turn your bio link into an automated digital store. Sell e-books, Notion templates, and 1-on-1 coaching with 60-second bank settlements and 0% platform fees on Pro.
                </p>
              </ScrollReveal>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
