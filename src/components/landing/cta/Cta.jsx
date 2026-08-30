import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import WordReveal from '../../common/WordReveal';
import ScrollReveal from '../../common/ScrollReveal';

/**
 * Biova CTA Section (With Scroll & Word Reveal Animations)
 * - "Stay Connected." reveals word-by-word into Deep Navy Blue
 * - Radial artwork and input form smoothly transition in on scroll
 */
export default function Cta({ onNavigateToSignup }) {
  const [handle, setHandle] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (handle.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section id="cta" className="relative bg-white py-12 sm:py-20 lg:py-24 overflow-hidden border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main CTA Card (Chalk Background) with Scroll Reveal */}
        <ScrollReveal delay={100} duration={800} scale={true}>
          <div className="relative rounded-3xl sm:rounded-[36px] bg-[#FFFF99] text-[#000066] p-6 sm:p-12 lg:p-16 overflow-hidden shadow-xl border border-[#000066]/10">
            
            {/* ================= RIGHT SIDE INTRICATE RADIAL ORNAMENT (SVG) ================= */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/3 sm:translate-x-1/6 w-[360px] sm:w-[650px] lg:w-[800px] h-[360px] sm:h-[650px] lg:h-[800px] pointer-events-none opacity-[0.14] sm:opacity-[0.22] select-none">
              <svg 
                viewBox="0 0 600 600" 
                fill="none" 
                stroke="#000066" 
                strokeWidth="1.2" 
                className="w-full h-full"
              >
                <circle cx="300" cy="300" r="280" />
                <circle cx="300" cy="300" r="240" strokeDasharray="4 4" />
                <circle cx="300" cy="300" r="200" />
                <circle cx="300" cy="300" r="160" strokeDasharray="6 3" />
                <circle cx="300" cy="300" r="120" />
                <circle cx="300" cy="300" r="80" strokeDasharray="3 3" />
                <circle cx="300" cy="300" r="40" />

                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
                  <g key={i} transform={`rotate(${angle} 300 300)`}>
                    <path d="M300,20 C320,80 340,160 300,220 C260,160 280,80 300,20 Z" />
                    <path d="M300,60 C340,140 340,200 300,240 C260,200 260,140 300,60 Z" strokeDasharray="4 2" />
                    <line x1="300" y1="20" x2="300" y2="300" strokeOpacity="0.4" />
                    <circle cx="300" cy="90" r="8" />
                    <circle cx="300" cy="150" r="5" />
                  </g>
                ))}
              </svg>
            </div>

            {/* ================= LEFT SIDE CONTENT & FORM ================= */}
            <div className="relative z-10 max-w-xl space-y-4 sm:space-y-6">
              
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-medium tracking-tight leading-[1.18]">
                <WordReveal
                  text="Stay Connected."
                  activeColor="text-[#000066]"
                  inactiveColor="text-[#000066]/30"
                  stagger={80}
                />
              </h2>

              <p className="text-sm sm:text-base lg:text-lg text-[#000066]/85 leading-relaxed font-medium">
                Join thousands of digital creators receiving instant 60-second bank payouts and exclusive growth playbooks.
              </p>

              {/* Minimalist Form */}
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 pt-1">
                  
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={handle}
                      onChange={(e) => setHandle(e.target.value)}
                      placeholder="Enter your email or handle"
                      className="w-full bg-transparent border-b-2 border-[#000066]/40 focus:border-[#000066] pb-2 sm:pb-3 text-sm sm:text-base text-[#000066] font-semibold placeholder-[#000066]/50 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#000066] hover:bg-[#000080] text-white font-semibold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
                    >
                      Claim My Store Now
                    </button>
                  </div>

                  <p className="text-[11px] text-[#000066]/70 leading-relaxed max-w-md">
                    By clicking "Claim My Store Now," you agree to our{' '}
                    <a href="#privacy" className="underline font-semibold hover:text-[#000066]">
                      Privacy Policy
                    </a>{' '}
                    and consent to receive creator insights and payout updates from Biova.
                  </p>

                </form>
              ) : (
                <div className="p-5 rounded-2xl bg-[#000066] text-white space-y-2 animate-in fade-in">
                  <div className="flex items-center gap-2 font-bold text-base text-[#FFFF99]">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Handle reserved successfully!</span>
                  </div>
                  <p className="text-xs text-slate-200">
                    Welcome to Biova! Check your inbox to complete your store setup.
                  </p>
                </div>
              )}

            </div>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
