import React, { useState } from 'react';
import { formatINR, formatDate } from '../utils/formatters';
import { getCategoriesForRole } from '../constants/categories';
import { 
  Trash2, 
  Search, 
  Receipt, 
  Calendar,
  Edit2,
  Check,
  X,
  FileText
} from 'lucide-react';

export default function ExpenseList({
  role,
  expenses,
  onDeleteExpense,
  onEditExpense,
  isGirlTheme
}) {
  const categories = getCategoriesForRole(role);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'oldest' | 'highest' | 'lowest'

  // State for inline edit
  const [editingId, setEditingId] = useState(null);
  const [editAmount, setEditAmount] = useState('');
  const [editSubItem, setEditSubItem] = useState('');
  const [editNote, setEditNote] = useState('');

  const startEdit = (expense) => {
    setEditingId(expense.id);
    setEditAmount(expense.amount.toString());
    setEditSubItem(expense.subItem);
    setEditNote(expense.note || '');
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const saveEdit = (id) => {
    const num = parseFloat(editAmount);
    if (!isNaN(num) && num > 0) {
      onEditExpense(id, {
        amount: num,
        subItem: editSubItem,
        note: editNote.trim()
      });
    }
    setEditingId(null);
  };

  // Filter and sort
  const filteredExpenses = expenses
    .filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.categoryId === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.categoryName.toLowerCase().includes(q) ||
        item.subItem.toLowerCase().includes(q) ||
        (item.note && item.note.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'oldest') return new Date(a.date) - new Date(b.date);
      if (sortBy === 'highest') return b.amount - a.amount;
      if (sortBy === 'lowest') return a.amount - b.amount;
      return 0;
    });

  const filteredTotal = filteredExpenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2.5">
          <div
            className={`p-2 rounded-xl ${
              isGirlTheme ? 'bg-pink-50 text-pink-600' : 'bg-blue-50 text-blue-600'
            }`}
          >
            <Receipt className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Recent Itemized Expenses</h2>
            <p className="text-xs text-slate-500">
              Showing {filteredExpenses.length} of {expenses.length} records • Total:{' '}
              <span className="font-bold text-slate-900 font-mono-numbers">{formatINR(filteredTotal)}</span>
            </p>
          </div>
        </div>

        {/* Search & Sort Controls */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:flex-initial">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search expenses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 w-full sm:w-44"
            />
          </div>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest">Highest Amount</option>
              <option value="lowest">Lowest Amount</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-4 scrollbar-none">
        <button
          type="button"
          onClick={() => setSelectedCategory('All')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            selectedCategory === 'All'
              ? isGirlTheme
                ? 'bg-pink-600 text-white shadow-xs'
                : 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          All ({expenses.length})
        </button>

        {categories.map((cat) => {
          const count = expenses.filter((e) => e.categoryId === cat.id).length;
          const isSelected = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                isSelected
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-900 font-bold shadow-xs'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <span>{cat.emoji}</span>
              <span>{cat.name}</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-black/5">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Item List */}
      {filteredExpenses.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center bg-slate-50/60 rounded-xl border border-dashed border-slate-200">
          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-xl mb-3 text-slate-400">
            🔍
          </div>
          <p className="text-sm font-semibold text-slate-700">No matching expenses found</p>
          <p className="text-xs text-slate-400 mt-1 max-w-xs">
            {expenses.length === 0
              ? 'Click "Load Sample Expenses" or use the Add Expense form above'
              : 'Try clearing your filters or changing search keywords'}
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {filteredExpenses.map((expense) => {
            const isEditing = editingId === expense.id;
            const categoryObj = categories.find((c) => c.id === expense.categoryId);

            return (
              <div
                key={expense.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group hover:bg-slate-50/80 px-2 rounded-xl transition-colors"
              >
                {/* Left: Category Icon + Sub-item Title + Category Badge + Date + Note */}
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 shadow-xs border mt-0.5 sm:mt-0"
                    style={{
                      backgroundColor: `${categoryObj?.color || '#6366f1'}15`,
                      borderColor: `${categoryObj?.color || '#6366f1'}30`
                    }}
                  >
                    {categoryObj?.emoji || '📌'}
                  </div>

                  <div className="min-w-0 flex-1">
                    {isEditing ? (
                      <div className="space-y-1.5 py-1">
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={editSubItem}
                            onChange={(e) => setEditSubItem(e.target.value)}
                            placeholder="Sub-item name"
                            className="px-2.5 py-1 text-xs border border-indigo-300 rounded-lg font-semibold w-40"
                          />
                          <input
                            type="number"
                            value={editAmount}
                            onChange={(e) => setEditAmount(e.target.value)}
                            placeholder="Amount ₹"
                            className="px-2.5 py-1 text-xs border border-indigo-300 rounded-lg font-bold font-mono-numbers w-24"
                          />
                        </div>
                        <input
                          type="text"
                          value={editNote}
                          onChange={(e) => setEditNote(e.target.value)}
                          placeholder="Edit note..."
                          className="px-2.5 py-1 text-xs border border-slate-300 rounded-lg w-full text-slate-700"
                        />
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="text-sm font-bold text-slate-900">
                            {expense.subItem}
                          </p>
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                            {expense.categoryName}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5 flex-wrap">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> {formatDate(expense.date)}
                          </span>
                          {expense.note && (
                            <span className="text-slate-600 bg-slate-100/70 px-2 py-0.5 rounded text-[11px] truncate max-w-xs">
                              💬 {expense.note}
                            </span>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Right: Amount & Action Buttons (Edit / Delete) */}
                <div className="flex items-center justify-between sm:justify-end gap-3 self-end sm:self-center">
                  {!isEditing && (
                    <div className="text-right">
                      <p className="text-base font-extrabold font-mono-numbers text-slate-900">
                        {formatINR(expense.amount)}
                      </p>
                    </div>
                  )}

                  {isEditing ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => saveEdit(expense.id)}
                        className="p-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                        title="Save changes"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={cancelEdit}
                        className="p-1.5 bg-slate-200 text-slate-600 rounded-lg hover:bg-slate-300 transition-colors"
                        title="Cancel edit"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => startEdit(expense)}
                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                        title="Edit expense"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteExpense(expense.id)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                        title={`Delete ${expense.subItem}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
