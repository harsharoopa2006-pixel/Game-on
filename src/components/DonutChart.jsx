import React, { useState } from 'react';
import { formatINR } from '../utils/formatters';

export default function DonutChart({ categoryTotals, totalSpent, budget }) {
  const [hoveredCategory, setHoveredCategory] = useState(null);

  // Filter categories that have spending > 0
  const activeCategories = categoryTotals.filter(c => c.total > 0);

  if (activeCategories.length === 0 || totalSpent === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center text-slate-400 bg-slate-50/70 rounded-2xl border border-dashed border-slate-200 min-h-[260px]">
        <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-2xl mb-3 shadow-inner">
          📊
        </div>
        <p className="text-sm font-medium text-slate-600">No expenses recorded yet</p>
        <p className="text-xs text-slate-400 mt-1 max-w-[200px]">Add your first expense or click "Load Sample Data" to see your spending visualised</p>
      </div>
    );
  }

  // SVG Donut calculation
  const size = 220;
  const strokeWidth = 28;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  let accumulatedPercent = 0;

  const activeHover = hoveredCategory 
    ? activeCategories.find(c => c.id === hoveredCategory)
    : null;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-[220px] h-[220px]">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="transform -rotate-90 origin-center"
        >
          {/* Base Track */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="transparent"
            stroke="#f1f5f9"
            strokeWidth={strokeWidth}
          />

          {/* Slices */}
          {activeCategories.map((cat) => {
            const percent = cat.total / totalSpent;
            const strokeDasharray = `${percent * circumference} ${circumference}`;
            const strokeDashoffset = -accumulatedPercent * circumference;
            accumulatedPercent += percent;

            const isHovered = hoveredCategory === cat.id;

            return (
              <circle
                key={cat.id}
                cx={center}
                cy={center}
                r={radius}
                fill="transparent"
                stroke={cat.color}
                strokeWidth={isHovered ? strokeWidth + 4 : strokeWidth}
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="butt"
                className="transition-all duration-300 cursor-pointer hover:opacity-90"
                style={{
                  filter: isHovered ? 'drop-shadow(0 2px 8px rgba(0,0,0,0.25))' : 'none'
                }}
                onMouseEnter={() => setHoveredCategory(cat.id)}
                onMouseLeave={() => setHoveredCategory(null)}
              />
            );
          })}
        </svg>

        {/* Center Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-4">
          {activeHover ? (
            <div className="animate-in fade-in zoom-in-95 duration-200">
              <span className="text-xl">{activeHover.emoji}</span>
              <p className="text-xs font-semibold text-slate-600 truncate max-w-[120px]">
                {activeHover.name}
              </p>
              <p className="text-base font-bold text-slate-900 font-mono-numbers">
                {formatINR(activeHover.total)}
              </p>
              <span className="text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded-full">
                {Math.round((activeHover.total / totalSpent) * 100)}% of spent
              </span>
            </div>
          ) : (
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Total Spent
              </span>
              <p className="text-xl font-bold text-slate-900 font-mono-numbers mt-0.5">
                {formatINR(totalSpent)}
              </p>
              <span className="text-[11px] font-medium text-slate-500">
                {Math.round((totalSpent / (budget || 1)) * 100)}% of budget
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Legend Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-5 w-full">
        {activeCategories.map((cat) => {
          const isHovered = hoveredCategory === cat.id;
          const share = Math.round((cat.total / totalSpent) * 100);
          return (
            <button
              key={cat.id}
              onClick={() => setHoveredCategory(hoveredCategory === cat.id ? null : cat.id)}
              onMouseEnter={() => setHoveredCategory(cat.id)}
              onMouseLeave={() => setHoveredCategory(null)}
              className={`flex items-center gap-2 p-1.5 rounded-lg text-left text-xs transition-all ${
                isHovered ? 'bg-slate-100 ring-1 ring-slate-300' : 'hover:bg-slate-50'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: cat.color }}
              />
              <span className="truncate text-slate-700 font-medium">{cat.name}</span>
              <span className="ml-auto text-slate-400 font-mono-numbers text-[11px]">{share}%</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
