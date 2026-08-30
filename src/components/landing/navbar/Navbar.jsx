import React, { useState, useEffect, useRef } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import Logo from './Logo';

/**
 * Biova Landing Page Smart Navbar with Animated Glassmorphism Overlay Menu
 * - Smart Scroll (Headroom):
 *   - Auto-hides on scroll down (slides up off-screen)
 *   - Auto-reveals on scroll up (slides down smoothly with shadow)
 *   - Always visible at the top of the page
 * - Overlay Menu on Mobile:
 *   - Instant glassmorphic blur backdrop (backdrop-blur-2xl bg-[#000066]/92)
 *   - Centered Biova logo at top with Right Cancel button
 *   - Animated border lines expanding smoothly
 *   - Word-by-word reveal and staggered delay on each navigation link
 *   - Animated sequential entrance for lines and CTA buttons
 */
export default function Navbar({ onNavigateToSignup, onNavigateToLogin, onNavigateToDashboard }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [overlayActive, setOverlayActive] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);

  // Smart Navbar Scroll Listener (Hide on scroll down, show on scroll up)
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Track if page has scrolled away from top
      setIsScrolled(currentScrollY > 20);

      // Always show when close to top of page (within 40px)
      if (currentScrollY <= 40) {
        setIsNavVisible(true);
      } else if (currentScrollY > lastScrollY.current + 8) {
        // Scrolling DOWN by more than 8px -> hide navbar
        setIsNavVisible(false);
      } else if (currentScrollY < lastScrollY.current - 6) {
        // Scrolling UP by more than 6px -> reveal navbar
        setIsNavVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Trigger animation states upon opening overlay
  useEffect(() => {
    let timer;
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      // Trigger animations slightly after mount
      timer = setTimeout(() => {
        setOverlayActive(true);
      }, 50);
    } else {
      document.body.style.overflow = '';
      setOverlayActive(false);
    }
    return () => {
      document.body.style.overflow = '';
      clearTimeout(timer);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Product', words: ['Product'], href: '#features' },
    { label: 'How It Works', words: ['How', 'It', 'Works'], href: '#how-it-works' },
    { label: 'Comparison', words: ['Comparison'], href: '#comparison' },
    { label: 'FAQ', words: ['FAQ'], href: '#faq' },
  ];

  const handleLinkClick = (href) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* ================= SMART FIXED NAVBAR ================= */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300 ease-in-out border-b ${
          isNavVisible ? 'translate-y-0' : '-translate-y-full'
        } ${
          isScrolled
            ? 'bg-[#000066]/95 backdrop-blur-md border-white/10 shadow-lg'
            : 'bg-[#000066] border-white/10 shadow-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            
            {/* ================= LEFT: Desktop Links & Mobile Hamburger ================= */}
            <div className="flex items-center gap-2">
              {/* Mobile Menu Hamburger Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden p-2.5 rounded-xl text-slate-200 hover:text-[#FFFF99] hover:bg-white/10 transition-all cursor-pointer active:scale-95"
                aria-label="Open Navigation Menu"
              >
                <Menu className="w-6 h-6" />
              </button>

              {/* Desktop Navigation Links */}
              <nav className="hidden md:flex items-center gap-6 lg:gap-8">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-xs lg:text-sm font-medium text-slate-200 hover:text-[#FFFF99] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* ================= CENTER: Centered Biova Wordmark ================= */}
            <div className="flex items-center justify-center">
              <a href="/" className="flex items-center justify-center focus:outline-none py-1">
                <Logo color="#ffffff" className="h-6 sm:h-7.5 w-auto" />
              </a>
            </div>

            {/* ================= RIGHT: Log In + Globe + Chalk CTA ================= */}
            <div className="flex items-center justify-end gap-2 sm:gap-4">
              {/* Log In Link */}
              <button
                type="button"
                onClick={onNavigateToLogin}
                className="hidden sm:inline-flex text-xs lg:text-sm font-medium text-slate-200 hover:text-[#FFFF99] transition-colors cursor-pointer"
              >
                Log In
              </button>

              {/* Globe Utility Button */}
              <button 
                type="button"
                className="hidden sm:flex w-9 h-9 sm:w-10 sm:h-10 rounded-full hover:bg-white/10 items-center justify-center text-slate-200 hover:text-[#FFFF99] transition-all duration-200 cursor-pointer"
                aria-label="Language and Region"
              >
                <Globe className="w-4 h-4" />
              </button>

              {/* Chalk (#FFFF99) CTA Button */}
              <button
                onClick={onNavigateToSignup}
                type="button"
                className="inline-flex items-center justify-center px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-[#FFFF99] hover:bg-[#f6f685] text-[#000066] font-semibold text-xs sm:text-sm shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap cursor-pointer"
              >
                Start Free
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Invisible Layout Spacer to maintain document flow without layout shifts */}
      <div className="h-16 sm:h-20 w-full pointer-events-none" aria-hidden="true" />

      {/* ================= FULLSCREEN GLASS OVERLAY MENU ================= */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#000066]/92 backdrop-blur-2xl text-white"
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation Menu"
        >
          {/* Subtle Ambient Depth */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#000099]/30 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-[#FFFF99]/5 rounded-full blur-3xl pointer-events-none" />
          </div>

          {/* ================= OVERLAY TOP HEADER ================= */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 sm:h-20">
              
              {/* Left Placeholder for symmetric center logo */}
              <div className="w-10 h-10" />

              {/* Logo in the middle */}
              <div className="flex items-center justify-center">
                <a
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center focus:outline-none"
                >
                  <Logo color="#ffffff" className="h-6 sm:h-7.5 w-auto" />
                </a>
              </div>

              {/* Cancel Button by the right */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-10 h-10 rounded-full flex items-center justify-center text-slate-200 hover:text-white bg-white/10 hover:bg-white/20 active:scale-90 transition-all duration-200 cursor-pointer"
                aria-label="Close Navigation Menu"
              >
                <X className="w-5 h-5" />
              </button>

            </div>

            {/* Animated Header Line */}
            <div className="w-full flex justify-center">
              <div
                className="h-px bg-white/15 transition-all duration-700 ease-out"
                style={{
                  width: overlayActive ? '100%' : '0%',
                  transitionDelay: '100ms',
                }}
              />
            </div>
          </div>

          {/* ================= OVERLAY MIDDLE: Centered Nav Links with Word Reveal ================= */}
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-6">
            <nav className="w-full flex flex-col items-center justify-center space-y-6 sm:space-y-8 text-center">
              {navLinks.map((link, linkIdx) => {
                const baseDelay = 120 + linkIdx * 100;
                return (
                  <div
                    key={link.label}
                    className="transition-all duration-500 ease-out"
                    style={{
                      opacity: overlayActive ? 1 : 0,
                      transform: overlayActive ? 'translate3d(0, 0, 0)' : 'translate3d(0, 18px, 0)',
                      transitionDelay: `${baseDelay}ms`,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleLinkClick(link.href)}
                      className="group inline-flex items-center justify-center flex-wrap gap-x-2 text-2xl sm:text-3xl lg:text-4xl font-serif font-bold cursor-pointer focus:outline-none transition-transform duration-200 hover:scale-105 active:scale-98"
                    >
                      {link.words.map((word, wordIdx) => {
                        const wordDelay = baseDelay + wordIdx * 45;
                        return (
                          <span
                            key={wordIdx}
                            className="inline-block transition-colors duration-500 ease-out group-hover:text-[#FFFF99]"
                            style={{
                              color: overlayActive ? '#ffffff' : 'rgba(148, 163, 184, 0.35)',
                              transitionDelay: `${wordDelay}ms`,
                            }}
                          >
                            {word}
                          </span>
                        );
                      })}
                    </button>
                  </div>
                );
              })}
            </nav>

            {/* Animated Divider Line */}
            <div
              className="h-px bg-[#FFFF99]/30 transition-all duration-600 ease-out my-6"
              style={{
                width: overlayActive ? '64px' : '0px',
                transitionDelay: '480ms',
              }}
            />

            {/* Animated Action Buttons in Overlay */}
            <div className="w-full max-w-xs space-y-3">
              {/* Log In Button */}
              <div
                className="transition-all duration-500 ease-out"
                style={{
                  opacity: overlayActive ? 1 : 0,
                  transform: overlayActive ? 'translate3d(0, 0, 0)' : 'translate3d(0, 16px, 0)',
                  transitionDelay: '520ms',
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateToLogin();
                  }}
                  className="w-full py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base border border-white/15 transition-all duration-200 cursor-pointer active:scale-98"
                >
                  Log In
                </button>
              </div>

              {/* Create Store Button */}
              <div
                className="transition-all duration-500 ease-out"
                style={{
                  opacity: overlayActive ? 1 : 0,
                  transform: overlayActive ? 'translate3d(0, 0, 0)' : 'translate3d(0, 16px, 0)',
                  transitionDelay: '600ms',
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigateToSignup();
                  }}
                  className="w-full py-3 rounded-full bg-[#FFFF99] hover:bg-[#f6f685] text-[#000066] font-bold text-sm sm:text-base shadow-lg shadow-black/20 transition-all duration-200 cursor-pointer hover:scale-[1.02] active:scale-98"
                >
                  Create Free Store ↗
                </button>
              </div>
            </div>
          </div>

          {/* ================= OVERLAY FOOTER ================= */}
          <div
            className="relative z-10 pb-6 text-center text-xs text-slate-300/70 font-medium transition-all duration-500 ease-out"
            style={{
              opacity: overlayActive ? 1 : 0,
              transform: overlayActive ? 'translate3d(0, 0, 0)' : 'translate3d(0, 10px, 0)',
              transitionDelay: '680ms',
            }}
          >
            <span>60-second store setup • Instant bank payouts</span>
          </div>

        </div>
      )}
    </>
  );
}
