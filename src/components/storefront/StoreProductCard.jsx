import React from 'react';
import { 
  Download, 
  Layers, 
  Calendar, 
  Send, 
  Star, 
  Zap, 
  ArrowRight, 
  CheckCircle2, 
  Lock 
} from 'lucide-react';

/**
 * StoreProductCard Component
 * - High-converting digital product card for the public storefront
 * - Features instant buy trigger, format badges, and rating social proof
 */
export default function StoreProductCard({ product, onSelectProduct }) {
  const getIcon = () => {
    switch (product.type) {
      case 'E-Book':
        return <Download className="w-5 h-5" />;
      case 'Notion OS':
        return <Layers className="w-5 h-5" />;
      case '1:1 Call':
        return <Calendar className="w-5 h-5" />;
      case 'Telegram VIP':
        return <Send className="w-5 h-5" />;
      default:
        return <Download className="w-5 h-5" />;
    }
  };

  const getFormatBadge = () => {
    switch (product.type) {
      case 'E-Book':
        return 'bg-blue-50 text-blue-700 border-blue-200/60';
      case 'Notion OS':
        return 'bg-amber-50 text-amber-800 border-amber-200/60';
      case '1:1 Call':
        return 'bg-indigo-50 text-indigo-800 border-indigo-200/60';
      case 'Telegram VIP':
        return 'bg-sky-50 text-sky-800 border-sky-200/60';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group">
      
      <div>
        {/* Top Header: Format Badge + Instant Delivery Chip */}
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border ${getFormatBadge()}`}>
            {getIcon()}
            <span>{product.type}</span>
          </span>

          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
            <Zap className="w-2.5 h-2.5 fill-current text-emerald-600" />
            <span>Instant Access</span>
          </span>
        </div>

        {/* Product Title */}
        <h3 className="text-base sm:text-lg font-black text-slate-900 group-hover:text-[#000066] transition-colors leading-snug">
          {product.title}
        </h3>

        {/* Product Description */}
        <p className="text-xs text-slate-500 font-normal leading-relaxed mt-2 line-clamp-2">
          {product.description}
        </p>

        {/* Social Proof Rating */}
        <div className="flex items-center gap-2 mt-3 text-xs">
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="font-bold text-slate-800">{product.rating || '4.9'}</span>
          </div>
          <span className="text-slate-300">•</span>
          <span className="text-slate-400 font-medium">{product.buyersCount || '320+ sales'}</span>
        </div>
      </div>

      {/* Bottom Row: Price & 1-Click Buy Button */}
      <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between gap-3">
        <div>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Price</span>
          <span className="text-lg sm:text-xl font-black text-[#000066] leading-none">
            {product.price}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelectProduct && onSelectProduct(product)}
          className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-2xl bg-[#000066] hover:bg-[#000080] text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all group-hover:scale-[1.02] cursor-pointer"
        >
          <span>1-Click Buy</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#FFFF99]" />
        </button>
      </div>

    </div>
  );
}
