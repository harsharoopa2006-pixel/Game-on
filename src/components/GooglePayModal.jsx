import React, { useState } from 'react';
import { CATEGORIES, getCategoryMeta } from '../constants/categories';
import { formatINR, getTodayDateString } from '../utils/formatters';
import { parseUpiReceiptText } from '../utils/upiParser';
import { 
  X, 
  Check, 
  Sparkles, 
  FileText, 
  RefreshCw, 
  ArrowRight, 
  ShieldCheck, 
  CheckSquare, 
  Square,
  Smartphone,
  ExternalLink,
  ClipboardCopy
} from 'lucide-react';
import confetti from 'canvas-confetti';

const SAMPLE_GPAY_FEED = [
  {
    id: 'gpay-1',
    title: 'Zomato Hostel Delivery',
    amount: 240,
    category: 'Food & Mess',
    date: getTodayDateString(),
    time: '10:45 PM',
    upiRef: 'UPI-492819382',
    merchantVpa: 'zomato@hdfcbank'
  },
  {
    id: 'gpay-2',
    title: 'Metro Smart Card Auto-Topup',
    amount: 300,
    category: 'Transport',
    date: getTodayDateString(),
    time: '08:15 AM',
    upiRef: 'UPI-492819114',
    merchantVpa: 'dmrc.metro@icici'
  },
  {
    id: 'gpay-3',
    title: 'Printout & Xerox Corner',
    amount: 85,
    category: 'Academics',
    date: getTodayDateString(),
    time: '02:30 PM',
    upiRef: 'UPI-492818902',
    merchantVpa: 'campus.xerox@oksbi'
  },
  {
    id: 'gpay-4',
    title: 'Chai Point Campus Kiosk',
    amount: 60,
    category: 'Food & Mess',
    date: getTodayDateString(),
    time: '05:10 PM',
    upiRef: 'UPI-492817654',
    merchantVpa: 'chaipoint@okaxis'
  },
  {
    id: 'gpay-5',
    title: 'Jio 5G Student Data Booster',
    amount: 61,
    category: 'Utilities',
    date: getTodayDateString(),
    time: '11:20 AM',
    upiRef: 'UPI-492816541',
    merchantVpa: 'jiopay@reliance'
  }
];

const SAMPLE_RECEIPT_TEMPLATES = [
  {
    label: 'Sharma Canteen (₹150)',
    text: 'Paid ₹150 to Sharma Canteen via Google Pay UPI on 30 Nov 2026. UPI Ref: 48920194821.'
  },
  {
    label: 'Metro Card Recharge (₹300)',
    text: 'Sent Rs. 300 to Metro Card Recharge using GPay UPI Ref 982341. Balance updated.'
  },
  {
    label: 'Printout Shop (₹85)',
    text: 'Debited INR 85.00 for Printout Shop Xerox at Campus North via Google Pay.'
  }
];

export default function GooglePayModal({ isOpen, onClose, onImportExpenses }) {
  const [activeTab, setActiveTab] = useState('demo'); // 'demo' | 'paste'
  
  // Tab 1 state: Demo feed
  const [selectedFeedIds, setSelectedFeedIds] = useState(
    SAMPLE_GPAY_FEED.map((item) => item.id)
  );

  // Tab 2 state: Paste text
  const [pastedText, setPastedText] = useState('');
  const [parsedExpense, setParsedExpense] = useState(null);
  const [selectedParsedCategory, setSelectedParsedCategory] = useState('Food & Mess');

  if (!isOpen) return null;

  // Handle toggle selection in demo feed
  const handleToggleFeedItem = (id) => {
    setSelectedFeedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleToggleSelectAll = () => {
    if (selectedFeedIds.length === SAMPLE_GPAY_FEED.length) {
      setSelectedFeedIds([]);
    } else {
      setSelectedFeedIds(SAMPLE_GPAY_FEED.map((i) => i.id));
    }
  };

  // Import from demo feed
  const handleImportFeed = () => {
    const itemsToImport = SAMPLE_GPAY_FEED.filter((i) =>
      selectedFeedIds.includes(i.id)
    ).map((item) => ({
      id: `exp-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      title: item.title,
      amount: item.amount,
      category: item.category,
      date: item.date,
      notes: `Imported via Google Pay (${item.merchantVpa})`
    }));

    if (itemsToImport.length > 0) {
      onImportExpenses(itemsToImport);
      try {
        confetti({
          particleCount: 70,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch {}
      onClose();
    }
  };

  // Handle parsing text
  const handleTextChange = (text) => {
    setPastedText(text);
    if (!text.trim()) {
      setParsedExpense(null);
      return;
    }
    const result = parseUpiReceiptText(text);
    setParsedExpense(result);
    if (result?.category) {
      setSelectedParsedCategory(result.category);
    }
  };

  // Handle sample template paste
  const handleApplyTemplate = (tmplText) => {
    handleTextChange(tmplText);
  };

  // Import parsed expense
  const handleImportParsed = () => {
    if (!parsedExpense || parsedExpense.amount <= 0) return;

    onImportExpenses([
      {
        id: `exp-${Date.now()}`,
        title: parsedExpense.title || 'Google Pay UPI Expense',
        amount: parsedExpense.amount,
        category: selectedParsedCategory,
        date: parsedExpense.date || getTodayDateString(),
        notes: `Imported from Google Pay UPI text receipt`
      }
    ]);

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch {}

    setPastedText('');
    setParsedExpense(null);
    onClose();
  };

  const totalDemoSelected = SAMPLE_GPAY_FEED.filter((i) =>
    selectedFeedIds.includes(i.id)
  ).reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl max-w-xl w-full p-5 sm:p-7 shadow-2xl border border-slate-100 relative max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header with Google Pay & UPI branding */}
        <div className="flex items-center gap-3 mb-5 pr-8">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-md flex-shrink-0 relative overflow-hidden">
            {/* Google colored bar */}
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-500 via-red-500 via-yellow-400 to-green-500" />
            <span className="font-extrabold text-sm tracking-tighter">
              G<span className="text-blue-400">P</span><span className="text-red-400">a</span><span className="text-yellow-400">y</span>
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                Import from Google Pay
              </h2>
              <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                UPI Live Sync
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Auto-fetch campus UPI transactions or paste SMS confirmations
            </p>
          </div>
        </div>

        {/* Tabs: Demo Feed vs Paste SMS */}
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-2xl mb-4">
          <button
            onClick={() => setActiveTab('demo')}
            className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'demo'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            <span>Sample GPay Sync (1-Click Demo)</span>
          </button>

          <button
            onClick={() => setActiveTab('paste')}
            className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'paste'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-indigo-500" />
            <span>Paste GPay / UPI Receipt Text</span>
          </button>
        </div>

        {/* Tab 1: Demo Feed */}
        {activeTab === 'demo' && (
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2 px-1">
              <span className="font-semibold">
                Recent Google Pay UPI Payments ({selectedFeedIds.length} of {SAMPLE_GPAY_FEED.length} selected)
              </span>
              <button
                type="button"
                onClick={handleToggleSelectAll}
                className="text-indigo-600 hover:text-indigo-800 font-bold hover:underline"
              >
                {selectedFeedIds.length === SAMPLE_GPAY_FEED.length ? 'Deselect All' : 'Select All'}
              </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-1 max-h-[290px]">
              {SAMPLE_GPAY_FEED.map((item) => {
                const isSelected = selectedFeedIds.includes(item.id);
                const meta = getCategoryMeta(item.category);

                return (
                  <div
                    key={item.id}
                    onClick={() => handleToggleFeedItem(item.id)}
                    className={`p-3 rounded-2xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-50/50 shadow-xs'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="text-slate-600 flex-shrink-0">
                        {isSelected ? (
                          <CheckSquare className="w-4 h-4 text-indigo-600" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-400" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">
                          {item.title}
                        </p>
                        <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-0.5">
                          <span className={`inline-flex items-center px-1.5 py-0.2 rounded-md font-bold ${meta.badgeClass}`}>
                            {meta.emoji} {meta.name}
                          </span>
                          <span>{item.time}</span>
                          <span className="hidden sm:inline font-mono">{item.merchantVpa}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <p className="text-xs font-bold font-mono-numbers text-slate-900">
                        {formatINR(item.amount)}
                      </p>
                      <span className="text-[10px] text-emerald-600 font-semibold">
                        UPI Success
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer action */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
              <div>
                <span className="text-[11px] text-slate-400 block">Total Selected:</span>
                <span className="text-base font-extrabold text-slate-900 font-mono-numbers">
                  {formatINR(totalDemoSelected)}
                </span>
              </div>

              <button
                type="button"
                disabled={selectedFeedIds.length === 0}
                onClick={handleImportFeed}
                className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 disabled:opacity-50 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span>Import {selectedFeedIds.length} Transactions</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Paste SMS */}
        {activeTab === 'paste' && (
          <div className="flex-1 flex flex-col min-h-0 overflow-y-auto">
            {/* Quick sample buttons */}
            <div className="mb-2.5">
              <span className="text-[11px] font-bold text-slate-500 mb-1.5 block">
                Click to try sample Google Pay confirmation messages:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {SAMPLE_RECEIPT_TEMPLATES.map((tmpl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleApplyTemplate(tmpl.text)}
                    className="text-[11px] px-2.5 py-1 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 font-medium rounded-lg border border-slate-200 transition-colors flex items-center gap-1"
                  >
                    <span>{tmpl.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Textarea */}
            <div className="relative mb-3">
              <textarea
                rows={3}
                value={pastedText}
                onChange={(e) => handleTextChange(e.target.value)}
                placeholder="Paste SMS here, e.g.: Paid ₹150 to Sharma Canteen via Google Pay UPI..."
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all font-mono"
              />
            </div>

            {/* Parsed Preview Card */}
            {parsedExpense && parsedExpense.amount > 0 ? (
              <div className="p-3.5 bg-indigo-50/60 rounded-2xl border border-indigo-200/80 mb-3 animate-in fade-in duration-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Auto-Parsed Expense Details
                  </span>
                  <span className="text-xs font-extrabold text-indigo-900 font-mono-numbers">
                    {formatINR(parsedExpense.amount)}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-bold block">
                      Title / Merchant:
                    </span>
                    <span className="font-semibold text-slate-900">
                      {parsedExpense.title}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">
                      Auto-Detected Category:
                    </span>
                    <select
                      value={selectedParsedCategory}
                      onChange={(e) => setSelectedParsedCategory(e.target.value)}
                      className="w-full px-2 py-1 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.emoji} {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleImportParsed}
                  className="mt-3 w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Add Parsed Expense to Budget ({formatINR(parsedExpense.amount)})</span>
                </button>
              </div>
            ) : pastedText.trim() ? (
              <div className="p-3 bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-xl mb-3">
                Could not find an amount in this text. Try a format like "Paid ₹150 to Sharma Canteen".
              </div>
            ) : null}

            {/* Note */}
            <div className="text-[11px] text-slate-400 bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
              <span className="font-semibold text-slate-600">Privacy Guarantee:</span> SMS text is processed entirely within your local browser. No data is sent to any external server.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
