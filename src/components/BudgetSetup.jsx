import React, { useState } from 'react';
import { formatINR } from '../utils/formatters';
import { Sparkles, RotateCcw, Edit2, Check, IndianRupee, PiggyBank, RefreshCw } from 'lucide-react';

export default function BudgetSetup({
  budget,
  savingsGoal,
  onUpdateBudget,
  onUpdateSavingsGoal,
  onLoadSampleData,
  onResetAll,
  isGirlTheme
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempBudget, setTempBudget] = useState(budget);
  const [tempSavings, setTempSavings] = useState(savingsGoal);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleStartEditing = () => {
    setTempBudget(budget);
    setTempSavings(savingsGoal);
    setIsEditing(true);
  };

  const handleSave = (e) => {
    e?.preventDefault();
    const bVal = parseFloat(tempBudget);
    const sVal = parseFloat(tempSavings);
    if (!isNaN(bVal) && bVal > 0) {
      onUpdateBudget(bVal);
    }
    if (!isNaN(sVal) && sVal >= 0) {
      onUpdateSavingsGoal(sVal);
    }
    setIsEditing(false);
  };

  const handleBudgetPreset = (amount) => {
    onUpdateBudget(amount);
  };

  return (
    <div className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-slate-200/80 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        {/* Left: Monthly Budget & Savings Goal Display / Edit Form */}
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span
              className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border flex items-center gap-1.5 ${
                isGirlTheme
                  ? 'bg-pink-50 text-pink-700 border-pink-200'
                  : 'bg-blue-50 text-blue-700 border-blue-200'
              }`}
            >
              <IndianRupee className="w-3.5 h-3.5" /> Monthly Financial Blueprint
            </span>
            <span className="text-xs text-slate-400">• Current Month</span>
          </div>

          {isEditing ? (
            <form onSubmit={handleSave} className="mt-3 p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Total Monthly Budget */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Total Monthly Budget (₹) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                      ₹
                    </span>
                    <input
                      type="number"
                      min="500"
                      max="1000000"
                      step="500"
                      autoFocus
                      value={tempBudget}
                      onChange={(e) => setTempBudget(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 border-2 border-indigo-500 rounded-xl font-bold font-mono-numbers text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                      placeholder="18000"
                    />
                  </div>
                </div>

                {/* Optional Monthly Savings Goal */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Monthly Savings Goal (₹) (Optional)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                      ₹
                    </span>
                    <input
                      type="number"
                      min="0"
                      max="1000000"
                      step="500"
                      value={tempSavings}
                      onChange={(e) => setTempSavings(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 border-2 border-emerald-500 rounded-xl font-bold font-mono-numbers text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-300"
                      placeholder="3000"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  <Check className="w-4 h-4" /> Save Budget Plan
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-3.5 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-bold transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div>
              <div className="flex flex-wrap items-baseline gap-4 mt-2">
                {/* Total Budget display */}
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                    Monthly Budget
                  </span>
                  <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-mono-numbers tracking-tight">
                    {formatINR(budget)}
                  </div>
                </div>

                {/* Savings Goal display */}
                <div className="border-l border-slate-200 pl-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 block mb-0.5 flex items-center gap-1">
                    <PiggyBank className="w-3.5 h-3.5" /> Target Savings
                  </span>
                  <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 font-mono-numbers">
                    {formatINR(savingsGoal)}
                  </div>
                </div>

                <button
                  onClick={handleStartEditing}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-2 rounded-xl transition-colors border border-indigo-200 shadow-2xs self-center"
                  title="Edit Total Monthly Budget & Savings Goal"
                >
                  <Edit2 className="w-3.5 h-3.5" /> Edit Budget & Savings
                </button>
              </div>

              {/* Quick Presets */}
              <div className="flex flex-wrap items-center gap-1.5 mt-3">
                <span className="text-[11px] text-slate-400 font-medium mr-1">Quick Budget Presets:</span>
                {[10000, 15000, 18000, 22000, 25000].map((amt) => (
                  <button
                    key={amt}
                    onClick={() => handleBudgetPreset(amt)}
                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-lg border transition-all ${
                      budget === amt
                        ? isGirlTheme
                          ? 'bg-pink-600 text-white border-pink-600'
                          : 'bg-blue-600 text-white border-blue-600'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {formatINR(amt)}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Actions (Load Sample Student Data & Reset) */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100 flex-shrink-0">
          <button
            onClick={onLoadSampleData}
            className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 text-white font-bold text-xs sm:text-sm rounded-xl shadow-sm transition-all group ${
              isGirlTheme
                ? 'bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 shadow-pink-500/20'
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-blue-500/20'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-300 group-hover:rotate-12 transition-transform" />
            <span>Load Sample Expenses</span>
          </button>

          {showResetConfirm ? (
            <div className="flex items-center gap-1.5 bg-rose-50 border border-rose-200 p-1.5 rounded-xl">
              <span className="text-xs font-semibold text-rose-800 px-1">Clear sample data?</span>
              <button
                onClick={() => {
                  onResetAll();
                  setShowResetConfirm(false);
                }}
                className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold transition-colors"
              >
                Yes
              </button>
              <button
                onClick={() => setShowResetConfirm(false)}
                className="px-2 py-1 bg-white text-slate-600 rounded-lg text-xs font-semibold hover:bg-slate-100 transition-colors"
              >
                No
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowResetConfirm(true)}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-slate-50 hover:bg-rose-50 text-slate-600 hover:text-rose-600 border border-slate-200 hover:border-rose-200 font-semibold text-xs sm:text-sm rounded-xl transition-all"
              title="Reset / Clear Sample Data"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset / Clear Sample Data</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
