import React, { useState } from 'react';
import { 
  X, 
  Upload, 
  FileText, 
  Layout, 
  Calendar, 
  Send, 
  Check, 
  Zap,
  Sparkles
} from 'lucide-react';

/**
 * AddProductModal Component
 * - 60-second product creation modal with file upload or link configuration
 */
export default function AddProductModal({ isOpen, onClose, onSaveProduct }) {
  const [productType, setProductType] = useState('ebook'); // 'ebook' | 'notion' | 'coaching' | 'telegram'
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [fileAttached, setFileAttached] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !price) return;

    if (onSaveProduct) {
      onSaveProduct({
        title,
        price: `₦${Number(price).toLocaleString()}`,
        type: productType === 'ebook' ? 'E-Book' : productType === 'notion' ? 'Notion OS' : productType === 'coaching' ? '1:1 Call' : 'Telegram VIP',
        description,
      });
    }
    onClose();
  };

  const types = [
    { id: 'ebook', label: 'E-Book / PDF', icon: FileText },
    { id: 'notion', label: 'Notion Template', icon: Layout },
    { id: 'coaching', label: '1-on-1 Coaching', icon: Calendar },
    { id: 'telegram', label: 'Telegram VIP', icon: Send },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-7 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-[#000066]">Create Digital Product</h3>
            <p className="text-xs text-slate-500">Add to your bio storefront in 60 seconds</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          {/* Product Type Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Select Product Format
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {types.map((t) => {
                const Icon = t.icon;
                const active = productType === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setProductType(t.id)}
                    className={`p-2.5 rounded-xl border text-center flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                      active
                        ? 'bg-[#000066] text-white border-[#000066] shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-[#FFFF99]' : 'text-slate-500'}`} />
                    <span className="text-[11px] font-bold leading-none">{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Title */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Product Title</label>
            <input
              type="text"
              required
              placeholder="e.g. 2026 Freelance & Design Playbook"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#000066]"
            />
          </div>

          {/* Price (NGN) */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Price (₦ NGN)</label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-slate-400 text-sm">₦</span>
              <input
                type="number"
                required
                placeholder="8500"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full pl-8 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold text-slate-900 focus:outline-none focus:border-[#000066]"
              />
            </div>
          </div>

          {/* Delivery Configuration */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {productType === 'ebook' ? 'Upload PDF / File (Auto Encrypted)' : 'Resource URL / Secret Invite Link'}
            </label>
            {productType === 'ebook' ? (
              <div 
                onClick={() => setFileAttached(!fileAttached)}
                className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-colors ${
                  fileAttached ? 'border-emerald-500 bg-emerald-50/50' : 'border-slate-300 hover:border-[#000066] bg-slate-50'
                }`}
              >
                <Upload className="w-5 h-5 mx-auto text-slate-400 mb-1" />
                <p className="text-xs font-semibold text-slate-700">
                  {fileAttached ? '✓ Playbook-Guide-2026.pdf (14.2 MB attached)' : 'Click to upload PDF / Zip file'}
                </p>
                <p className="text-[10px] text-slate-400">Signed expiring download link sent automatically upon purchase</p>
              </div>
            ) : (
              <input
                type="text"
                placeholder={productType === 'notion' ? 'https://notion.so/...' : productType === 'coaching' ? 'Google Meet / Calendly URL' : 'https://t.me/+joinchat...'}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#000066]"
              />
            )}
          </div>

          {/* Instant Settlement Reassurance */}
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200/60 flex items-center justify-between text-xs text-emerald-800">
            <span className="flex items-center gap-1.5 font-semibold">
              <Zap className="w-3.5 h-3.5 text-emerald-600 fill-current" />
              60s Direct Bank Settlement
            </span>
            <span className="font-bold">0% Pro fee</span>
          </div>

          {/* Submit Button */}
          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#000066] hover:bg-[#000080] text-white font-bold text-xs shadow-md transition-colors"
            >
              Publish to Bio Storefront
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
