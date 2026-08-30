import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import BiovaLogo from '../components/common/BiovaLogo';

/**
 * Biova Sign Up Page (New Creator Onboarding & Store Creation)
 * - Mobile: Full-screen (100% width and 100% height) with clean white background and zero blue borders
 * - Desktop: 2-column split canvas with Creator Commerce headline on left and Signup card on right
 */
export default function SignupPage({ onNavigateToLogin, onNavigateToDashboard }) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [handle, setHandle] = useState('');
  const [password, setPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (onNavigateToDashboard) {
      setTimeout(() => {
        onNavigateToDashboard();
      }, 600);
    }
  };

  return (
    <div className="min-h-[100dvh] w-full bg-white lg:bg-[#000066] flex flex-col justify-between relative overflow-x-hidden selection:bg-[#FFFF99] selection:text-[#000066]">

      {/* Desktop Ambient Wave Backdrop (Hidden on mobile to eliminate blue background) */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#000080]/60 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00004d] rounded-full blur-3xl pointer-events-none" />

        <svg
          className="absolute -left-20 -top-20 w-[140%] h-[140%] opacity-20 pointer-events-none"
          viewBox="0 0 1000 1000"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0,350 C300,150 450,550 750,380 C1050,210 1150,750 1300,580 L1300,1200 L0,1200 Z"
            fill="#000099"
          />
          <path
            d="M0,550 C350,380 500,850 850,520 C1200,220 1250,950 1400,750 L1400,1300 L0,1300 Z"
            fill="#FFFF99"
            fillOpacity="0.08"
          />
        </svg>
      </div>

      {/* Top Header / Brand + Switch to Login */}
      <header className="relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-12 pt-5 sm:pt-8 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 focus:outline-none">
          <BiovaLogo color="#000066" className="h-6 sm:h-7 w-auto lg:hidden" />
          <span className="hidden lg:inline text-xs sm:text-sm text-slate-300 font-medium hover:text-white transition-colors">
            ← Back to home
          </span>
        </a>

        <div className="text-xs sm:text-sm text-slate-600 lg:text-slate-300 font-medium">
          Already have a store?{' '}
          <button
            onClick={onNavigateToLogin}
            className="text-[#000066] lg:text-[#FFFF99] font-bold hover:underline ml-1 cursor-pointer"
          >
            Log In
          </button>
        </div>
      </header>

      {/* ================= MAIN CANVAS ================= */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-0 sm:px-8 lg:px-12 py-2 sm:py-8 lg:py-12 my-auto flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-14 items-center w-full">

          {/* ================= LEFT SIDE: Desktop Marketing Copy (Hidden on Mobile) ================= */}
          <div className="hidden lg:block lg:col-span-6 text-left space-y-6 text-white max-w-xl">
            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.18] text-white">
              Seamless Creator Commerce: <br className="hidden sm:inline" />
              Unleash the Power with Precision.
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              Turn your bio link into an automated store. Claim your handle in 60 seconds and start receiving instant bank payouts on every sale.
            </p>
          </div>

          {/* ================= RIGHT SIDE: Registration Card (Full-Screen on Mobile, Card on Desktop) ================= */}
          <div className="col-span-1 lg:col-span-6 flex justify-center lg:justify-end w-full h-full">
            <div className="w-full max-w-none lg:max-w-lg bg-white rounded-none lg:rounded-[32px] shadow-none lg:shadow-2xl p-6 sm:p-9 border-0 lg:border lg:border-slate-100 flex flex-col justify-between min-h-[calc(100dvh-6rem)] sm:min-h-0">

              <div>
                {/* Center Biova Logo (Desktop only, mobile has it in header) */}
                <div className="hidden lg:flex justify-center pt-1 pb-1">
                  <BiovaLogo color="#000066" className="h-7 sm:h-8 w-auto object-contain" />
                </div>

                {/* Card Title & Subtitle */}
                <div className="text-center space-y-1.5 my-3 sm:my-4">
                  <h2 className="text-2xl sm:text-[1.65rem] font-serif text-[#000066] font-bold tracking-tight">
                    Create Your Store
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 font-normal">
                    Claim your handle and start selling in under a minute
                  </p>
                </div>

                {!submitted ? (
                  /* Registration Form */
                  <form onSubmit={handleSubmit} className="space-y-3.5 pt-1">

                    {/* Store Handle Input */}
                    <div className="space-y-1 text-left">
                      <label className="block text-xs font-semibold text-slate-700">
                        Store Handle
                      </label>
                      <div className="flex rounded-xl bg-slate-50 border border-slate-300 focus-within:border-[#000066] focus-within:ring-1 focus-within:ring-[#000066] overflow-hidden">
                        <span className="px-3 py-2.5 bg-slate-100 text-slate-500 font-mono text-xs font-semibold border-r border-slate-300 select-none">
                          biova.me/
                        </span>
                        <input
                          type="text"
                          required
                          value={handle}
                          onChange={(e) => setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ''))}
                          placeholder="yourname"
                          className="flex-1 px-3 py-2.5 bg-transparent text-xs sm:text-sm text-[#000066] font-semibold placeholder-slate-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Email Input */}
                    <div className="space-y-1 text-left">
                      <label className="block text-xs font-semibold text-slate-700">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@email.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#000066] focus:ring-1 focus:ring-[#000066] text-xs sm:text-sm text-[#000066] placeholder-slate-400 focus:outline-none transition-all"
                      />
                    </div>

                    {/* Password Input */}
                    <div className="space-y-1 text-left">
                      <label className="block text-xs font-semibold text-slate-700">
                        Create Password
                      </label>
                      <div className="relative flex items-center">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••••••"
                          className="w-full px-3.5 pr-10 py-2.5 rounded-xl border border-slate-300 focus:border-[#000066] focus:ring-1 focus:ring-[#000066] text-xs sm:text-sm text-[#000066] placeholder-slate-400 focus:outline-none transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 text-slate-400 hover:text-slate-600 focus:outline-none cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Terms Agreement */}
                    <div className="flex items-center gap-2 text-xs pt-0.5 select-none text-slate-600">
                      <input
                        type="checkbox"
                        required
                        checked={agreeTerms}
                        onChange={(e) => setAgreeTerms(e.target.checked)}
                        className="w-3.5 h-3.5 rounded border-slate-300 text-[#000066] focus:ring-[#000066] cursor-pointer"
                      />
                      <span>
                        I agree to Biova's{' '}
                        <a href="#terms" className="text-[#000066] font-semibold hover:underline">
                          Terms
                        </a>{' '}
                        and{' '}
                        <a href="#privacy" className="text-[#000066] font-semibold hover:underline">
                          Privacy Policy
                        </a>
                      </span>
                    </div>

                    {/* Primary Submit Button */}
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-[#000066] hover:bg-[#000080] text-white font-semibold text-sm shadow-md transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] cursor-pointer mt-1"
                    >
                      Create Free Store
                    </button>

                    {/* OR Divider */}
                    <div className="relative py-1.5">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-slate-200" />
                      </div>
                      <div className="relative flex justify-center text-[11px] uppercase">
                        <span className="bg-white px-3 text-slate-400 font-medium">or</span>
                      </div>
                    </div>

                    {/* Google Auth Button */}
                    <button
                      type="button"
                      className="w-full py-2.5 rounded-xl border border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50 text-slate-700 font-medium text-xs sm:text-sm flex items-center justify-center gap-2.5 transition-all shadow-xs cursor-pointer"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24">
                        <path
                          fill="#4285F4"
                          d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24Z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.04 0 12s.45 3.82 1.25 5.42l4.03-3.15Z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98Z"
                        />
                      </svg>
                      <span>Sign up with Google</span>
                    </button>

                  </form>
                ) : (
                  /* Success State */
                  <div className="py-6 text-center space-y-4 animate-in fade-in">
                    <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                      <span className="text-xl font-bold">✓</span>
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-xl font-bold text-[#000066]">
                        Store Created Successfully!
                      </h3>
                      <p className="text-xs text-slate-500">
                        biova.me/{handle || 'yourhandle'} has been reserved for you.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Card Legal & Copyright Footer */}
              <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                <a href="#privacy" className="hover:text-[#000066] transition-colors">
                  Privacy Policy
                </a>
                <span>Copyright 2026 Biova Inc.</span>
              </div>

            </div>
          </div>

        </div>
      </main>

      {/* Bottom Padding Bar on Desktop */}
      <footer className="relative z-10 py-3 hidden lg:block" />

    </div>
  );
}
