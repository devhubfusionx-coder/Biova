import React, { useState, useRef, useEffect } from 'react';
import { 
  Store, 
  Copy, 
  Check, 
  Palette, 
  ExternalLink, 
  Plus, 
  GripVertical, 
  RotateCcw,
  Sparkles,
  Zap,
  Info
} from 'lucide-react';

/**
 * StoreActionBar Component
 * - Floating, moveable / draggable action dock with rich animated tooltips
 * - Contains store link, live status, Copy Link, Customize Store, View Store, and Create Product
 */
export default function StoreActionBar({ 
  storeHandle = 'tobi', 
  onAddProduct, 
  onNavigateTab 
}) {
  const [copied, setCopied] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [hasMoved, setHasMoved] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState(null);

  const containerRef = useRef(null);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(`https://biova.me/${storeHandle}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Drag start handler (mouse and touch)
  const handleMouseDown = (e) => {
    // Only drag when clicking the handle or background container, not interactive buttons
    if (e.target.closest('button:not(.drag-handle)')) return;
    setIsDragging(true);
    const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
    const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;
    setDragStart({ x: clientX - position.x, y: clientY - position.y });
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;
      const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
      const clientY = e.type.includes('touch') ? e.touches[0].clientY : e.clientY;

      const newX = clientX - dragStart.x;
      const newY = clientY - dragStart.y;

      setPosition({ x: newX, y: newY });
      setHasMoved(true);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleMouseMove);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleMouseMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, dragStart]);

  const resetPosition = () => {
    setPosition({ x: 0, y: 0 });
    setHasMoved(false);
  };

  return (
    <div 
      ref={containerRef}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        touchAction: 'none'
      }}
      className={`transition-shadow duration-200 z-30 select-none ${
        isDragging ? 'cursor-grabbing shadow-2xl scale-[1.01]' : ''
      }`}
    >
      <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-4 sm:p-5 border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-4 relative">
        
        {/* ================= LEFT: DRAG HANDLE & STORE IDENTITY ================= */}
        <div className="flex items-center gap-3">
          
          {/* Draggable Grip Handle */}
          <div 
            onMouseDown={handleMouseDown}
            onTouchStart={handleMouseDown}
            onMouseEnter={() => setActiveTooltip('drag')}
            onMouseLeave={() => setActiveTooltip(null)}
            className="drag-handle p-1.5 rounded-xl hover:bg-slate-100 text-slate-300 hover:text-slate-600 transition-colors cursor-grab active:cursor-grabbing relative group"
            title="Click and drag to reposition bar"
          >
            <GripVertical className="w-5 h-5" />

            {/* Tooltip */}
            {activeTooltip === 'drag' && (
              <div className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-slate-900 text-white text-[10px] font-bold rounded-lg whitespace-nowrap shadow-lg animate-in fade-in zoom-in-95 pointer-events-none z-50">
                <span>Drag to reposition anywhere</span>
                <div className="w-2 h-2 bg-slate-900 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
              </div>
            )}
          </div>

          {/* Store Icon */}
          <div className="w-11 h-11 rounded-2xl bg-[#000066] text-[#FFFF99] flex items-center justify-center font-bold text-sm shrink-0 shadow-xs">
            <Store className="w-5 h-5" />
          </div>

          {/* Store Handle Info & Live Tag */}
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-black text-slate-900">
                biova.me/{storeHandle}
              </span>

              {/* Live Status Pill with Tooltip */}
              <div 
                onMouseEnter={() => setActiveTooltip('status')}
                onMouseLeave={() => setActiveTooltip(null)}
                className="relative inline-flex"
              >
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60 cursor-help">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Live 60s Store
                </span>

                {/* Tooltip */}
                {activeTooltip === 'status' && (
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-slate-900 text-white text-[10px] font-semibold rounded-xl whitespace-nowrap shadow-xl animate-in fade-in zoom-in-95 pointer-events-none z-50">
                    <span>⚡ Instant settlements active for Moniepoint & OPay</span>
                    <div className="w-2 h-2 bg-slate-900 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
                  </div>
                )}
              </div>
            </div>

            <p className="text-[11px] text-slate-400 font-medium mt-0.5">
              Ready for Instagram, TikTok & X bio
            </p>
          </div>

        </div>

        {/* ================= RIGHT: INTERACTIVE ACTION BUTTONS WITH TOOLTIPS ================= */}
        <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
          
          {/* 1. Copy Link Button */}
          <div 
            onMouseEnter={() => setActiveTooltip('copy')}
            onMouseLeave={() => setActiveTooltip(null)}
            className="relative"
          >
            <button
              type="button"
              onClick={handleCopyLink}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all duration-150 cursor-pointer ${
                copied
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                  : 'bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 hover:-translate-y-0.5 shadow-2xs'
              }`}
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-600 animate-bounce" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-slate-500" />
              )}
              <span>{copied ? 'Copied!' : 'Copy Link'}</span>
            </button>

            {/* Tooltip */}
            {activeTooltip === 'copy' && (
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-slate-900 text-white text-[10px] font-bold rounded-xl whitespace-nowrap shadow-xl animate-in fade-in zoom-in-95 pointer-events-none z-50">
                <span>Copy your public bio link (biova.me/{storeHandle})</span>
                <div className="w-2 h-2 bg-slate-900 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
              </div>
            )}
          </div>

          {/* 2. Customize Store Button */}
          <div 
            onMouseEnter={() => setActiveTooltip('customize')}
            onMouseLeave={() => setActiveTooltip(null)}
            className="relative"
          >
            <button
              type="button"
              onClick={() => onNavigateTab && onNavigateTab('storefront')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-bold text-[#000066] shadow-2xs hover:shadow-xs hover:-translate-y-0.5 transition-all duration-150 cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5 text-[#000066]" />
              <span>Customize Store</span>
            </button>

            {/* Tooltip */}
            {activeTooltip === 'customize' && (
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-slate-900 text-white text-[10px] font-bold rounded-xl whitespace-nowrap shadow-xl animate-in fade-in zoom-in-95 pointer-events-none z-50">
                <span>Edit theme colors, avatar & bio description</span>
                <div className="w-2 h-2 bg-slate-900 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
              </div>
            )}
          </div>

          {/* 3. View Store Button */}
          <div 
            onMouseEnter={() => setActiveTooltip('view')}
            onMouseLeave={() => setActiveTooltip(null)}
            className="relative"
          >
            <button
              type="button"
              onClick={() => onNavigateTab && onNavigateTab('storefront')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800 hover:-translate-y-0.5 transition-all duration-150 cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5 text-slate-600" />
              <span>View Store</span>
            </button>

            {/* Tooltip */}
            {activeTooltip === 'view' && (
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-slate-900 text-white text-[10px] font-bold rounded-xl whitespace-nowrap shadow-xl animate-in fade-in zoom-in-95 pointer-events-none z-50">
                <span>Open real-time storefront preview</span>
                <div className="w-2 h-2 bg-slate-900 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
              </div>
            )}
          </div>

          {/* 4. Primary + Create Product Button */}
          <div 
            onMouseEnter={() => setActiveTooltip('create')}
            onMouseLeave={() => setActiveTooltip(null)}
            className="relative"
          >
            <button
              type="button"
              onClick={onAddProduct}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-[#000066] hover:bg-[#000080] text-white text-xs font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-150 cursor-pointer group"
            >
              <Plus className="w-4 h-4 text-[#FFFF99] transition-transform group-hover:rotate-90" />
              <span>+ Create Product</span>
            </button>

            {/* Tooltip */}
            {activeTooltip === 'create' && (
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-[#000066] text-[#FFFF99] text-[10px] font-bold rounded-xl whitespace-nowrap shadow-xl animate-in fade-in zoom-in-95 pointer-events-none z-50 border border-white/20">
                <span>Upload E-Book, Notion OS, 1:1 Call, or VIP Telegram Bot</span>
                <div className="w-2 h-2 bg-[#000066] rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2" />
              </div>
            )}
          </div>

          {/* 5. Reset Position Button (Appears if dragged away) */}
          {hasMoved && (
            <button
              type="button"
              onClick={resetPosition}
              className="p-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors"
              title="Reset position to default dock"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}

        </div>

      </div>
    </div>
  );
}
