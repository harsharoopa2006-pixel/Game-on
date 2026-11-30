import React, { useState } from 'react';
import { formatINR } from '../utils/formatters';
import { 
  Lock, 
  Unlock, 
  ShieldCheck, 
  ShieldAlert, 
  PiggyBank, 
  KeyRound, 
  Plus, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Check, 
  X, 
  Sparkles, 
  Trash2, 
  Layers, 
  AlertCircle 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function SavingsVault({
  vaultData = {},
  onUpdateVault,
  onWithdrawToWallet,
  walletBalance = 0,
  isGirlTheme
}) {
  const {
    isLocked = true,
    pin = '1234',
    totalSaved = 0,
    buckets = [
      { id: 'b-emergency', name: 'Emergency Student Fund', emoji: '🛡️', allocated: 0, targetPct: 40 },
      { id: 'b-exam', name: 'Exam & Certification Fees', emoji: '🎓', allocated: 0, targetPct: 25 },
      { id: 'b-gadget', name: 'Tech / Laptop Upgrade', emoji: '💻', allocated: 0, targetPct: 20 },
      { id: 'b-vacation', name: 'Semester Break Trip', emoji: '🏖️', allocated: 0, targetPct: 15 }
    ]
  } = vaultData;

  // PIN Unlock Modal State
  const [showUnlockModal, setShowUnlockModal] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  // Change PIN Modal State
  const [showChangePinModal, setShowChangePinModal] = useState(false);
  const [currentPinInput, setCurrentPinInput] = useState('');
  const [newPinInput, setNewPinInput] = useState('');
  const [changePinError, setChangePinError] = useState('');
  const [changePinSuccess, setChangePinSuccess] = useState(false);

  // Deposit Money State
  const [depositAmount, setDepositAmount] = useState('');
  const [depositSplitMode, setDepositSplitMode] = useState('auto'); // 'auto' | 'custom'
  const [customSplits, setCustomSplits] = useState({});

  // Withdraw State
  const [withdrawBucket, setWithdrawBucket] = useState(null);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawError, setWithdrawError] = useState('');

  // Add Bucket State
  const [isAddingBucket, setIsAddingBucket] = useState(false);
  const [newBucketName, setNewBucketName] = useState('');
  const [newBucketEmoji, setNewBucketEmoji] = useState('🎯');

  // Handle Unlock
  const handleUnlock = (e) => {
    e.preventDefault();
    if (pinInput === pin) {
      onUpdateVault({
        ...vaultData,
        isLocked: false
      });
      setShowUnlockModal(false);
      setPinInput('');
      setPinError('');
    } else {
      setPinError('Incorrect PIN. Default PIN is 1234');
    }
  };

  // Handle Relock
  const handleRelock = () => {
    onUpdateVault({
      ...vaultData,
      isLocked: true
    });
  };

  // Handle Change PIN
  const handleChangePin = (e) => {
    e.preventDefault();
    if (currentPinInput !== pin) {
      setChangePinError('Current PIN is incorrect');
      return;
    }
    if (newPinInput.length < 4) {
      setChangePinError('New PIN must be at least 4 digits');
      return;
    }
    onUpdateVault({
      ...vaultData,
      pin: newPinInput
    });
    setChangePinSuccess(true);
    setTimeout(() => {
      setShowChangePinModal(false);
      setChangePinSuccess(false);
      setCurrentPinInput('');
      setNewPinInput('');
      setChangePinError('');
    }, 1500);
  };

  // Handle Deposit into Vault with Auto/Custom Splitting
  const handleDeposit = (e) => {
    e.preventDefault();
    const amount = parseFloat(depositAmount);
    if (isNaN(amount) || amount <= 0) return;

    let updatedBuckets = [...buckets];

    if (depositSplitMode === 'auto' && buckets.length > 0) {
      const totalPct = buckets.reduce((sum, b) => sum + (b.targetPct || 10), 0);
      updatedBuckets = buckets.map((b) => {
        const share = Math.round((amount * (b.targetPct || 10)) / totalPct);
        return {
          ...b,
          allocated: (b.allocated || 0) + share
        };
      });
    } else if (depositSplitMode === 'custom') {
      updatedBuckets = buckets.map((b) => {
        const customVal = parseFloat(customSplits[b.id]) || 0;
        return {
          ...b,
          allocated: (b.allocated || 0) + customVal
        };
      });
    }

    const newTotal = totalSaved + amount;

    onUpdateVault({
      ...vaultData,
      totalSaved: newTotal,
      buckets: updatedBuckets
    });

    setDepositAmount('');
    setCustomSplits({});
    try {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
    } catch {}
  };

  // Handle Withdraw from Bucket back to Wallet / User
  const handleWithdraw = (e) => {
    e.preventDefault();
    if (!withdrawBucket) return;
    const amount = parseFloat(withdrawAmount);
    if (isNaN(amount) || amount <= 0) {
      setWithdrawError('Please enter a valid amount');
      return;
    }
    if (amount > (withdrawBucket.allocated || 0)) {
      setWithdrawError('Cannot withdraw more than the bucket balance');
      return;
    }

    const updatedBuckets = buckets.map((b) => {
      if (b.id === withdrawBucket.id) {
        return {
          ...b,
          allocated: Math.max(0, (b.allocated || 0) - amount)
        };
      }
      return b;
    });

    onUpdateVault({
      ...vaultData,
      totalSaved: Math.max(0, totalSaved - amount),
      buckets: updatedBuckets
    });

    // Notify parent to transfer to user's wallet
    if (onWithdrawToWallet) {
      onWithdrawToWallet(amount, withdrawBucket.name);
    }

    setWithdrawBucket(null);
    setWithdrawAmount('');
    setWithdrawError('');
  };

  // Add Bucket
  const handleAddBucket = (e) => {
    e.preventDefault();
    if (!newBucketName.trim()) return;

    const newB = {
      id: `b-${Date.now()}`,
      name: newBucketName.trim(),
      emoji: newBucketEmoji || '🎯',
      allocated: 0,
      targetPct: 20
    };

    onUpdateVault({
      ...vaultData,
      buckets: [...buckets, newB]
    });

    setNewBucketName('');
    setIsAddingBucket(false);
  };

  // Delete Bucket
  const handleDeleteBucket = (id) => {
    const target = buckets.find((b) => b.id === id);
    const freed = target ? target.allocated : 0;

    onUpdateVault({
      ...vaultData,
      totalSaved: Math.max(0, totalSaved - freed),
      buckets: buckets.filter((b) => b.id !== id)
    });
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200/80 mb-6 relative overflow-hidden">
      {/* Background ambient lock effect */}
      <div className={`absolute top-0 right-0 w-44 h-44 rounded-full blur-3xl -mr-12 -mt-12 pointer-events-none ${
        isLocked
          ? 'bg-amber-100/60'
          : 'bg-emerald-100/60'
      }`} />

      {/* Unlock Modal */}
      {showUnlockModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-100 text-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-3 shadow-inner">
              <KeyRound className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 mb-1">
              Unlock Savings Vault
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Enter your secure 4-digit PIN to access, withdraw, or transfer your locked savings. (Default PIN: <span className="font-bold font-mono text-slate-800">1234</span>)
            </p>

            {pinError && (
              <div className="mb-3 p-2 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold rounded-xl">
                {pinError}
              </div>
            )}

            <form onSubmit={handleUnlock} className="space-y-4">
              <input
                type="password"
                maxLength={6}
                autoFocus
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter PIN (1234)"
                className="w-full text-center text-2xl tracking-widest font-mono font-bold py-2.5 bg-slate-50 border-2 border-indigo-200 focus:border-indigo-600 rounded-xl focus:outline-none"
              />

              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-colors"
                >
                  Unlock Vault
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowUnlockModal(false);
                    setPinInput('');
                    setPinError('');
                  }}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Change PIN Modal */}
      {showChangePinModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-100">
            <h3 className="text-base font-extrabold text-slate-900 mb-1 flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-indigo-600" />
              <span>Change Vault PIN</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Set a personalized PIN to keep your college savings private.
            </p>

            {changePinError && (
              <div className="mb-3 p-2 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold rounded-xl">
                {changePinError}
              </div>
            )}
            {changePinSuccess && (
              <div className="mb-3 p-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold rounded-xl flex items-center gap-1.5">
                <Check className="w-4 h-4" /> PIN Updated Successfully!
              </div>
            )}

            <form onSubmit={handleChangePin} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Current PIN
                </label>
                <input
                  type="password"
                  required
                  value={currentPinInput}
                  onChange={(e) => setCurrentPinInput(e.target.value)}
                  placeholder="e.g. 1234"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  New 4-Digit PIN
                </label>
                <input
                  type="password"
                  required
                  minLength={4}
                  maxLength={6}
                  value={newPinInput}
                  onChange={(e) => setNewPinInput(e.target.value)}
                  placeholder="e.g. 9876"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-colors"
                >
                  Save New PIN
                </button>
                <button
                  type="button"
                  onClick={() => setShowChangePinModal(false)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Withdraw Modal */}
      {withdrawBucket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-100">
            <h3 className="text-base font-extrabold text-slate-900 mb-1 flex items-center gap-2">
              <span>{withdrawBucket.emoji}</span>
              <span>Withdraw from {withdrawBucket.name}</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Available in bucket: <span className="font-bold text-slate-900">{formatINR(withdrawBucket.allocated || 0)}</span>. Money will be transferred back to your main wallet.
            </p>

            {withdrawError && (
              <div className="mb-3 p-2 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold rounded-xl">
                {withdrawError}
              </div>
            )}

            <form onSubmit={handleWithdraw} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Amount to Withdraw (₹)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                  <input
                    type="number"
                    required
                    min="1"
                    max={withdrawBucket.allocated || 999999}
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    placeholder="e.g. 500"
                    className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold font-mono-numbers focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors"
                >
                  Withdraw to Wallet
                </button>
                <button
                  type="button"
                  onClick={() => setWithdrawBucket(null)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Vault Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-md ${
              isLocked
                ? 'bg-gradient-to-tr from-amber-600 to-orange-500 shadow-amber-500/20'
                : 'bg-gradient-to-tr from-emerald-600 to-teal-500 shadow-emerald-500/20'
            }`}
          >
            {isLocked ? <Lock className="w-6 h-6" /> : <Unlock className="w-6 h-6" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">
                Locked Savings Vault (Untouchable Funds)
              </h2>
              <span
                className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                  isLocked
                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                    : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                }`}
              >
                {isLocked ? '🔒 LOCKED & SAFE' : '🔓 UNLOCKED FOR USAGE'}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Money saved here splits into student buckets and cannot be used in daily expenses until unlocked by you with your PIN.
            </p>
          </div>
        </div>

        {/* Lock / Unlock Controls & Vault Balance */}
        <div className="flex items-center gap-2.5 self-start sm:self-center">
          <div className="bg-slate-900 text-white px-4 py-2 rounded-2xl flex items-center gap-2.5 shadow-sm">
            <PiggyBank className="w-4 h-4 text-amber-400" />
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 uppercase font-bold leading-none">Vault Saved:</span>
              <span className="text-base font-extrabold font-mono-numbers text-emerald-400">
                {formatINR(totalSaved)}
              </span>
            </div>
          </div>

          {isLocked ? (
            <button
              type="button"
              onClick={() => setShowUnlockModal(true)}
              className="flex items-center gap-1.5 px-3 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl text-xs font-bold transition-all shadow-sm cursor-pointer"
              title="Unlock vault with PIN to withdraw"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>Unlock Vault</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleRelock}
                className="flex items-center gap-1.5 px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl text-xs font-bold transition-all shadow-sm cursor-pointer"
                title="Lock vault again"
              >
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                <span>Lock Now</span>
              </button>
              <button
                type="button"
                onClick={() => setShowChangePinModal(true)}
                className="p-2 text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                title="Change PIN"
              >
                <KeyRound className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Lock Guard Notice */}
      {isLocked && (
        <div className="mb-6 p-4 rounded-2xl bg-amber-50/80 border border-amber-200 text-amber-900 text-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <span>
              <strong>Vault Security Active:</strong> Money deposited here is ring-fenced and isolated. It will never be subtracted by regular campus expenses or wallet deductions until you click <strong>Unlock Vault</strong> with your PIN.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowUnlockModal(true)}
            className="text-xs font-bold text-amber-800 hover:text-amber-950 underline flex-shrink-0 cursor-pointer"
          >
            Enter PIN
          </button>
        </div>
      )}

      {/* Deposit into Vault with Auto-Split */}
      <div className="bg-gradient-to-r from-emerald-50/50 via-teal-50/30 to-indigo-50/40 p-4 sm:p-5 rounded-2xl border border-emerald-200/70 mb-6">
        <form onSubmit={handleDeposit} className="space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> Deposit & Split into Locked Savings
              </span>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Save a portion of your money here (e.g. ₹1,000). The app divides and locks it across your savings buckets.
              </p>
            </div>

            <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setDepositSplitMode('auto')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  depositSplitMode === 'auto'
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                ⚡ Auto-Split Buckets
              </button>
              <button
                type="button"
                onClick={() => setDepositSplitMode('custom')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  depositSplitMode === 'custom'
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                🎯 Custom Type
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-extrabold text-base">₹</span>
              <input
                type="number"
                required
                min="10"
                step="any"
                value={depositAmount}
                onChange={(e) => setDepositAmount(e.target.value)}
                placeholder="Type amount to lock in savings (e.g. 1000, 2500)..."
                className="w-full pl-9 pr-4 py-2.5 bg-white border-2 border-emerald-300 focus:border-emerald-600 rounded-xl font-bold font-mono-numbers text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-xs"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Lock Money in Savings</span>
            </button>
          </div>

          {depositSplitMode === 'custom' && (
            <div className="pt-2 border-t border-emerald-100">
              <p className="text-xs font-bold text-emerald-950 mb-2">
                Specify exact amounts for savings buckets:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {buckets.map((b) => (
                  <div key={b.id} className="bg-white p-2 rounded-xl border border-slate-200">
                    <span className="text-[11px] font-bold text-slate-700 block truncate mb-1">
                      {b.emoji} {b.name}
                    </span>
                    <div className="relative">
                      <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">₹</span>
                      <input
                        type="number"
                        min="0"
                        placeholder="0"
                        value={customSplits[b.id] || ''}
                        onChange={(e) =>
                          setCustomSplits({
                            ...customSplits,
                            [b.id]: e.target.value
                          })
                        }
                        className="w-full pl-6 pr-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold font-mono-numbers text-slate-900 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </form>
      </div>

      {/* Buckets Grid */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
              <span>🏦 Segregated Savings Buckets</span>
              <span className="text-xs font-normal text-slate-500">
                ({buckets.length} target goals)
              </span>
            </h3>
            <p className="text-xs text-slate-500">
              {isLocked
                ? 'These funds are locked. Unlock the vault above to withdraw money.'
                : 'Vault is unlocked! You can now withdraw money from any bucket.'}
            </p>
          </div>

          {!isAddingBucket ? (
            <button
              type="button"
              onClick={() => setIsAddingBucket(true)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-xl border border-emerald-200 transition-colors self-start sm:self-auto cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create Goal Bucket</span>
            </button>
          ) : (
            <form onSubmit={handleAddBucket} className="flex items-center gap-1.5">
              <input
                type="text"
                required
                value={newBucketName}
                onChange={(e) => setNewBucketName(e.target.value)}
                placeholder="Bucket name (e.g. Phone EMI)..."
                className="px-2.5 py-1 text-xs border border-emerald-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-300 w-44"
              />
              <button
                type="submit"
                className="px-2.5 py-1 bg-emerald-600 text-white rounded-lg text-xs font-bold hover:bg-emerald-700"
              >
                Add
              </button>
              <button
                type="button"
                onClick={() => setIsAddingBucket(false)}
                className="px-2 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs hover:bg-slate-200"
              >
                Cancel
              </button>
            </form>
          )}
        </div>

        {/* Bucket Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {buckets.map((b) => {
            const pct = totalSaved > 0 ? ((b.allocated || 0) / totalSaved) * 100 : 0;

            return (
              <div
                key={b.id}
                className={`border rounded-2xl p-4 flex flex-col justify-between transition-all group relative ${
                  isLocked
                    ? 'bg-slate-50/70 border-slate-200/90'
                    : 'bg-emerald-50/40 border-emerald-200 hover:shadow-xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-xl flex-shrink-0">{b.emoji}</span>
                      <h4 className="text-xs font-bold text-slate-800 truncate" title={b.name}>
                        {b.name}
                      </h4>
                    </div>

                    {!isLocked && (
                      <button
                        type="button"
                        onClick={() => handleDeleteBucket(b.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-rose-600 transition-opacity"
                        title="Delete bucket"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="text-xl font-black font-mono-numbers text-slate-900 mt-1">
                    {formatINR(b.allocated || 0)}
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-200/60 flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-slate-500">
                    {Math.round(pct)}% of vault
                  </span>

                  {isLocked ? (
                    <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                      <Lock className="w-3 h-3" /> Locked
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled={b.allocated <= 0}
                      onClick={() => setWithdrawBucket(b)}
                      className="text-[11px] font-bold text-emerald-700 hover:text-emerald-900 bg-white hover:bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200 transition-colors shadow-2xs flex items-center gap-1 cursor-pointer disabled:opacity-40"
                    >
                      <span>Withdraw</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
