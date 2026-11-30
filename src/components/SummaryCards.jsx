import React, { useState } from 'react';
import { formatINR } from '../utils/formatters';
import { 
  Wallet, 
  TrendingDown, 
  PiggyBank, 
  CheckCircle2, 
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Percent
} from 'lucide-react';

export default function SummaryCards({ budget, savingsGoal, totalSpent, isGirlTheme }) {
  // Formula: Remaining Balance = Total Budget - Total Spent - Savings
  const remaining = budget - totalSpent - savingsGoal;
  const spentPct = budget > 0 ? (totalSpent / budget) * 100 : 0;
  const savingsPct = budget > 0 ? (savingsGoal / budget) * 100 : 0;
  const remainingPct = budget > 0 ? (remaining / budget) * 100 : 0;

  const isOverspent = remaining < 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {/* 1. Total Monthly Budget */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200/80 relative overflow-hidden flex flex-col justify-between group hover:shadow-md transition-shadow">
        <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl -mr-6 -mt-6 pointer-events-none ${
          isGirlTheme ? 'bg-pink-100/70' : 'bg-blue-100/70'
        }`} />
        
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              1. Total Monthly Budget
            </span>
            <div className={`p-2 rounded-xl ${
              isGirlTheme ? 'bg-pink-50 text-pink-600' : 'bg-blue-50 text-blue-600'
            }`}>
              <Wallet className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl xl:text-3xl font-extrabold text-slate-900 font-mono-numbers">
            {formatINR(budget)}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span className="font-medium">Planned Monthly Cap</span>
          <span className={`px-2 py-0.5 rounded-full font-bold text-[11px] ${
            isGirlTheme ? 'bg-pink-50 text-pink-700' : 'bg-blue-50 text-blue-700'
          }`}>
            100% Base
          </span>
        </div>
      </div>

      {/* 2. Total Spent */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200/80 relative overflow-hidden flex flex-col justify-between group hover:shadow-md transition-shadow">
        <div className="absolute top-0 right-0 w-24 h-24 bg-amber-100/60 rounded-full blur-2xl -mr-6 -mt-6 pointer-events-none" />
        
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              2. Total Spent
            </span>
            <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
              <TrendingDown className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl xl:text-3xl font-extrabold text-slate-900 font-mono-numbers">
            {formatINR(totalSpent)}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-slate-500 font-medium">Budget Consumed</span>
            <span className="font-bold text-slate-800 font-mono-numbers">
              {Math.round(spentPct)}%
            </span>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                spentPct > 100
                  ? 'bg-rose-500'
                  : spentPct > 80
                  ? 'bg-amber-500'
                  : isGirlTheme ? 'bg-pink-500' : 'bg-blue-600'
              }`}
              style={{ width: `${Math.min(spentPct, 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* 3. Target Savings */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200/80 relative overflow-hidden flex flex-col justify-between group hover:shadow-md transition-shadow">
        <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-100/60 rounded-full blur-2xl -mr-6 -mt-6 pointer-events-none" />
        
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              3. Target Savings
            </span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
              <PiggyBank className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl xl:text-3xl font-extrabold text-slate-900 font-mono-numbers">
            {formatINR(savingsGoal)}
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span className="font-medium">Future Fund</span>
          <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full text-[11px] border border-emerald-100">
            {Math.round(savingsPct)}% of Budget
          </span>
        </div>
      </div>

      {/* 4. Remaining Balance (Total Budget - Total Spent - Savings) */}
      <div
        className={`rounded-2xl p-5 shadow-sm border relative overflow-hidden flex flex-col justify-between transition-all duration-300 group hover:shadow-md ${
          isOverspent
            ? 'bg-rose-50/90 border-rose-300 shadow-rose-100/50'
            : 'bg-emerald-50/90 border-emerald-300 shadow-emerald-100/50'
        }`}
      >
        <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl -mr-6 -mt-6 pointer-events-none ${
          isOverspent ? 'bg-rose-200/60' : 'bg-emerald-200/60'
        }`} />

        <div>
          <div className="flex items-center justify-between mb-2">
            <span
              className={`text-xs font-bold uppercase tracking-wider ${
                isOverspent ? 'text-rose-700' : 'text-emerald-700'
              }`}
            >
              4. Remaining Balance
            </span>
            <div
              className={`p-2 rounded-xl ${
                isOverspent
                  ? 'bg-rose-200/80 text-rose-800 animate-pulse'
                  : 'bg-emerald-200/80 text-emerald-800'
              }`}
            >
              {isOverspent ? (
                <AlertOctagon className="w-5 h-5" />
              ) : (
                <CheckCircle2 className="w-5 h-5" />
              )}
            </div>
          </div>

          <div
            className={`text-2xl xl:text-3xl font-extrabold font-mono-numbers tracking-tight ${
              isOverspent ? 'text-rose-700' : 'text-emerald-800'
            }`}
          >
            {formatINR(remaining)}
          </div>
        </div>

        <div
          className={`mt-4 pt-3 border-t text-xs font-medium flex items-center justify-between ${
            isOverspent
              ? 'border-rose-200 text-rose-700'
              : 'border-emerald-200 text-emerald-800'
          }`}
        >
          {isOverspent ? (
            <span className="flex items-center gap-1 font-bold">
              <AlertTriangle className="w-3.5 h-3.5" /> Overspent by {formatINR(Math.abs(remaining))}!
            </span>
          ) : (
            <span className="flex items-center gap-1 font-bold">
              ✨ Available to spend safe
            </span>
          )}
          <span
            className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
              isOverspent
                ? 'bg-rose-600 text-white'
                : 'bg-emerald-600 text-white'
            }`}
          >
            {isOverspent ? 'DEFICIT' : 'HEALTHY'}
          </span>
        </div>
      </div>
    </div>
  );
}
