import React, { useState } from 'react';
import { 
  Package, 
  Plus, 
  Search, 
  Download, 
  Layers, 
  Calendar, 
  Send, 
  MoreVertical, 
  Edit3, 
  Trash2,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import AddProductModal from './AddProductModal';

/**
 * ProductsView Component
 * - Clean, mature digital product manager
 * - Responsive grid and clean Lucide icons
 */
export default function ProductsView() {
  const [modalOpen, setModalOpen] = useState(false);
  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [productsList, setProductsList] = useState([
    {
      id: 1,
      title: 'UI/UX Design Masterclass 2026',
      type: 'E-Book',
      price: '₦8,500',
      salesCount: 42,
      revenue: '₦357,000',
      status: 'Active',
      icon: Download,
    },
    {
      id: 2,
      title: 'Agency OS Notion Workspace',
      type: 'Notion OS',
      price: '₦15,000',
      salesCount: 11,
      revenue: '₦165,000',
      status: 'Active',
      icon: Layers,
    },
    {
      id: 3,
      title: '1-on-1 Portfolio & Career Strategy',
      type: '1:1 Call',
      price: '₦35,000',
      salesCount: 3,
      revenue: '₦105,000',
      status: 'Active',
      icon: Calendar,
    },
    {
      id: 4,
      title: 'VIP Telegram Alpha Community',
      type: 'Telegram VIP',
      price: '₦12,000',
      salesCount: 8,
      revenue: '₦96,000',
      status: 'Active',
      icon: Send,
    },
  ]);

  const handleAddProduct = (newProd) => {
    const item = {
      id: Date.now(),
      title: newProd.title,
      type: newProd.type || 'E-Book',
      price: newProd.price,
      salesCount: 0,
      revenue: '₦0',
      status: 'Active',
      icon: Download,
    };
    setProductsList([item, ...productsList]);
  };

  const filtered = productsList.filter(p => {
    const matchesType = filterType === 'all' || p.type.toLowerCase().includes(filterType.toLowerCase());
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="space-y-6 max-w-[1440px] mx-auto select-none pb-12">
      
      {/* Header Bar */}
      <div className="bg-white p-5 lg:p-6 rounded-2xl border border-slate-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Digital Products
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage your digital assets, e-books, Notion templates, and 1-on-1 coaching slots
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#000066] hover:bg-[#000080] text-white text-xs font-semibold shadow-2xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-[#FFFF99]" />
          <span>New Product</span>
        </button>
      </div>

      {/* Filter Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        
        {/* Type Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
          {[
            { id: 'all', label: 'All Products' },
            { id: 'E-Book', label: 'E-Books' },
            { id: 'Notion', label: 'Notion OS' },
            { id: 'Call', label: '1-on-1 Calls' },
            { id: 'Telegram', label: 'VIP Telegram' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                filterType === tab.id
                  ? 'bg-[#000066] text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative sm:w-60">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#000066]"
          />
        </div>

      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {filtered.map((prod) => {
          const Icon = prod.icon;

          return (
            <div
              key={prod.id}
              className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs hover:shadow-sm transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 leading-tight">
                        {prod.title}
                      </h3>
                      <span className="inline-block text-[11px] font-medium text-slate-500 mt-0.5">
                        {prod.type}
                      </span>
                    </div>
                  </div>

                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    {prod.status}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100 mt-3 text-center">
                  <div>
                    <span className="text-[10px] text-slate-400 font-semibold uppercase block">Price</span>
                    <span className="text-xs sm:text-sm font-bold text-slate-900">{prod.price}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-semibold uppercase block">Sales</span>
                    <span className="text-xs sm:text-sm font-bold text-slate-800">{prod.salesCount}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-semibold uppercase block">Revenue</span>
                    <span className="text-xs sm:text-sm font-bold text-slate-900">{prod.revenue}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-medium">
                  Instant settlement enabled
                </span>

                <div className="flex items-center gap-1.5">
                  <button className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer" title="Edit Product">
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer" title="Delete Product">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Product Modal */}
      <AddProductModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        onSaveProduct={handleAddProduct} 
      />

    </div>
  );
}
