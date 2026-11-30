import React, { useState, useEffect, useMemo } from 'react';
import LoginScreen from './components/LoginScreen';
import Header from './components/Header';
import BudgetSetup from './components/BudgetSetup';
import SummaryCards from './components/SummaryCards';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import CategoryBreakdown from './components/CategoryBreakdown';
import SmartWallet from './components/SmartWallet';
import SavingsVault from './components/SavingsVault';
import { getCategoriesForRole } from './constants/categories';
import { getSampleDataForRole } from './constants/sampleData';
import confetti from 'canvas-confetti';

const STORAGE_KEY_AUTH = 'student_budget_planner_user';
const STORAGE_KEY_GIRL_DATA = 'student_budget_planner_girl_data';
const STORAGE_KEY_BOY_DATA = 'student_budget_planner_boy_data';

export default function App() {
  // 1. Authenticated User Profile
  const [userProfile, setUserProfile] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_AUTH);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Failed to read auth from localStorage:', e);
    }
    return null;
  });

  const currentRole = userProfile?.role || 'girl';
  const isGirlTheme = currentRole === 'girl';

  // Helper to construct default division data
  const createInitialData = (role) => {
    const samples = getSampleDataForRole(role);
    const defaultSections = [
      { id: 'sec-hostel', name: 'Hostel/PG', emoji: '🏠', allocated: 0, targetPct: 35 },
      { id: 'sec-health', name: 'Health & Wellness', emoji: '🌸', allocated: 0, targetPct: 10 },
      { id: 'sec-food', name: 'Foods & Drinks', emoji: '🍱', allocated: 0, targetPct: 25 },
      { id: 'sec-outings', name: 'Outings', emoji: '✨', allocated: 0, targetPct: 10 },
      { id: 'sec-personal', name: 'Personal Budget', emoji: '💄', allocated: 0, targetPct: 10 },
      { id: 'sec-trans', name: 'Transportation', emoji: '🚖', allocated: 0, targetPct: 5 },
      { id: 'sec-edu', name: 'Education', emoji: '📚', allocated: 0, targetPct: 5 }
    ];

    const defaultVaultBuckets = [
      { id: 'b-emergency', name: 'Emergency Student Fund', emoji: '🛡️', allocated: 0, targetPct: 40 },
      { id: 'b-exam', name: 'Exam & Certification Fees', emoji: '🎓', allocated: 0, targetPct: 25 },
      { id: 'b-gadget', name: 'Tech / Laptop Upgrade', emoji: '💻', allocated: 0, targetPct: 20 },
      { id: 'b-vacation', name: 'Semester Break Trip', emoji: '🏖️', allocated: 0, targetPct: 15 }
    ];

    return {
      budget: samples.budget,
      savingsGoal: samples.savings,
      expenses: samples.expenses,
      wallet: {
        balance: 0,
        sections: defaultSections
      },
      vault: {
        isLocked: true,
        pin: '1234',
        totalSaved: 0,
        buckets: defaultVaultBuckets
      }
    };
  };

  // Helper to ensure wallet and vault exist and are sanitized
  const sanitizeLoadedData = (data, role) => {
    if (!data) return createInitialData(role);
    let updated = { ...data };

    // If wallet balance was old default 7000
    if (updated.wallet && updated.wallet.balance === 7000) {
      updated.wallet = {
        balance: 0,
        sections: (updated.wallet.sections || []).map((sec) => ({ ...sec, allocated: 0 }))
      };
    }

    // If vault does not exist yet
    if (!updated.vault) {
      updated.vault = {
        isLocked: true,
        pin: '1234',
        totalSaved: 0,
        buckets: [
          { id: 'b-emergency', name: 'Emergency Student Fund', emoji: '🛡️', allocated: 0, targetPct: 40 },
          { id: 'b-exam', name: 'Exam & Certification Fees', emoji: '🎓', allocated: 0, targetPct: 25 },
          { id: 'b-gadget', name: 'Tech / Laptop Upgrade', emoji: '💻', allocated: 0, targetPct: 20 },
          { id: 'b-vacation', name: 'Semester Break Trip', emoji: '🏖️', allocated: 0, targetPct: 15 }
        ]
      };
    }

    return updated;
  };

  // 2. Division State for Girl
  const [girlData, setGirlData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_GIRL_DATA);
      if (saved) return sanitizeLoadedData(JSON.parse(saved), 'girl');
    } catch {}
    return createInitialData('girl');
  });

  // 3. Division State for Boy
  const [boyData, setBoyData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_BOY_DATA);
      if (saved) return sanitizeLoadedData(JSON.parse(saved), 'boy');
    } catch {}
    return createInitialData('boy');
  });

  // Active data pointer based on current role
  const activeData = isGirlTheme ? girlData : boyData;

  // Persist Profile
  useEffect(() => {
    try {
      if (userProfile) {
        localStorage.setItem(STORAGE_KEY_AUTH, JSON.stringify(userProfile));
      } else {
        localStorage.removeItem(STORAGE_KEY_AUTH);
      }
    } catch (e) {
      console.error('Failed to save auth to localStorage:', e);
    }
  }, [userProfile]);

  // Persist Girl Data
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_GIRL_DATA, JSON.stringify(girlData));
    } catch (e) {
      console.error('Failed to save girlData:', e);
    }
  }, [girlData]);

  // Persist Boy Data
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_BOY_DATA, JSON.stringify(boyData));
    } catch (e) {
      console.error('Failed to save boyData:', e);
    }
  }, [boyData]);

  // Updater helper for current division
  const updateCurrentDivision = (updater) => {
    if (isGirlTheme) {
      setGirlData((prev) => updater(prev));
    } else {
      setBoyData((prev) => updater(prev));
    }
  };

  // Handlers for Budget & Savings Goal
  const handleUpdateBudget = (newBudget) => {
    updateCurrentDivision((prev) => ({
      ...prev,
      budget: newBudget
    }));
  };

  const handleUpdateSavingsGoal = (newSavings) => {
    updateCurrentDivision((prev) => ({
      ...prev,
      savingsGoal: newSavings
    }));
  };

  // Handlers for Expenses
  const handleAddExpense = (newExpense) => {
    updateCurrentDivision((prev) => ({
      ...prev,
      expenses: [newExpense, ...prev.expenses]
    }));
  };

  const handleDeleteExpense = (id) => {
    updateCurrentDivision((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((e) => e.id !== id)
    }));
  };

  const handleEditExpense = (id, updatedFields) => {
    updateCurrentDivision((prev) => ({
      ...prev,
      expenses: prev.expenses.map((e) => (e.id === id ? { ...e, ...updatedFields } : e))
    }));
  };

  // Handler for Wallet
  const handleUpdateWallet = (newWallet) => {
    updateCurrentDivision((prev) => ({
      ...prev,
      wallet: newWallet
    }));
  };

  // Handler for Savings Vault
  const handleUpdateVault = (newVault) => {
    updateCurrentDivision((prev) => ({
      ...prev,
      vault: newVault
    }));
  };

  // When withdrawing from vault, transfer to main wallet
  const handleWithdrawFromVaultToWallet = (amount, bucketName) => {
    updateCurrentDivision((prev) => {
      const curWallet = prev.wallet || { balance: 0, sections: [] };
      return {
        ...prev,
        wallet: {
          ...curWallet,
          balance: curWallet.balance + amount
        }
      };
    });
    try {
      confetti({ particleCount: 40, spread: 55, origin: { y: 0.6 } });
    } catch {}
  };

  // When user spends directly from a wallet section, auto-log as expense
  const handleLogExpenseFromWallet = ({ sectionName, amount, note }) => {
    const categories = getCategoriesForRole(currentRole);
    // Find closest matching category
    const matchedCat = categories.find((c) =>
      c.name.toLowerCase().includes(sectionName.toLowerCase()) ||
      sectionName.toLowerCase().includes(c.id.replace('_', ''))
    ) || categories[0];

    const newExpense = {
      id: `exp-${Date.now()}`,
      categoryId: matchedCat.id,
      categoryName: matchedCat.name,
      subItem: sectionName,
      amount,
      date: new Date().toISOString().split('T')[0],
      note: note ? `Spent via Wallet: ${note}` : `Spent from Wallet [${sectionName}]`
    };

    handleAddExpense(newExpense);
  };

  // Sample data reload
  const handleLoadSampleData = () => {
    const sample = getSampleDataForRole(currentRole);
    updateCurrentDivision((prev) => ({
      ...prev,
      budget: sample.budget,
      savingsGoal: sample.savings,
      expenses: sample.expenses
    }));
    try {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    } catch {}
  };

  // Reset all
  const handleResetAll = () => {
    updateCurrentDivision((prev) => ({
      ...prev,
      budget: 15000,
      savingsGoal: 0,
      expenses: [],
      wallet: {
        balance: 0,
        sections: (prev.wallet?.sections || []).map((s) => ({ ...s, allocated: 0 }))
      },
      vault: {
        isLocked: true,
        pin: prev.vault?.pin || '1234',
        totalSaved: 0,
        buckets: (prev.vault?.buckets || []).map((b) => ({ ...b, allocated: 0 }))
      }
    }));
  };

  // Auth Handlers
  const handleLogin = (profile) => {
    setUserProfile(profile);
    try {
      confetti({ particleCount: 70, spread: 70, origin: { y: 0.5 } });
    } catch {}
  };

  const handleLogout = () => {
    setUserProfile(null);
  };

  // Computed totals for dashboard
  const totalSpent = useMemo(() => {
    return (activeData.expenses || []).reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  }, [activeData.expenses]);

  const categories = useMemo(() => {
    return getCategoriesForRole(currentRole);
  }, [currentRole]);

  const categoryTotals = useMemo(() => {
    return categories.map((cat) => {
      const catExpenses = (activeData.expenses || []).filter((e) => e.categoryId === cat.id);
      const total = catExpenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
      return {
        ...cat,
        total,
        count: catExpenses.length
      };
    });
  }, [categories, activeData.expenses]);

  // If user is not logged in, render the Role-Based Login Screen
  if (!userProfile) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div
      className={`min-h-screen flex flex-col text-slate-800 transition-colors duration-300 ${
        isGirlTheme ? 'bg-[#fff7fa]' : 'bg-[#f4f7fc]'
      }`}
    >
      {/* Top Navigation Bar with Switch / Logout */}
      <Header
        userProfile={userProfile}
        onLogout={handleLogout}
        onSwitchProfile={handleLogout}
        isGirlTheme={isGirlTheme}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* Welcome Greeting Banner */}
        <div
          className={`mb-6 p-4 rounded-3xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs ${
            isGirlTheme
              ? 'bg-gradient-to-r from-pink-500/10 via-rose-500/10 to-purple-500/10 border-pink-200/80'
              : 'bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-sky-500/10 border-blue-200/80'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-3xl">{isGirlTheme ? '👩‍🎓' : '👨‍🎓'}</span>
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                Welcome, {userProfile.name}! ({isGirlTheme ? 'Girl Division Dashboard' : 'Boy Division Dashboard'})
              </h2>
              <p className="text-xs text-slate-500">
                {isGirlTheme
                  ? 'Personalized for self-care, hostel/PG, sanitary products, skincare & cafe hangouts.'
                  : 'Personalized for gaming, gym & fitness, PG rent, mess/tiffin & rapido transit.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleLogout}
              className="text-xs font-bold text-slate-700 bg-white/80 hover:bg-white px-3 py-1.5 rounded-xl border border-slate-200 transition-all shadow-2xs hover:shadow-xs cursor-pointer"
            >
              🔄 Switch to {isGirlTheme ? 'Boy' : 'Girl'} Division
            </button>
          </div>
        </div>

        {/* 1. Monthly Budget Setup & Actions */}
        <BudgetSetup
          budget={activeData.budget}
          savingsGoal={activeData.savingsGoal || 0}
          onUpdateBudget={handleUpdateBudget}
          onUpdateSavingsGoal={handleUpdateSavingsGoal}
          onLoadSampleData={handleLoadSampleData}
          onResetAll={handleResetAll}
          isGirlTheme={isGirlTheme}
        />

        {/* 2. Live Summary Cards (Budget, Total Spent, Target Savings, Remaining Balance) */}
        <SummaryCards
          budget={activeData.budget}
          savingsGoal={activeData.savingsGoal || 0}
          totalSpent={totalSpent}
          isGirlTheme={isGirlTheme}
        />

        {/* 3. Smart Pocket Wallet & Auto-Division Typing Bar with UPI QR Code */}
        <SmartWallet
          walletData={activeData.wallet || { balance: 0, sections: [] }}
          onUpdateWallet={handleUpdateWallet}
          onLogExpenseFromSection={handleLogExpenseFromWallet}
          isGirlTheme={isGirlTheme}
        />

        {/* 4. Locked Savings Vault & Bucket Auto-Split (Untouchable until unlocked by PIN) */}
        <SavingsVault
          vaultData={activeData.vault || { isLocked: true, pin: '1234', totalSaved: 0, buckets: [] }}
          onUpdateVault={handleUpdateVault}
          onWithdrawToWallet={handleWithdrawFromVaultToWallet}
          walletBalance={activeData.wallet?.balance || 0}
          isGirlTheme={isGirlTheme}
        />

        {/* 5. Two-Column Layout: Left (Expense Form + Itemized List) | Right (Category Breakdown Chart) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <ExpenseForm
              role={currentRole}
              onAddExpense={handleAddExpense}
              isGirlTheme={isGirlTheme}
            />
            <ExpenseList
              role={currentRole}
              expenses={activeData.expenses || []}
              onDeleteExpense={handleDeleteExpense}
              onEditExpense={handleEditExpense}
              isGirlTheme={isGirlTheme}
            />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 space-y-6">
            <CategoryBreakdown
              role={currentRole}
              categoryTotals={categoryTotals}
              totalSpent={totalSpent}
              budget={activeData.budget}
              isGirlTheme={isGirlTheme}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 py-6 border-t border-slate-200/80 bg-white/70 backdrop-blur-md text-center text-xs text-slate-400">
        <p className="font-medium">
          Student Budget Planner • Tailored for College Students in India • ₹ INR Currency & Local Storage Enabled
        </p>
      </footer>
    </div>
  );
}
