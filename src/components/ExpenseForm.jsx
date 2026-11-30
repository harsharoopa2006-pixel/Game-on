import React, { useState, useEffect } from 'react';
import { getCategoriesForRole } from '../constants/categories';
import { getTodayDateString } from '../utils/formatters';
import { PlusCircle, Calendar, Sparkles, Check, IndianRupee, Tag, FileText } from 'lucide-react';

export default function ExpenseForm({ role, onAddExpense, isGirlTheme }) {
  const categories = getCategoriesForRole(role);

  const [selectedCatId, setSelectedCatId] = useState(categories[0]?.id || 'accommodation');
  const [selectedSubItem, setSelectedSubItem] = useState(categories[0]?.subItems[0] || '');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(getTodayDateString());
  const [note, setNote] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  // Update selected sub-item when category changes
  useEffect(() => {
    const cat = categories.find((c) => c.id === selectedCatId);
    if (cat && cat.subItems.length > 0) {
      setSelectedSubItem(cat.subItems[0]);
    }
  }, [selectedCatId, categories]);

  const currentCategory = categories.find((c) => c.id === selectedCatId) || categories[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setError('Please enter a valid amount in ₹ (e.g. 250)');
      return;
    }

    onAddExpense({
      id: `exp-${Date.now()}`,
      categoryId: currentCategory.id,
      categoryName: currentCategory.name,
      subItem: selectedSubItem || currentCategory.subItems[0] || 'General',
      amount: numAmount,
      date: date || getTodayDateString(),
      note: note.trim()
    });

    setAmount('');
    setNote('');
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 2200);
  };

  const handleQuickPreset = (presetSubItem, presetCatId, presetAmount) => {
    setSelectedCatId(presetCatId);
    setSelectedSubItem(presetSubItem);
    setAmount(presetAmount.toString());
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80 mb-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div
            className={`p-2 rounded-xl ${
              isGirlTheme ? 'bg-pink-50 text-pink-600' : 'bg-blue-50 text-blue-600'
            }`}
          >
            <PlusCircle className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Add New Expense</h2>
            <p className="text-xs text-slate-500">
              Categorized for {role === 'girl' ? 'Girl Division (Self-Care & PG)' : 'Boy Division (Gaming & Fitness)'}
            </p>
          </div>
        </div>

        {/* Success message */}
        {isSuccess && (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full border border-emerald-200 animate-in fade-in zoom-in-95 duration-200">
            <Check className="w-3.5 h-3.5" /> Logged Successfully!
          </span>
        )}
      </div>

      {error && (
        <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold rounded-xl">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* Category Dropdown */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 flex items-center gap-1">
              <Tag className="w-3.5 h-3.5" /> Category *
            </label>
            <select
              value={selectedCatId}
              onChange={(e) => setSelectedCatId(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.emoji} {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Sub-item Dropdown */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 flex items-center gap-1">
              <span>🎯 Sub-item *</span>
            </label>
            <select
              value={selectedSubItem}
              onChange={(e) => setSelectedSubItem(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 cursor-pointer"
            >
              {currentCategory?.subItems?.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Amount (₹) */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 flex items-center gap-1">
              <IndianRupee className="w-3.5 h-3.5" /> Amount (₹) *
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                ₹
              </span>
              <input
                type="number"
                required
                min="1"
                step="any"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="250"
                className="w-full pl-8 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold font-mono-numbers text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
              />
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> Date *
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Optional Note & Submit Row */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
          <div className="flex-1 relative">
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Optional Note: e.g. With hostel friends, Nykaa order, Uber to station..."
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600"
            />
          </div>

          <button
            type="submit"
            className={`inline-flex items-center justify-center gap-1.5 px-6 py-2.5 text-white font-bold text-xs sm:text-sm rounded-xl shadow-sm transition-all cursor-pointer whitespace-nowrap ${
              isGirlTheme
                ? 'bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 shadow-pink-500/20'
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-blue-500/20'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add Expense</span>
          </button>
        </div>
      </form>

      {/* Division-specific quick presets */}
      <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1 mr-1">
          <Sparkles className="w-3 h-3 text-amber-500" /> Quick Add:
        </span>
        {role === 'girl' ? (
          <>
            <button
              type="button"
              onClick={() => handleQuickPreset('Sanitary Products', 'health_wellness', 350)}
              className="text-[11px] font-medium text-slate-700 bg-pink-50 hover:bg-pink-100 border border-pink-200 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
            >
              🌸 Sanitary Products ₹350
            </button>
            <button
              type="button"
              onClick={() => handleQuickPreset('Skincare', 'personal_spending', 650)}
              className="text-[11px] font-medium text-slate-700 bg-pink-50 hover:bg-pink-100 border border-pink-200 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
            >
              💄 Skincare ₹650
            </button>
            <button
              type="button"
              onClick={() => handleQuickPreset('Cafe Hangouts', 'outings_social', 280)}
              className="text-[11px] font-medium text-slate-700 bg-pink-50 hover:bg-pink-100 border border-pink-200 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
            >
              ☕ Cafe Hangouts ₹280
            </button>
            <button
              type="button"
              onClick={() => handleQuickPreset('Metro', 'transportation', 60)}
              className="text-[11px] font-medium text-slate-700 bg-pink-50 hover:bg-pink-100 border border-pink-200 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
            >
              🚇 Metro ₹60
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => handleQuickPreset('Gym/Fitness', 'health_wellness', 1200)}
              className="text-[11px] font-medium text-slate-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
            >
              💪 Gym/Fitness ₹1200
            </button>
            <button
              type="button"
              onClick={() => handleQuickPreset('Online Games', 'personal_spending', 499)}
              className="text-[11px] font-medium text-slate-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
            >
              🎮 Online Games ₹499
            </button>
            <button
              type="button"
              onClick={() => handleQuickPreset('Mess/Tiffin', 'food_drinks', 150)}
              className="text-[11px] font-medium text-slate-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
            >
              🍛 Mess/Tiffin ₹150
            </button>
            <button
              type="button"
              onClick={() => handleQuickPreset('Rapido', 'transportation', 75)}
              className="text-[11px] font-medium text-slate-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
            >
              🛵 Rapido ₹75
            </button>
          </>
        )}
      </div>
    </div>
  );
}
