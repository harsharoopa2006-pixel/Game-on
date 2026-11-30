import React, { useState } from 'react';
import DonutChart from './DonutChart';
import { formatINR } from '../utils/formatters';
import { PieChart, BarChart3, Info } from 'lucide-react';

export default function CategoryBreakdown({
  role,
  categoryTotals,
  totalSpent,
  budget,
  isGirlTheme
}) {
  const [chartMode, setChartMode] = useState('both'); // 'donut' | 'bar' | 'both'

  // Sort categories by highest spend
  const sortedCategories = [...categoryTotals].sort((a, b) => b.total - a.total);
  const maxCategorySpend = Math.max(...categoryTotals.map((c) => c.total), 1);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div
            className={`p-2 rounded-xl ${
              isGirlTheme ? 'bg-pink-50 text-pink-600' : 'bg-blue-50 text-blue-600'
            }`}
          >
            <PieChart className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Spending by Category</h2>
            <p className="text-xs text-slate-500">Visual share & category distribution</p>
          </div>
        </div>

        {totalSpent > 0 && (
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
            {categoryTotals.filter((c) => c.total > 0).length} of {categoryTotals.length} active
          </span>
        )}
      </div>

      {/* Donut Chart Component */}
      <div className="mb-6 pb-6 border-b border-slate-100">
        <DonutChart
          categoryTotals={categoryTotals}
          totalSpent={totalSpent}
          budget={budget}
        />
      </div>

      {/* Bar Chart / Itemized Category Progress Bars */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <BarChart3 className="w-3.5 h-3.5 text-indigo-500" /> Category Breakdown
          </h3>
          <span className="text-[11px] text-slate-400 font-medium">% of Total Spent</span>
        </div>

        <div className="space-y-3.5">
          {sortedCategories.map((cat) => {
            const percentageOfSpent = totalSpent > 0 ? (cat.total / totalSpent) * 100 : 0;
            const percentageOfBudget = budget > 0 ? (cat.total / budget) * 100 : 0;
            const barWidth = totalSpent > 0 ? (cat.total / maxCategorySpend) * 100 : 0;

            return (
              <div key={cat.id} className="group">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-base flex-shrink-0">{cat.emoji}</span>
                    <span className="font-semibold text-slate-800 truncate">{cat.name}</span>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="font-bold text-slate-900 font-mono-numbers">
                      {formatINR(cat.total)}
                    </span>
                    <span className="text-slate-400 font-mono-numbers text-[11px] min-w-[36px] text-right">
                      {Math.round(percentageOfSpent)}%
                    </span>
                  </div>
                </div>

                {/* Visual Bar representation */}
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500 ease-out"
                    style={{
                      width: `${Math.min(percentageOfSpent, 100)}%`,
                      backgroundColor: cat.color
                    }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1">
                  <span>
                    {cat.count} {cat.count === 1 ? 'transaction' : 'transactions'}
                  </span>
                  <span>{Math.round(percentageOfBudget)}% of monthly budget</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* College Smart Advice */}
      <div className="mt-6 p-3.5 bg-gradient-to-r from-indigo-50/70 via-purple-50/50 to-pink-50/60 rounded-xl border border-indigo-100/70 text-xs text-indigo-950 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-indigo-600 flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">Indian Student Finance Rule:</span> Aim to keep Fixed Needs (Hostel/PG, Mess & Commute) within 50%, Learning & Health at 25%, and Lifestyle (Outings/Self-Care/Gaming) under 25%.
        </div>
      </div>
    </div>
  );
}
