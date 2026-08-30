import React from 'react';
import Navbar from '../components/landing/navbar/Navbar';
import Hero from '../components/landing/hero/Hero';
import HowItWorks from '../components/landing/how-it-works/HowItWorks';
import Features from '../components/landing/features/Features';
import Comparison from '../components/landing/comparison/Comparison';
import Cta from '../components/landing/cta/Cta';
import Faq from '../components/landing/faq/Faq';
import Footer from '../components/landing/footer/Footer';

export default function LandingPage({ onNavigateToSignup, onNavigateToLogin, onNavigateToDashboard }) {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-[#FFFF99] selection:text-[#000066]">
      {/* Top Navbar */}
      <Navbar
        onNavigateToSignup={onNavigateToSignup}
        onNavigateToLogin={onNavigateToLogin}
        onNavigateToDashboard={onNavigateToDashboard}
      />

      {/* Hero Section */}
      <Hero onNavigateToSignup={onNavigateToSignup} />

      {/* How It Works Section */}
      <HowItWorks />

      {/* Features & Integration Hub Section */}
      <Features />

      {/* Competitor Comparison Section (PRD §2) */}
      <Comparison onNavigateToSignup={onNavigateToSignup} />

      {/* High-Impact Chalk CTA Section (Above FAQ) */}
      <Cta onNavigateToSignup={onNavigateToSignup} />

      {/* Frequently Asked Questions Section */}
      <Faq />

      {/* High-Impact Chalk Footer Section */}
      <Footer onNavigateToSignup={onNavigateToSignup} />
    </div>
  );
}
