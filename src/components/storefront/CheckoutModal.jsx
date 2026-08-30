import React, { useState, useEffect } from 'react';
import { 
  X, 
  CheckCircle2, 
  Zap, 
  Landmark, 
  CreditCard, 
  Copy, 
  Check, 
  ShieldCheck, 
  ArrowRight, 
  Download,
  Calendar,
  Send,
  Loader2
} from 'lucide-react';

/**
 * 1-Click Frictionless Checkout Modal
 * - Supports Instant Bank Transfer (Moniepoint/OPay), Card, and Crypto
 * - Instant automated payment verification & digital file download release
 */
export default function CheckoutModal({ 
  product, 
  isOpen, 
  onClose, 
  onPaymentSuccess 
}) {
  const [step, setStep] = useState('details'); // 'details' | 'payment' | 'verifying' | 'success'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gateway, setGateway] = useState('bank'); // 'bank' | 'card' | 'opay' | 'crypto'
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [countdown, setCountdown] = useState(60);

  useEffect(() => {
    if (isOpen) {
      setStep('details');
      setCountdown(60);
    }
  }, [isOpen, product]);

  if (!isOpen || !product) return null;

  const handleDetailsSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) return;
    setStep('payment');
  };

  const handleSimulatePayment = () => {
    setStep('verifying');
    setTimeout(() => {
      setStep('success');
      if (onPaymentSuccess) {
        onPaymentSuccess({ product, name, email });
      }
    }, 2400);
  };

  const copyAccountNumber = () => {
    navigator.clipboard?.writeText('9021882910');
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs select-none">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-7 overflow-hidden animate-in fade-in zoom-in-95 duration-150 text-left">
        
        {/* Modal Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#000066] text-[#FFFF99] flex items-center justify-center font-bold text-xs shadow-xs">
              <Zap className="w-4 h-4 fill-current" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#000066]">1-Click Instant Checkout</h3>
              <p className="text-xs text-slate-500">Automated delivery in under 60 seconds</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Selected Product Summary Card */}
        <div className="my-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
          <div className="min-w-0">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Product</span>
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">{product.title}</h4>
            <p className="text-[11px] text-slate-500">{product.type || 'Digital Asset'}</p>
          </div>
          <div className="text-right pl-3 shrink-0">
            <span className="text-sm sm:text-base font-black text-[#000066] block">{product.price}</span>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded-full">
              Instant Access
            </span>
          </div>
        </div>

        {/* ================= STEP 1: BUYER DETAILS FORM ================= */}
        {step === 'details' && (
          <form onSubmit={handleDetailsSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Your Full Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Chioma Eze"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:border-[#000066]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email Address (For file delivery)</label>
              <input
                type="email"
                required
                placeholder="chioma@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:border-[#000066]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">WhatsApp Phone (Optional receipt)</label>
              <input
                type="tel"
                placeholder="+234 803 000 0000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-[#000066]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#000066] hover:bg-[#000080] text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <span>Proceed to Payment</span>
              <ArrowRight className="w-4 h-4 text-[#FFFF99]" />
            </button>
          </form>
        )}

        {/* ================= STEP 2: PAYMENT METHOD SELECTION ================= */}
        {step === 'payment' && (
          <div className="space-y-4 animate-in fade-in">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Choose Payment Option</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'bank', label: 'Bank Transfer (Moniepoint)', icon: Landmark },
                  { id: 'card', label: 'Debit / Credit Card', icon: CreditCard },
                  { id: 'opay', label: 'OPay Instant Wallet', icon: Zap },
                  { id: 'crypto', label: 'USDT / Binance Pay', icon: Zap },
                ].map((m) => {
                  const Icon = m.icon;
                  const active = gateway === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setGateway(m.id)}
                      className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                        active
                          ? 'bg-[#000066] text-white border-[#000066] shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${active ? 'text-[#FFFF99]' : 'text-slate-500'}`} />
                      <span className="text-xs font-bold leading-snug">{m.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Simulated Virtual Account for Bank Transfer */}
            {gateway === 'bank' && (
              <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-[#000066] text-white space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>Automated Dynamic Account</span>
                  <span className="text-[#FFFF99] font-bold">Expires in 15:00</span>
                </div>
                
                <div className="space-y-1">
                  <p className="text-[10px] uppercase text-slate-400 font-bold">Bank Name</p>
                  <p className="text-xs font-black text-white">Moniepoint Microfinance Bank</p>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div>
                    <p className="text-[10px] uppercase text-slate-400 font-bold">Account Number</p>
                    <p className="text-lg font-mono font-black text-[#FFFF99] tracking-wider">9021 882 910</p>
                  </div>
                  <button
                    type="button"
                    onClick={copyAccountNumber}
                    className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copiedAccount ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedAccount ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <p className="text-[10px] text-slate-300 pt-1">
                  Account Name: <strong>Biova - {name || 'Buyer'}</strong>
                </p>
              </div>
            )}

            {/* Confirm Paid Button */}
            <button
              type="button"
              onClick={handleSimulatePayment}
              className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Zap className="w-4 h-4 fill-current text-[#FFFF99]" />
              <span>I have sent the payment ({product.price})</span>
            </button>
          </div>
        )}

        {/* ================= STEP 3: INSTANT VERIFICATION LOADER ================= */}
        {step === 'verifying' && (
          <div className="py-10 text-center space-y-4 animate-in fade-in">
            <div className="w-16 h-16 rounded-full bg-indigo-50 text-[#000066] flex items-center justify-center mx-auto">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
            <div className="space-y-1">
              <h4 className="text-base font-black text-[#000066]">Verifying Payment via Bank Gateway...</h4>
              <p className="text-xs text-slate-500">Checking Moniepoint instant settlement confirmation (avg. 10s)</p>
            </div>
          </div>
        )}

        {/* ================= STEP 4: PAYMENT SUCCESS & INSTANT DELIVERY ================= */}
        {step === 'success' && (
          <div className="py-6 text-center space-y-4 animate-in fade-in zoom-in-95">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            
            <div className="space-y-1">
              <h4 className="text-xl font-black text-[#000066]">Payment Confirmed! 🎉</h4>
              <p className="text-xs text-slate-600">
                Receipt and download link sent to <strong className="text-slate-900">{email}</strong>
              </p>
            </div>

            {/* Instant Download / Access Action Box */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-left">
              <p className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Your digital asset is ready:</span>
              </p>
              
              <a
                href="#download"
                onClick={(e) => {
                  e.preventDefault();
                  alert(`Downloading: ${product.title}`);
                }}
                className="w-full py-3 rounded-xl bg-[#000066] hover:bg-[#000080] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <Download className="w-4 h-4 text-[#FFFF99]" />
                <span>Download Secure File (Instant Access)</span>
              </a>

              {product.type === 'Telegram VIP' && (
                <a
                  href="#telegram"
                  className="w-full py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Join VIP Telegram Channel Now</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors"
            >
              Close and return to store
            </button>
          </div>
        )}

        {/* Trust Footer Reassurance */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            256-Bit Encrypted & Instant Delivery
          </span>
          <span>Powered by Biova</span>
        </div>

      </div>
    </div>
  );
}
