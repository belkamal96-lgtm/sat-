import React, { useState } from 'react';
import { 
  X, 
  CreditCard, 
  Building2, 
  Smartphone, 
  ArrowRight, 
  Check, 
  ShieldCheck,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { WalletAccount } from '../types';

interface AddMoneyModalProps {
  isOpen: boolean;
  onClose: () => void;
  wallet: WalletAccount;
  onAddFunds: (amount: number, method: string) => void;
}

export const AddMoneyModal: React.FC<AddMoneyModalProps> = ({
  isOpen,
  onClose,
  wallet,
  onAddFunds,
}) => {
  const [amount, setAmount] = useState<string>('100');
  const [selectedMethod, setSelectedMethod] = useState<'mada' | 'apple_pay' | 'bank_transfer'>('mada');
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const numericAmount = parseFloat(amount) || 0;

  const quickAmounts = [50, 100, 200, 500];

  const handleTopUp = () => {
    if (numericAmount <= 0) return;
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setSuccess(true);

      try {
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.5 },
          colors: ['#007a53', '#10b981', '#0048fe'],
        });
      } catch {}

      setTimeout(() => {
        onAddFunds(
          numericAmount,
          selectedMethod === 'apple_pay' ? 'Apple Pay' : selectedMethod === 'mada' ? 'Mada Card (Al Rajhi)' : 'Bank Transfer'
        );
        setSuccess(false);
        onClose();
      }, 1400);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      />

      {/* Sheet Content */}
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 280 }}
        className="relative w-full max-w-md bg-white rounded-t-3xl p-5 shadow-2xl z-10 max-h-[90vh] overflow-y-auto no-scrollbar space-y-4"
      >
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto"></div>

        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Add money to wallet
            </h3>
            <p className="text-xs text-slate-500">
              Current balance: {wallet.balance.toFixed(2)} {wallet.currency}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {success ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-[#007a53] flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>
            <h4 className="text-xl font-bold text-slate-900">
              Money Added Successfully!
            </h4>
            <p className="text-sm font-semibold text-slate-600">
              +{numericAmount.toFixed(2)} {wallet.currency} deposited
            </p>
          </div>
        ) : (
          <>
            {/* Amount input */}
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
              <label className="text-xs font-semibold text-slate-500">
                Deposit Amount
              </label>
              <div className="flex items-baseline justify-between mt-1">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="text-3xl font-extrabold text-slate-900 bg-transparent outline-none w-2/3"
                />
                <span className="text-base font-bold text-slate-600">
                  {wallet.currency}
                </span>
              </div>

              {/* Quick Pills */}
              <div className="grid grid-cols-4 gap-2 mt-3 pt-2 border-t border-slate-200/80">
                {quickAmounts.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setAmount(q.toString())}
                    className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                      numericAmount === q
                        ? 'bg-[#007a53] text-white shadow-sm'
                        : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                    }`}
                  >
                    +{q}
                  </button>
                ))}
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Select Deposit Method
              </p>

              {/* Mada Card */}
              <button
                type="button"
                onClick={() => setSelectedMethod('mada')}
                className={`w-full p-3.5 rounded-2xl flex items-center justify-between border transition-all ${
                  selectedMethod === 'mada'
                    ? 'border-[#007a53] bg-emerald-50/40 ring-1 ring-[#007a53]'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-slate-900">
                      Saved Mada Card
                    </p>
                    <p className="text-xs text-slate-500">
                      Al Rajhi Bank •••• 4192 (Instant)
                    </p>
                  </div>
                </div>
                {selectedMethod === 'mada' && (
                  <Check className="w-5 h-5 text-[#007a53] stroke-[3]" />
                )}
              </button>

              {/* Apple Pay */}
              <button
                type="button"
                onClick={() => setSelectedMethod('apple_pay')}
                className={`w-full p-3.5 rounded-2xl flex items-center justify-between border transition-all ${
                  selectedMethod === 'apple_pay'
                    ? 'border-[#007a53] bg-emerald-50/40 ring-1 ring-[#007a53]'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-slate-900">
                      Apple Pay / Google Pay
                    </p>
                    <p className="text-xs text-slate-500">
                      1-Tap Biometric Checkout
                    </p>
                  </div>
                </div>
                {selectedMethod === 'apple_pay' && (
                  <Check className="w-5 h-5 text-[#007a53] stroke-[3]" />
                )}
              </button>

              {/* Bank Transfer / SADAD */}
              <button
                type="button"
                onClick={() => setSelectedMethod('bank_transfer')}
                className={`w-full p-3.5 rounded-2xl flex items-center justify-between border transition-all ${
                  selectedMethod === 'bank_transfer'
                    ? 'border-[#007a53] bg-emerald-50/40 ring-1 ring-[#007a53]'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-900 text-white flex items-center justify-center">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-slate-900">
                      Bank Transfer (IBAN / SADAD)
                    </p>
                    <p className="text-xs text-slate-500">
                      Local Saudi SARIE fast transfer
                    </p>
                  </div>
                </div>
                {selectedMethod === 'bank_transfer' && (
                  <Check className="w-5 h-5 text-[#007a53] stroke-[3]" />
                )}
              </button>
            </div>

            {/* Action Button */}
            <div className="pt-2">
              <button
                id="submit-add-funds-btn"
                type="button"
                onClick={handleTopUp}
                disabled={numericAmount <= 0 || isProcessing}
                className={`w-full py-4 rounded-2xl text-base font-bold text-white shadow-lg transition-all flex items-center justify-center gap-2 ${
                  numericAmount > 0 && !isProcessing
                    ? 'bg-[#007a53] hover:bg-[#006847] shadow-emerald-700/20 active:scale-[0.99] cursor-pointer'
                    : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                }`}
              >
                {isProcessing ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Processing Deposit...</span>
                  </div>
                ) : (
                  <>
                    <Plus className="w-5 h-5" />
                    <span>Deposit {numericAmount > 0 ? `${numericAmount.toFixed(2)} ${wallet.currency}` : ''}</span>
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
};
