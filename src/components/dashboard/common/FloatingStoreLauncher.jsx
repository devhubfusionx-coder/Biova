import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Store, 
  Plus, 
  Palette, 
  ExternalLink, 
  Copy, 
  Check, 
  X, 
  GripVertical,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

/**
 * FloatingStoreLauncher Component
 * - Mature, minimalist floating store launcher
 * - Drag to move, tap to expand store actions
 * - Strictly Lucide icons (No emojis, no blinking elements)
 */
export default function FloatingStoreLauncher({ 
  storeHandle = 'tobi',
  onAddProduct,
  onNavigateTab
}) {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ startX: 0, startY: 0, origX: 0, origY: 0 });
  const hasMovedRef = useRef(false);

  const handleCopy = (e) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(`https://biova.me/${storeHandle}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePointerDown = (e) => {
    if (e.target.closest('.no-drag')) return;
    
    setIsDragging(true);
    hasMovedRef.current = false;
    dragStartRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: position.x,
      origY: position.y
    };
  };

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - dragStartRef.current.startX;
      const deltaY = e.clientY - dragStartRef.current.startY;

      if (Math.abs(deltaX) > 4 || Math.abs(deltaY) > 4) {
        hasMovedRef.current = true;
      }

      setPosition({
        x: dragStartRef.current.origX + deltaX,
        y: dragStartRef.current.origY + deltaY
      });
    };

    const handlePointerUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
    }

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isDragging]);

  const handleWidgetClick = () => {
    if (hasMovedRef.current) return;
    setIsOpen(!isOpen);
  };

  return (
    <div
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        touchAction: 'none'
      }}
      className={`fixed bottom-24 right-4 sm:bottom-8 sm:right-8 z-50 transition-shadow duration-200 select-none ${
        isDragging ? 'cursor-grabbing' : ''
      }`}
    >
      {/* ================= EXPANDED STATE ================= */}
      {isOpen ? (
        <div className="no-drag w-72 sm:w-80 bg-white rounded-2xl border border-slate-200 shadow-xl p-4 animate-in fade-in zoom-in-95 duration-150 text-left">
          
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div 
                onPointerDown={handlePointerDown}
                className="p-1 text-slate-400 hover:text-slate-600 cursor-grab active:cursor-grabbing rounded"
                title="Drag widget"
              >
                <GripVertical className="w-3.5 h-3.5" />
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-900 leading-tight">biova.me/{storeHandle}</h4>
                <p className="text-[10px] text-slate-500">Store Quick Menu</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Copy Link Row */}
          <div className="mt-2.5 p-2 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <span className="text-[11px] font-mono text-slate-600 truncate pl-1">
              biova.me/{storeHandle}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1 transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-slate-500" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          {/* Action List */}
          <div className="space-y-1.5 mt-2.5">
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                if (onAddProduct) onAddProduct();
              }}
              className="w-full p-2.5 rounded-xl bg-[#000066] hover:bg-[#000080] text-white flex items-center justify-between transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Plus className="w-3.5 h-3.5 text-white" />
                <span className="text-xs font-semibold">New Product</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-white/60" />
            </button>

            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                if (onNavigateTab) onNavigateTab('storefront');
              }}
              className="w-full p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 flex items-center justify-between transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Palette className="w-3.5 h-3.5 text-slate-600" />
                <span className="text-xs font-semibold">Customize Storefront</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </button>

            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                navigate(`/store/${storeHandle}`);
              }}
              className="w-full p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 flex items-center justify-between transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <ExternalLink className="w-3.5 h-3.5 text-slate-600" />
                <span className="text-xs font-semibold">View Live Storefront</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>

        </div>
      ) : (
        /* ================= COLLAPSED STATE ================= */
        <div
          onPointerDown={handlePointerDown}
          onClick={handleWidgetClick}
          className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#000066] hover:bg-[#000080] text-white shadow-lg border border-white/20 transition-all cursor-pointer"
          title="Store Hub • Click to open"
        >
          <Store className="w-4 h-4 text-[#FFFF99]" />
          <span className="text-xs font-semibold">Store Menu</span>
        </div>
      )}

    </div>
  );
}
