import React, { useState } from 'react';
import { Sparkles, Shield, User, ArrowRight, Heart, Zap } from 'lucide-react';

export default function LoginScreen({ onLogin }) {
  const [activeTab, setActiveTab] = useState('quick'); // 'quick' | 'custom'
  const [customName, setCustomName] = useState('');
  const [selectedRole, setSelectedRole] = useState('girl');

  const handleQuickLogin = (role) => {
    onLogin({
      role,
      name: role === 'girl' ? 'Ananya Sharma' : 'Aarav Patel',
      college: 'Indian Institute of Technology (IIT / DU)'
    });
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    onLogin({
      role: selectedRole,
      name: customName.trim() || (selectedRole === 'girl' ? 'Scholar Girl' : 'Scholar Boy'),
      college: 'Campus University'
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden">
      {/* Decorative background glow orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-pink-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full relative z-10">
        {/* App Logo & Heading */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border border-white/15 text-xs font-semibold text-indigo-300 mb-3 backdrop-blur-md">
            <span>🇮🇳 Made for College Students in India</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>₹ INR Ready</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
            Student Budget Planner
          </h1>
          <p className="text-sm text-slate-400 max-w-sm mx-auto">
            Personalized financial dashboard, smart category tracking & digital wallet with auto-division for campus life.
          </p>
        </div>

        {/* Login Container */}
        <div className="bg-slate-800/90 border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
          {/* Mode Switcher */}
          <div className="flex bg-slate-900/80 p-1 rounded-2xl mb-6 border border-slate-700/60">
            <button
              type="button"
              onClick={() => setActiveTab('quick')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'quick'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              ⚡ 1-Click Profile Login
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('custom')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'custom'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              ✏️ Custom Login / Form
            </button>
          </div>

          {activeTab === 'quick' ? (
            <div className="space-y-4">
              <p className="text-xs text-center text-slate-400 font-medium mb-1">
                Choose your division to enter your personalized campus dashboard:
              </p>

              {/* Login as Girl */}
              <button
                type="button"
                onClick={() => handleQuickLogin('girl')}
                className="w-full group relative overflow-hidden rounded-2xl border-2 border-pink-500/40 bg-gradient-to-r from-pink-950/40 via-pink-900/20 to-slate-800 hover:border-pink-500 p-4 transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/20 text-left cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center text-2xl shadow-md group-hover:scale-105 transition-transform">
                      👩‍🎓
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-base font-extrabold text-white group-hover:text-pink-300 transition-colors">
                          Login as Girl
                        </span>
                        <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30">
                          Self-Care & PG
                        </span>
                      </div>
                      <p className="text-xs text-pink-200/70 mt-0.5">
                        Sanitary, Skincare, Hostel, Cafe Hangouts & more
                      </p>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-pink-500/20 flex items-center justify-center text-pink-400 group-hover:translate-x-1 group-hover:bg-pink-500 group-hover:text-white transition-all">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </button>

              {/* Login as Boy */}
              <button
                type="button"
                onClick={() => handleQuickLogin('boy')}
                className="w-full group relative overflow-hidden rounded-2xl border-2 border-blue-500/40 bg-gradient-to-r from-blue-950/40 via-blue-900/20 to-slate-800 hover:border-blue-500 p-4 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 text-left cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-2xl shadow-md group-hover:scale-105 transition-transform">
                      👨‍🎓
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-base font-extrabold text-white group-hover:text-blue-300 transition-colors">
                          Login as Boy
                        </span>
                        <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                          Gaming & Fitness
                        </span>
                      </div>
                      <p className="text-xs text-blue-200/70 mt-0.5">
                        Gym, Gaming Zones, PG Rent, Mess & Rapido
                      </p>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 group-hover:translate-x-1 group-hover:bg-blue-500 group-hover:text-white transition-all">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </button>
            </div>
          ) : (
            <form onSubmit={handleCustomSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                  Select Role Division
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedRole('girl')}
                    className={`py-3 px-3 rounded-2xl border-2 flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                      selectedRole === 'girl'
                        ? 'border-pink-500 bg-pink-500/20 text-pink-300 shadow-md'
                        : 'border-slate-700 bg-slate-900/60 text-slate-400 hover:border-slate-600'
                    }`}
                  >
                    <span className="text-lg">👩‍🎓</span>
                    <span>Girl Division</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedRole('boy')}
                    className={`py-3 px-3 rounded-2xl border-2 flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                      selectedRole === 'boy'
                        ? 'border-blue-500 bg-blue-500/20 text-blue-300 shadow-md'
                        : 'border-slate-700 bg-slate-900/60 text-slate-400 hover:border-slate-600'
                    }`}
                  >
                    <span className="text-lg">👨‍🎓</span>
                    <span>Boy Division</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                  Your Name / Nickname (Optional)
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder={selectedRole === 'girl' ? 'e.g. Priya Sharma' : 'e.g. Rahul Verma'}
                    className="w-full px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>Enter Personalized Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* Privacy Note */}
          <div className="mt-6 pt-4 border-t border-slate-700/60 flex items-center justify-center gap-2 text-xs text-slate-400">
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span>100% Private: All data stored locally in your browser</span>
          </div>
        </div>
      </div>
    </div>
  );
}
