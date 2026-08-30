import React, { useState } from 'react';
import StoreProductCard from './StoreProductCard';
import { 
  Sparkles, 
  Search, 
  ShieldCheck, 
  Zap, 
  Lock,
  Download
} from 'lucide-react';

/**
 * StoreProductList Component
 * - Manages category filtering and lists creator digital products
 */
export default function StoreProductList({ 
  products = [], 
  onSelectProduct 
}) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'E-Book', label: 'E-Books & PDFs' },
    { id: 'Notion OS', label: 'Notion Templates' },
    { id: '1:1 Call', label: '1-on-1 Coaching' },
    { id: 'Telegram VIP', label: 'VIP Community' },
  ];

  const filteredProducts = products.filter((p) => {
    const matchesCat = selectedCategory === 'all' || p.type === selectedCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section className="space-y-6 pt-6 select-none">
      
      {/* Category Pills & Search Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === cat.id
                  ? 'bg-[#000066] text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search digital assets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full sm:w-56 pl-9 pr-3.5 py-2 rounded-2xl bg-white border border-slate-200 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#000066]"
          />
        </div>

      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {filteredProducts.map((product) => (
            <StoreProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      ) : (
        <div className="py-12 text-center bg-white rounded-3xl border border-slate-200 p-8 space-y-2">
          <p className="text-sm font-bold text-slate-700">No products found in this category</p>
          <p className="text-xs text-slate-400">Try searching with a different keyword or view all products</p>
        </div>
      )}

      {/* Trust & Guarantee Strip */}
      <div className="p-4 sm:p-5 rounded-3xl bg-slate-100/80 border border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center sm:text-left">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <Zap className="w-4 h-4 fill-current" />
          </div>
          <div>
            <h5 className="text-xs font-bold text-slate-900 leading-tight">Instant File Delivery</h5>
            <p className="text-[10px] text-slate-500">Download link sent right after payment</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-blue-100 text-[#000066] flex items-center justify-center shrink-0">
            <Lock className="w-4 h-4" />
          </div>
          <div>
            <h5 className="text-xs font-bold text-slate-900 leading-tight">256-Bit Encrypted Files</h5>
            <p className="text-[10px] text-slate-500">Expiring signed download URLs</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h5 className="text-xs font-bold text-slate-900 leading-tight">Bank-Grade Payments</h5>
            <p className="text-[10px] text-slate-500">Moniepoint, OPay & Paystack</p>
          </div>
        </div>
      </div>

    </section>
  );
}
