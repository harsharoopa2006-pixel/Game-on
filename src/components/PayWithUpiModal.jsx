import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { formatINR, getTodayDateString } from '../utils/formatters';
import { CATEGORIES, getCategoryMeta } from '../constants/categories';
import { 
  X, 
  Check, 
  Smartphone, 
  ExternalLink, 
  QrCode, 
  ShieldCheck, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function PayWithUpiModal({
  isOpen,
  onClose,
  initialData,
  onConfirmPayment
}) {
  const [amount, setAmount] = useState(initialData?.amount || 150);
  const [title, setTitle] = useState(initialData?.title || 'Campus Canteen Payment');
  const [category, setCategory] = useState(initialData?.category || 'Food & Mess');
  const [upiId, setUpiId] = useState('campus.merchant@okhdfcbank');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const numAmount = parseFloat(amount) || 0;
  const merchantName = title.trim() || 'Campus Merchant';

  // Standard NPCI UPI URI
  const upiUri = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(
    merchantName
  )}&am=${numAmount}&cu=INR&tn=${encodeURIComponent(title.trim() || 'RupeeWise Payment')}`;

  const handleConfirmAndLog = () => {
    if (numAmount <= 0) return;

    onConfirmPayment({
      id: `exp-${Date.now()}`,
      title: title.trim() || 'UPI Payment via Google Pay',
      amount: numAmount,
      category,
      date: getTodayDateString(),
      notes: `Paid & Auto-Logged via Google Pay UPI (${upiId})`
    });

    try {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {}

    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 900);
  };

  const meta = getCategoryMeta(category);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl border border-slate-100 relative max-h-[92vh] overflow-y-auto animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-slate-900 text-white mb-2 shadow-md relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-500 via-red-500 via-yellow-400 to-green-500" />
            <span className="font-extrabold text-sm tracking-tighter">
              G<span className="text-blue-400">P</span><span className="text-red-400">a</span><span className="text-yellow-400">y</span>
            </span>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            Pay & Auto-Log via Google Pay
          </h2>
          <p className="text-xs text-slate-500">
            Scan with Google Pay, PhonePe, Paytm or any UPI app
          </p>
        </div>

        {/* Dynamic QR Code Card */}
        <div className="flex flex-col items-center bg-slate-50 p-4 rounded-2xl border border-slate-200 mb-4">
          <div className="bg-white p-3 rounded-xl shadow-xs border border-slate-200/80 mb-2.5">
            <QRCodeSVG
              value={upiUri}
              size={160}
              level="M"
              includeMargin={false}
            />
          </div>

          <div className="text-center">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
              Scan to Pay Exactly
            </span>
            <span className="text-2xl font-extrabold text-slate-900 font-mono-numbers">
              {formatINR(numAmount)}
            </span>
            <p className="text-[11px] text-slate-500 font-medium mt-0.5 truncate max-w-[240px]">
              {title}
            </p>
          </div>

          {/* Deep link button for mobile devices */}
          <a
            href={upiUri}
            className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-bold text-indigo-600 hover:text-indigo-800 bg-white px-3 py-1.5 rounded-lg border border-indigo-200 shadow-2xs hover:bg-indigo-50 transition-colors"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Open in UPI App</span>
            <ExternalLink className="w-3 h-3 ml-0.5 text-indigo-400" />
          </a>
        </div>

        {/* Payment & Expense Details Input */}
        <div className="space-y-3 mb-4 text-xs">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
              Amount (₹)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                ₹
              </span>
              <input
                type="number"
                min="1"
                step="any"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-7 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold font-mono-numbers text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                Merchant / Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Sharma Canteen"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.emoji} {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
              Recipient UPI ID (VPA)
            </label>
            <input
              type="text"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              placeholder="merchant@okhdfcbank"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[11px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
            />
          </div>
        </div>

        {/* Action Button: Confirm Payment & Auto-Log */}
        <button
          type="button"
          disabled={isSuccess || numAmount <= 0}
          onClick={handleConfirmAndLog}
          className="w-full py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
        >
          {isSuccess ? (
            <>
              <Check className="w-4 h-4" />
              <span>Payment Recorded & Auto-Logged!</span>
            </>
          ) : (
            <>
              <Check className="w-4 h-4" />
              <span>Confirm Payment & Auto-Log ({formatINR(numAmount)})</span>
            </>
          )}
        </button>

        <p className="text-[10px] text-center text-slate-400 mt-2">
          Logs transaction to your RupeeWise budget balance instantly
        </p>
      </div>
    </div>
  );
}
