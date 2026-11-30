import React, { useState } from 'react';
import { Sparkles, Check, IndianRupee, User, X, ArrowRight, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function OnboardingModal({
  isOpen,
  initialProfile,
  initialBudget,
  onSaveProfile,
  onClose,
  isEditing = false
}) {
  const [gender, setGender] = useState(initialProfile?.gender || 'Male');
  const [name, setName] = useState(initialProfile?.name || '');
  const [monthlyBudget, setMonthlyBudget] = useState(
    initialProfile?.budget || initialBudget || 15000
  );
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!gender) {
      setError('Please select your gender');
      return;
    }

    const budgetVal = parseFloat(monthlyBudget);
    if (isNaN(budgetVal) || budgetVal <= 0) {
      setError('Please enter a valid monthly budget');
      return;
    }

    const profileData = {
      gender,
      name: name.trim(),
      budget: budgetVal,
      createdAt: initialProfile?.createdAt || new Date().toISOString()
    };

    onSaveProfile(profileData, budgetVal);

    try {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {}
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl max-w-md w-full p-5 sm:p-7 shadow-2xl border border-slate-100 relative max-h-[92vh] overflow-y-auto animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button (only when editing existing profile) */}
        {isEditing && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Top Header */}
        <div className="text-center mb-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 mb-2 shadow-inner">
            <Sparkles className="w-6 h-6 text-indigo-600" />
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {isEditing ? 'Update Student Profile' : 'Welcome to RupeeWise!'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {isEditing
              ? 'Customize your avatar and monthly allowance preferences.'
              : 'Let’s personalize your campus budget planner in just 10 seconds.'}
          </p>
        </div>

        {error && (
          <div className="mb-3 p-2.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold rounded-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 1. Gender Selection Cards */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Select Gender <span className="text-rose-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {/* Male Card */}
              <button
                type="button"
                onClick={() => setGender('Male')}
                className={`relative flex flex-col items-center p-3 rounded-2xl border-2 transition-all text-center group cursor-pointer ${
                  gender === 'Male'
                    ? 'border-indigo-600 bg-indigo-50/70 shadow-sm ring-2 ring-indigo-500/20'
                    : 'border-slate-200 bg-slate-50/60 hover:bg-slate-100/80 hover:border-slate-300'
                }`}
              >
                {gender === 'Male' && (
                  <span className="absolute top-2 right-2 w-4 h-4 bg-indigo-600 text-white rounded-full flex items-center justify-center text-[10px] shadow-sm">
                    <Check className="w-2.5 h-2.5" />
                  </span>
                )}
                <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-xl shadow-sm mb-1.5">
                  👨‍🎓
                </div>
                <span className="font-bold text-xs sm:text-sm text-slate-900">Male</span>
                <span className="text-[10px] text-slate-500">Student Scholar</span>
              </button>

              {/* Female Card */}
              <button
                type="button"
                onClick={() => setGender('Female')}
                className={`relative flex flex-col items-center p-3 rounded-2xl border-2 transition-all text-center group cursor-pointer ${
                  gender === 'Female'
                    ? 'border-indigo-600 bg-indigo-50/70 shadow-sm ring-2 ring-indigo-500/20'
                    : 'border-slate-200 bg-slate-50/60 hover:bg-slate-100/80 hover:border-slate-300'
                }`}
              >
                {gender === 'Female' && (
                  <span className="absolute top-2 right-2 w-4 h-4 bg-indigo-600 text-white rounded-full flex items-center justify-center text-[10px] shadow-sm">
                    <Check className="w-2.5 h-2.5" />
                  </span>
                )}
                <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-pink-500 to-rose-600 flex items-center justify-center text-xl shadow-sm mb-1.5">
                  👩‍🎓
                </div>
                <span className="font-bold text-xs sm:text-sm text-slate-900">Female</span>
                <span className="text-[10px] text-slate-500">Student Scholar</span>
              </button>
            </div>
          </div>

          {/* 2. Optional Name Input */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1 flex items-center justify-between">
              <span>Your Name / Nickname</span>
              <span className="text-slate-400 font-normal lowercase">(optional)</span>
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rahul, Priya, Alex..."
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
              />
            </div>
          </div>

          {/* 3. Monthly Target Budget */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
                Monthly Budget (₹)
              </label>
              <div className="flex items-center gap-1.5">
                {[10000, 15000, 20000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setMonthlyBudget(amt)}
                    className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border transition-all ${
                      Number(monthlyBudget) === amt
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    ₹{amt / 1000}k
                  </button>
                ))}
              </div>
            </div>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
                ₹
              </span>
              <input
                type="number"
                min="500"
                step="500"
                value={monthlyBudget}
                onChange={(e) => setMonthlyBudget(e.target.value)}
                className="w-full pl-7 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-bold font-mono-numbers text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
              />
            </div>
          </div>

          {/* Privacy Note */}
          <div className="flex items-center gap-2 text-[11px] text-slate-500 bg-slate-50 p-2 rounded-xl border border-slate-200/80">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
            <span>Profile and spending data are stored securely on this device only.</span>
          </div>

          {/* Submit Action */}
          <button
            type="submit"
            className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5 group cursor-pointer"
          >
            <span>{isEditing ? 'Save Changes' : 'Enter RupeeWise Dashboard'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </form>
      </div>
    </div>
  );
}
