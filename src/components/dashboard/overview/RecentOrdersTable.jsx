import React, { useState } from 'react';
import { 
  Search, 
  ArrowUpDown, 
  ChevronDown, 
  Check, 
  Download, 
  Layers, 
  Calendar, 
  Send 
} from 'lucide-react';

/**
 * RecentOrdersTable Component
 * - Exact table layout from the reference image with checkboxes, search, sort by, and category pills
 */
export default function RecentOrdersTable({ onViewAllOrders }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [sortBy, setSortBy] = useState('Date');

  const orders = [
    {
      id: '#ORD-9021',
      productName: 'UI/UX Design Masterclass 2026',
      productSubtitle: 'PDF Guide + Video',
      icon: Download,
      iconBg: 'bg-[#000066] text-[#FFFF99]',
      date: 'Aug 28, 2026',
      customer: 'Chioma Eze',
      customerEmail: 'chioma.eze@gmail.com',
      category: 'E-Book',
      categoryColor: 'bg-blue-50 text-blue-700',
      status: 'Completed',
      statusColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      items: '1x',
      total: '₦8,500',
    },
    {
      id: '#ORD-9020',
      productName: 'Agency OS Notion Workspace',
      productSubtitle: 'Client Portal Template',
      icon: Layers,
      iconBg: 'bg-[#FFFF99] text-[#000066] border border-black/5',
      date: 'Aug 27, 2026',
      customer: 'Babajide Adeleke',
      customerEmail: 'adeleke.b@yahoo.com',
      category: 'Notion OS',
      categoryColor: 'bg-amber-50 text-amber-700',
      status: 'Settled 60s',
      statusColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      items: '1x',
      total: '₦15,000',
    },
    {
      id: '#ORD-9019',
      productName: '1-on-1 Portfolio & Career Strategy',
      productSubtitle: '45m Google Meet Call',
      icon: Calendar,
      iconBg: 'bg-indigo-600 text-white',
      date: 'Aug 26, 2026',
      customer: 'Favour Nwosu',
      customerEmail: 'favour.design@outlook.com',
      category: 'Coaching',
      categoryColor: 'bg-purple-50 text-purple-700',
      status: 'Scheduled',
      statusColor: 'bg-blue-50 text-blue-700 border-blue-200',
      items: '1x',
      total: '₦35,000',
    },
    {
      id: '#ORD-9018',
      productName: 'VIP Telegram Alpha Community',
      productSubtitle: 'Automated Bot Invite',
      icon: Send,
      iconBg: 'bg-sky-500 text-white',
      date: 'Aug 25, 2026',
      customer: 'Michael King',
      customerEmail: 'm.king@gmail.com',
      category: 'VIP Bot',
      categoryColor: 'bg-sky-50 text-sky-700',
      status: 'Completed',
      statusColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      items: '1x',
      total: '₦12,000',
    },
    {
      id: '#ORD-9017',
      productName: 'UI/UX Design Masterclass 2026',
      productSubtitle: 'PDF Guide + Video',
      icon: Download,
      iconBg: 'bg-[#000066] text-[#FFFF99]',
      date: 'Aug 24, 2026',
      customer: 'Amina Yusuf',
      customerEmail: 'amina.yusuf@gmail.com',
      category: 'E-Book',
      categoryColor: 'bg-blue-50 text-blue-700',
      status: 'Completed',
      statusColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      items: '2x',
      total: '₦17,000',
    },
  ];

  const toggleSelectAll = () => {
    if (selectedOrders.length === orders.length) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(orders.map((o) => o.id));
    }
  };

  const toggleSelectOne = (id) => {
    if (selectedOrders.includes(id)) {
      setSelectedOrders(selectedOrders.filter((item) => item !== id));
    } else {
      setSelectedOrders([...selectedOrders, id]);
    }
  };

  const filtered = orders.filter(
    (o) =>
      o.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
      
      {/* Header with Title, Search & Sort */}
      <div className="p-6 sm:p-7 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">Recent orders</h3>
        </div>

        <div className="flex items-center gap-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-2xl bg-slate-50 border border-slate-200/90 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#000066] w-52 sm:w-64 transition-all"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <button
              type="button"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200/90 text-xs sm:text-sm font-semibold text-slate-700 transition-colors cursor-pointer"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <span>Sort by</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-50/70 text-slate-400 text-[11px] font-bold border-b border-slate-100">
            <tr>
              <th className="py-4 pl-6 pr-3 w-10">
                <input
                  type="checkbox"
                  checked={selectedOrders.length === orders.length && orders.length > 0}
                  onChange={toggleSelectAll}
                  className="w-4 h-4 rounded border-slate-300 text-[#000066] focus:ring-[#000066] cursor-pointer"
                />
              </th>
              <th className="py-4 px-3">Product info</th>
              <th className="py-4 px-3">Order Id</th>
              <th className="py-4 px-3">Date</th>
              <th className="py-4 px-3">Customer</th>
              <th className="py-4 px-3">Category</th>
              <th className="py-4 px-3">Status</th>
              <th className="py-4 px-3">Items</th>
              <th className="py-4 pr-6 pl-3 text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-normal text-slate-700">
            {filtered.map((order) => {
              const Icon = order.icon;
              const isChecked = selectedOrders.includes(order.id);

              return (
                <tr 
                  key={order.id} 
                  className={`hover:bg-slate-50/80 transition-colors ${isChecked ? 'bg-indigo-50/30' : ''}`}
                >
                  {/* Checkbox */}
                  <td className="py-4 pl-6 pr-3">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleSelectOne(order.id)}
                      className="w-4 h-4 rounded border-slate-300 text-[#000066] focus:ring-[#000066] cursor-pointer"
                    />
                  </td>

                  {/* Product Info (Thumbnail + Name) */}
                  <td className="py-4 px-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl ${order.iconBg} flex items-center justify-center shrink-0 shadow-2xs`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-slate-900 text-xs sm:text-sm truncate">{order.productName}</p>
                        <p className="text-[11px] text-slate-400 font-medium">{order.productSubtitle}</p>
                      </div>
                    </div>
                  </td>

                  {/* Order ID */}
                  <td className="py-4 px-3 font-mono font-bold text-slate-600 text-xs">
                    {order.id}
                  </td>

                  {/* Date */}
                  <td className="py-4 px-3 text-slate-500 font-medium text-xs">
                    {order.date}
                  </td>

                  {/* Customer */}
                  <td className="py-4 px-3">
                    <p className="font-bold text-slate-900 text-xs">{order.customer}</p>
                    <p className="text-[11px] text-slate-400 font-medium">{order.customerEmail}</p>
                  </td>

                  {/* Category */}
                  <td className="py-4 px-3">
                    <span className={`inline-block px-2.5 py-1 rounded-xl text-[11px] font-bold ${order.categoryColor}`}>
                      {order.category}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="py-4 px-3">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border ${order.statusColor}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      {order.status}
                    </span>
                  </td>

                  {/* Items */}
                  <td className="py-4 px-3 font-semibold text-slate-600 text-xs">
                    {order.items}
                  </td>

                  {/* Total */}
                  <td className="py-4 pr-6 pl-3 text-right font-black text-slate-900 text-xs sm:text-sm">
                    {order.total}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
}
