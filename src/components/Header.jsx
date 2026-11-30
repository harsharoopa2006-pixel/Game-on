import React from 'react';
import { 
  GraduationCap, 
  LogOut, 
  RefreshCw, 
  Sparkles, 
  UserCheck, 
  Moon, 
  Sun,
  ShieldCheck,
  Wallet
} from 'lucide-react';

export default function Header({
  userProfile,
  onLogout,
  onSwitchProfile,
  isGirlTheme
}) {
  const isGirl = userProfile?.role === 'girl';
  const roleName = isGirl ? 'Girl Scholar' : 'Boy Scholar';
  const avatarEmoji = isGirl ? '👩‍🎓' : '👨‍🎓';

  return (
    <header className="border-b border-slate-200/80 bg-white/90 backdrop-blur-md sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-md ${
              isGirlTheme
                ? 'bg-gradient-to-tr from-pink-600 to-rose-500 shadow-pink-500/20'
                : 'bg-gradient-to-tr from-blue-600 to-indigo-600 shadow-blue-500/20'
            }`}
          >
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-lg text-slate-900 tracking-tight">
                Student Budget Planner
              </span>
              <span
                className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
                  isGirlTheme
                    ? 'bg-pink-50 text-pink-700 border-pink-200'
                    : 'bg-blue-50 text-blue-700 border-blue-200'
                }`}
              >
                {isGirl ? 'Girl Division' : 'Boy Division'}
              </span>
            </div>
            <p className="text-xs text-slate-500 hidden sm:block">
              Campus Budgeting, Categorized Spending & Pocket Wallet (₹ INR)
            </p>
          </div>
        </div>

        {/* Right Section: Currency Tag + Profile Badge + Logout / Switch Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* INR Indicator */}
          <div className="hidden md:flex items-center gap-1 text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1.5 rounded-xl border border-slate-200/80">
            <span>🇮🇳 INR (₹)</span>
          </div>

          {/* Profile Badge */}
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-2xl border ${
              isGirlTheme
                ? 'bg-pink-50/70 border-pink-200 text-pink-900'
                : 'bg-blue-50/70 border-blue-200 text-blue-900'
            }`}
          >
            <span className="text-base">{avatarEmoji}</span>
            <div className="flex flex-col text-left">
              <span className="text-xs font-extrabold leading-tight truncate max-w-[100px] sm:max-w-[130px]">
                {userProfile?.name || roleName}
              </span>
              <span className="text-[10px] text-slate-500 font-medium">
                {isGirl ? 'Girl Profile' : 'Boy Profile'}
              </span>
            </div>
          </div>

          {/* Logout / Switch Profile Button */}
          <button
            type="button"
            onClick={onLogout || onSwitchProfile}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer group"
            title="Logout or Switch between Girl and Boy division"
          >
            <RefreshCw className="w-3.5 h-3.5 text-slate-400 group-hover:rotate-180 transition-transform duration-300" />
            <span className="hidden sm:inline">Logout / Switch Profile</span>
            <span className="sm:hidden">Switch</span>
          </button>
        </div>
      </div>
    </header>
  );
}
