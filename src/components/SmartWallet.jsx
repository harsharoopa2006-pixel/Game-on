import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { formatINR } from '../utils/formatters';
import { 
  Wallet, 
  QrCode, 
  ArrowDownLeft, 
  Plus, 
  CheckCircle, 
  Sparkles, 
  Split, 
  Sliders, 
  Trash2,
  Copy,
  Check,
  Zap,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function SmartWallet({
  walletData,
  onUpdateWallet,
  onLogExpenseFromSection,
  isGirlTheme
}) {
  const { balance = 0, sections = [] } = walletData;

  const [inputAmount, setInputAmount] = useState('');
  const [allocationMode, setAllocationMode] = useState('rule'); // 'rule' | 'custom' | 'manual'
  const [customAllocations, setCustomAllocations] = useState({});
  const [showQrModal, setShowQrModal] = useState(false);
  const [qrAmount, setQrAmount] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [newSectionName, setNewSectionName] = useState('');
  const [newSectionEmoji, setNewSectionEmoji] = useState('📁');
  const [isAddingSection, setIsAddingSection] = useState(false);

  // Spend from section modal state
  const [spendModalSection, setSpendModalSection] = useState(null);
  const [spendAmount, setSpendAmount] = useState('');
  const [spendNote, setSpendNote] = useState('');

  // Total allocated across sections
  const totalInSections = sections.reduce((sum, s) => sum + (s.allocated || 0), 0);

  // Add Money Handler with categorization
  const handleAddMoney = (e) => {
    e.preventDefault();
    const amount = parseFloat(inputAmount);
    if (isNaN(amount) || amount <= 0) return;

    let updatedSections = [...sections];

    if (allocationMode === 'rule' && sections.length > 0) {
      // Divide by target percentages if defined, or distribute proportionally
      const totalWeight = sections.reduce((sum, s) => sum + (s.targetPct || 10), 0);
      updatedSections = sections.map((s) => {
        const share = Math.round((amount * (s.targetPct || 10)) / totalWeight);
        return {
          ...s,
          allocated: (s.allocated || 0) + share
        };
      });
    } else if (allocationMode === 'custom') {
      // Allocate according to typed custom breakdown
      let remaining = amount;
      updatedSections = sections.map((s) => {
        const assigned = parseFloat(customAllocations[s.id]) || 0;
        return {
          ...s,
          allocated: (s.allocated || 0) + assigned
        };
      });
    } else {
      // Manual / unassigned into first section or default
      if (updatedSections.length > 0) {
        updatedSections[0].allocated = (updatedSections[0].allocated || 0) + amount;
      }
    }

    onUpdateWallet({
      balance: balance + amount,
      sections: updatedSections
    });

    setInputAmount('');
    setCustomAllocations({});
    try {
      confetti({ particleCount: 45, spread: 50, origin: { y: 0.7 } });
    } catch {}
  };

  // Add custom user-defined section
  const handleCreateSection = (e) => {
    e.preventDefault();
    if (!newSectionName.trim()) return;

    const newSec = {
      id: `sec-${Date.now()}`,
      name: newSectionName.trim(),
      emoji: newSectionEmoji || '📁',
      allocated: 0,
      targetPct: 15,
      color: '#6366f1'
    };

    onUpdateWallet({
      balance,
      sections: [...sections, newSec]
    });

    setNewSectionName('');
    setIsAddingSection(false);
  };

  // Delete a section
  const handleDeleteSection = (id) => {
    const sec = sections.find((s) => s.id === id);
    const amountToFree = sec ? sec.allocated : 0;
    onUpdateWallet({
      balance: Math.max(0, balance - amountToFree),
      sections: sections.filter((s) => s.id !== id)
    });
  };

  // Spend from Section
  const handleSpendFromSection = (e) => {
    e.preventDefault();
    if (!spendModalSection) return;
    const amount = parseFloat(spendAmount);
    if (isNaN(amount) || amount <= 0) return;

    const updatedSections = sections.map((s) => {
      if (s.id === spendModalSection.id) {
        return {
          ...s,
          allocated: Math.max(0, (s.allocated || 0) - amount)
        };
      }
      return s;
    });

    onUpdateWallet({
      balance: Math.max(0, balance - amount),
      sections: updatedSections
    });

    // Also notify parent to optionally record as an expense
    if (onLogExpenseFromSection) {
      onLogExpenseFromSection({
        sectionName: spendModalSection.name,
        amount,
        note: spendNote
      });
    }

    setSpendModalSection(null);
    setSpendAmount('');
    setSpendNote('');
  };

  const dummyUpiId = 'studentwallet@okhdfcbank';
  const qrString = `upi://pay?pa=${dummyUpiId}&pn=Student%20Wallet&am=${qrAmount || '1000'}&cu=INR&tn=Student%20Pocket%20Money`;

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200/80 mb-6">
      {/* Spend Modal */}
      {spendModalSection && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-100">
            <h3 className="text-base font-extrabold text-slate-900 mb-1 flex items-center gap-2">
              <span>{spendModalSection.emoji}</span>
              <span>Spend from {spendModalSection.name}</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Current Allocated Balance: <span className="font-bold text-slate-800">{formatINR(spendModalSection.allocated || 0)}</span>
            </p>

            <form onSubmit={handleSpendFromSection} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Amount to Deduct (₹)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                  <input
                    type="number"
                    required
                    min="1"
                    max={spendModalSection.allocated || 999999}
                    value={spendAmount}
                    onChange={(e) => setSpendAmount(e.target.value)}
                    placeholder="e.g. 200"
                    className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold font-mono-numbers text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Optional Note / Reason
                </label>
                <input
                  type="text"
                  value={spendNote}
                  onChange={(e) => setSpendNote(e.target.value)}
                  placeholder="e.g. Canteen lunch, Rapido bike ride..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors"
                >
                  Confirm & Deduct
                </button>
                <button
                  type="button"
                  onClick={() => setSpendModalSection(null)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* UPI QR Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-100 text-center">
            <div className="inline-flex p-3 rounded-2xl bg-indigo-50 text-indigo-600 mb-3">
              <QrCode className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 mb-1">
              Scan UPI QR to Add Money
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Parents or guardians can scan using Google Pay, PhonePe, Paytm or BHIM to fund your monthly wallet.
            </p>

            <div className="mb-4">
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Enter Amount to Request (₹)
              </label>
              <div className="relative max-w-[180px] mx-auto">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                <input
                  type="number"
                  value={qrAmount}
                  onChange={(e) => setQrAmount(e.target.value)}
                  placeholder="2000"
                  className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl font-bold font-mono-numbers text-center text-sm"
                />
              </div>
            </div>

            {/* QR Code Container */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 inline-block mb-4 shadow-inner">
              <QRCodeSVG
                value={qrString}
                size={180}
                level="M"
                includeMargin={false}
              />
            </div>

            <div className="bg-indigo-50/80 border border-indigo-100 rounded-xl p-2.5 mb-4 text-xs text-indigo-900 flex items-center justify-between">
              <span className="font-mono text-[11px] truncate">{dummyUpiId}</span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(dummyUpiId);
                  setCopiedUpi(true);
                  setTimeout(() => setCopiedUpi(false), 2000);
                }}
                className="text-[11px] font-bold text-indigo-600 flex items-center gap-1 hover:underline ml-2 flex-shrink-0"
              >
                {copiedUpi ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedUpi ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const amt = parseFloat(qrAmount) || 2000;
                  setInputAmount(amt.toString());
                  setShowQrModal(false);
                }}
                className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-colors"
              >
                Simulate Received ₹{qrAmount || '2,000'}
              </button>
              <button
                type="button"
                onClick={() => setShowQrModal(false)}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Wallet Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-md ${
              isGirlTheme
                ? 'bg-gradient-to-tr from-pink-600 to-rose-500 shadow-pink-500/20'
                : 'bg-gradient-to-tr from-blue-600 to-indigo-600 shadow-blue-500/20'
            }`}
          >
            <Wallet className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">
                Student Pocket Wallet & Smart Divider
              </h2>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                Live ₹
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Input allowance or money received, and the app automatically divides it into your customizable sections.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center">
          {/* Total Wallet Balance Badge */}
          <div className="bg-slate-900 text-white px-4 py-2 rounded-2xl flex items-center gap-3 shadow-sm">
            <span className="text-xs text-slate-300 font-medium">Wallet Balance:</span>
            <span className="text-lg font-extrabold font-mono-numbers text-emerald-400">
              {formatINR(balance)}
            </span>
          </div>

          {/* QR Button */}
          <button
            type="button"
            onClick={() => setShowQrModal(true)}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-2xl text-xs font-bold transition-colors border border-slate-200 shadow-2xs cursor-pointer"
            title="Show UPI QR Code"
          >
            <QrCode className="w-4 h-4 text-indigo-600" />
            <span className="hidden sm:inline">Receive via QR</span>
            <span className="sm:hidden">QR</span>
          </button>
        </div>
      </div>

      {/* Typing Bar: Add Money with Category Breakdown */}
      <div className="bg-gradient-to-r from-slate-50 to-indigo-50/40 p-4 sm:p-5 rounded-2xl border border-indigo-100/80 mb-6">
        <form onSubmit={handleAddMoney} className="space-y-3.5">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" /> Add Money to Wallet (User Input Typing Bar)
              </span>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Type the amount you received (e.g. ₹5,000 from parents) and choose how to distribute it.
              </p>
            </div>

            {/* Mode selection */}
            <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200 self-start sm:self-center">
              <button
                type="button"
                onClick={() => setAllocationMode('rule')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  allocationMode === 'rule'
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
                title="Smart auto-divide based on student percentage blueprint"
              >
                ⚡ Auto-Split
              </button>
              <button
                type="button"
                onClick={() => setAllocationMode('custom')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  allocationMode === 'custom'
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
                title="Type specific amount for each section (e.g. 2k for food)"
              >
                🎯 Custom Typing
              </button>
            </div>
          </div>

          {/* Typing Input Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-extrabold text-base">
                ₹
              </span>
              <input
                type="number"
                required
                min="10"
                step="any"
                value={inputAmount}
                onChange={(e) => setInputAmount(e.target.value)}
                placeholder="Type amount to add (e.g. 5000, 2000, 10000)..."
                className="w-full pl-9 pr-4 py-2.5 bg-white border-2 border-indigo-200 focus:border-indigo-600 rounded-xl font-bold font-mono-numbers text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 shadow-xs"
              />
            </div>

            <button
              type="submit"
              className={`px-6 py-2.5 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer ${
                isGirlTheme
                  ? 'bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700'
              }`}
            >
              <Plus className="w-4 h-4" />
              <span>Add & Categorize</span>
            </button>
          </div>

          {/* If Custom Allocation mode is active, show typing slots per section */}
          {allocationMode === 'custom' && (
            <div className="pt-2 border-t border-indigo-100/80">
              <p className="text-xs font-bold text-indigo-950 mb-2">
                Specify exact amounts for sections (e.g. 2000 for Food & Drinks, 1500 for Hostel):
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                {sections.map((sec) => (
                  <div key={sec.id} className="bg-white p-2 rounded-xl border border-slate-200">
                    <span className="text-[11px] font-bold text-slate-700 block truncate mb-1">
                      {sec.emoji} {sec.name}
                    </span>
                    <div className="relative">
                      <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">₹</span>
                      <input
                        type="number"
                        min="0"
                        placeholder="0"
                        value={customAllocations[sec.id] || ''}
                        onChange={(e) =>
                          setCustomAllocations({
                            ...customAllocations,
                            [sec.id]: e.target.value
                          })
                        }
                        className="w-full pl-6 pr-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold font-mono-numbers text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </form>
      </div>

      {/* Sections Management Grid */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
              <span>🗂️ Categorized Wallet Sections</span>
              <span className="text-xs font-normal text-slate-500">
                ({sections.length} sections)
              </span>
            </h3>
            <p className="text-xs text-slate-500">
              Money is segregated here according to your inputs. You can add custom sections or spend directly from them.
            </p>
          </div>

          {/* Add Section Button */}
          {!isAddingSection ? (
            <button
              type="button"
              onClick={() => setIsAddingSection(true)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-xl border border-indigo-200 transition-colors self-start sm:self-auto cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create New Section</span>
            </button>
          ) : (
            <form onSubmit={handleCreateSection} className="flex items-center gap-1.5">
              <input
                type="text"
                required
                value={newSectionName}
                onChange={(e) => setNewSectionName(e.target.value)}
                placeholder="Section name (e.g. Gym, Library)..."
                className="px-2.5 py-1 text-xs border border-indigo-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300 w-44"
              />
              <button
                type="submit"
                className="px-2.5 py-1 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700"
              >
                Add
              </button>
              <button
                type="button"
                onClick={() => setIsAddingSection(false)}
                className="px-2 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs hover:bg-slate-200"
              >
                Cancel
              </button>
            </form>
          )}
        </div>

        {/* Section Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {sections.map((section) => {
            const pctOfWallet = balance > 0 ? ((section.allocated || 0) / balance) * 100 : 0;

            return (
              <div
                key={section.id}
                className="bg-slate-50/70 hover:bg-slate-50 border border-slate-200/90 rounded-2xl p-4 flex flex-col justify-between transition-all group hover:shadow-xs relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-xl flex-shrink-0">{section.emoji}</span>
                      <h4 className="text-xs font-bold text-slate-800 truncate" title={section.name}>
                        {section.name}
                      </h4>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteSection(section.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-rose-600 transition-opacity"
                      title="Delete section"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Allocated amount */}
                  <div className="text-xl font-black font-mono-numbers text-slate-900 mt-1">
                    {formatINR(section.allocated || 0)}
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-200/60 flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-slate-500">
                    {Math.round(pctOfWallet)}% of wallet
                  </span>

                  <button
                    type="button"
                    onClick={() => setSpendModalSection(section)}
                    className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 bg-white hover:bg-indigo-50 px-2 py-1 rounded-lg border border-slate-200 hover:border-indigo-200 transition-colors shadow-2xs flex items-center gap-1 cursor-pointer"
                  >
                    <span>Spend</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
