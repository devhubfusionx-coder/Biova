import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import StoreHeader from '../components/storefront/StoreHeader';
import StoreProductList from '../components/storefront/StoreProductList';
import CheckoutModal from '../components/storefront/CheckoutModal';
import StoreFooter from '../components/storefront/StoreFooter';
import { ArrowLeft, Store, ShieldCheck } from 'lucide-react';

/**
 * PublicStorefrontPage
 * - The actual high-converting public storefront that buyers/followers see when clicking biova.me/tobi
 * - Seamless 1-click checkout modal and instant digital file delivery
 */
export default function PublicStorefrontPage({ onNavigateToSignup, onNavigateToDashboard }) {
  const navigate = useNavigate();
  const { handle = 'tobi' } = useParams();

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Sample creator data for public view
  const creator = {
    name: 'Tobi Adeyemi',
    handle: handle,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=240&auto=format&fit=crop&q=80',
    banner: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
    headline: 'Product Designer, Notion Creator & Coach',
    bio: 'Helping 14,000+ designers scale digital assets, master Notion workflows, and monetize 1-on-1 strategy sessions.',
    verified: true,
    rating: '4.9/5',
    salesCount: '2,500+ digital sales',
    socials: {
      instagram: 'https://instagram.com',
      twitter: 'https://twitter.com',
      youtube: 'https://youtube.com',
      telegram: 'https://telegram.org',
    }
  };

  // Creator's digital products catalog
  const products = [
    {
      id: 1,
      title: 'UI/UX Design Masterclass 2026',
      description: 'Comprehensive 180-page design playbook with Figma design system files, UI checklists, and 4h breakdown videos.',
      type: 'E-Book',
      price: '₦8,500',
      rating: '4.9',
      buyersCount: '1,420+ buyers',
    },
    {
      id: 2,
      title: 'Agency OS & Client Portal Notion System',
      description: 'Complete Notion workspace for freelancers and digital creators. Manage client invoices, project timelines, and deliverables.',
      type: 'Notion OS',
      price: '₦15,000',
      rating: '5.0',
      buyersCount: '680+ buyers',
    },
    {
      id: 3,
      title: '1-on-1 Portfolio & Career Strategy Call',
      description: '45-minute live 1-on-1 video session with Tobi. Direct portfolio audit, resume review, and personalized freelancing roadmap.',
      type: '1:1 Call',
      price: '₦35,000',
      rating: '4.9',
      buyersCount: '48 slots completed',
    },
    {
      id: 4,
      title: 'VIP Telegram Alpha Community Pass',
      description: 'Instant automated access to private VIP group with daily design resources, high-ticket freelance leads, and live Q&As.',
      type: 'Telegram VIP',
      price: '₦12,000',
      rating: '4.8',
      buyersCount: '340+ members',
    },
  ];

  const handleOpenCheckout = (product) => {
    setSelectedProduct(product);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 selection:bg-[#FFFF99] selection:text-[#000066]">
      
      {/* Top Floating Preview Bar (if creator is previewing their store) */}
      <div className="sticky top-0 z-40 bg-[#000066] text-white px-4 py-2 flex items-center justify-between text-xs font-semibold shadow-md">
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/dashboard')}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[#FFFF99] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </button>
          <span className="hidden sm:inline text-slate-300">
            Previewing public storefront for <strong>biova.me/{handle}</strong>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live 60s Checkout Active
          </span>
        </div>
      </div>

      {/* Main Storefront Container */}
      <main className="max-w-2xl mx-auto px-4 sm:px-6">
        
        {/* Creator Profile Header */}
        <StoreHeader creator={creator} />

        {/* Digital Products List */}
        <StoreProductList
          products={products}
          onSelectProduct={handleOpenCheckout}
        />

        {/* Viral Growth Footer */}
        <StoreFooter 
          onNavigateToSignup={() => {
            if (onNavigateToSignup) onNavigateToSignup();
            else navigate('/signup');
          }}
        />

      </main>

      {/* 1-Click Checkout Modal */}
      <CheckoutModal
        product={selectedProduct}
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onPaymentSuccess={(data) => {
          console.log('Payment completed:', data);
        }}
      />

    </div>
  );
}
