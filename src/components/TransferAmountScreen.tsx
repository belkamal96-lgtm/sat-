import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, 
  ChevronDown, 
  User, 
  Check, 
  PieChart, 
  Store, 
  Users, 
  Pill, 
  Globe, 
  GraduationCap, 
  UserCheck, 
  Receipt, 
  Gift, 
  X, 
  Lock, 
  Fingerprint, 
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Contact, TransferPurpose, WalletAccount } from '../types';
import { PURPOSE_OPTIONS } from '../data/initialData';

interface TransferAmountScreenProps {
  contact: Contact;
  wallet: WalletAccount;
  onBack: () => void;
  onConfirmTransfer: (data: {
    amount: number;
    purpose: TransferPurpose;
    notes?: string;
  }) => void;
}

export const TransferAmountScreen: React.FC<TransferAmountScreenProps> = ({
  contact,
  wallet,
  onBack,
  onConfirmTransfer,
}) => {
  // Amount state starts at 0 / empty as requested by user
  const [amountStr, setAmountStr] = useState<string>('');
  const [selectedPurpose, setSelectedPurpose] = useState<TransferPurpose | null>(null);
  const [notes, setNotes] = useState<string>('');
  const [showPurposeSheet, setShowPurposeSheet] = useState<boolean>(false);
  const [showPinModal, setShowPinModal] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const amountInputRef = useRef<HTMLInputElement>(null);

  const numericAmount = parseFloat(amountStr) || 0;
  const isInsufficient = numericAmount > wallet.balance;
  const isValidAmount = numericAmount > 0 && !isInsufficient;

  // Auto-focus the amount input so user can start typing immediately
  useEffect(() => {
    if (amountInputRef.current) {
      amountInputRef.current.focus();
    }
  }, []);

  // Validation on amount change
  useEffect(() => {
    if (numericAmount > wallet.balance) {
      setErrorMessage(`Amount exceeds available balance (${wallet.balance.toFixed(2)} ${wallet.currency})`);
    } else {
      setErrorMessage(null);
    }
  }, [amountStr, wallet.balance, wallet.currency]);

  const handleAmountInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    // Allow numbers and at most one dot
    val = val.replace(/[^0-9.]/g, '');
    const parts = val.split('.');
    if (parts.length > 2) {
      val = parts[0] + '.' + parts.slice(1).join('');
    }
    // Limit to 2 decimal places
    if (parts.length === 2 && parts[1].length > 2) {
      val = parts[0] + '.' + parts[1].slice(0, 2);
    }
    setAmountStr(val);
  };

  const handleSelectPurpose = (purpose: TransferPurpose) => {
    setSelectedPurpose(purpose);
    setShowPurposeSheet(false);
  };

  const handleStartConfirmation = () => {
    if (!isValidAmount) return;
    if (!selectedPurpose) {
      setShowPurposeSheet(true);
      return;
    }
    setShowPinModal(true);
  };

  const handleProcessTransaction = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setShowPinModal(false);
      onConfirmTransfer({
        amount: numericAmount,
        purpose: selectedPurpose || 'Family and friends expenses',
        notes: notes.trim() || undefined,
      });
    }, 1100);
  };

  // Helper to render icon for purpose option
  const renderPurposeIcon = (iconName: string) => {
    switch (iconName) {
      case 'PieChart': return <PieChart className="w-5 h-5 text-slate-700" />;
      case 'Store': return <Store className="w-5 h-5 text-slate-700" />;
      case 'Users': return <Users className="w-5 h-5 text-slate-700" />;
      case 'Pill': return <Pill className="w-5 h-5 text-slate-700" />;
      case 'Globe': return <Globe className="w-5 h-5 text-slate-700" />;
      case 'GraduationCap': return <GraduationCap className="w-5 h-5 text-slate-700" />;
      case 'UserCheck': return <UserCheck className="w-5 h-5 text-slate-700" />;
      case 'Receipt': return <Receipt className="w-5 h-5 text-slate-700" />;
      case 'Gift': return <Gift className="w-5 h-5 text-slate-700" />;
      default: return <Receipt className="w-5 h-5 text-slate-700" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/20 via-slate-50 to-white pb-6 flex flex-col justify-between">
      {/* Top Header */}
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-center justify-between">
          <button
            id="transfer-back-btn"
            onClick={onBack}
            className="p-1.5 -ml-1.5 rounded-full text-slate-700 hover:bg-slate-100 active:scale-95 transition-all"
            title="Back"
          >
            <ChevronLeft className="w-6 h-6 stroke-[2.2]" />
          </button>

          <h1 className="text-base font-bold text-slate-900 tracking-tight">
            Transfer to contact
          </h1>

          <div className="w-6"></div>
        </div>
      </div>

      <div className="px-4 space-y-3.5 flex-1 flex flex-col">
        {/* Source Account Selector */}
        <div className="stc-card-solid rounded-2xl p-3.5 flex items-center justify-between border border-slate-200/90 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2b1055] text-white flex items-center justify-center shadow-inner">
              <User className="w-5 h-5 fill-white text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 leading-tight">
                {wallet.name}
              </p>
              <p className="text-xs font-semibold text-slate-500 mt-0.5">
                Available: {wallet.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {wallet.currency}
              </p>
            </div>
          </div>
          <ChevronDown className="w-5 h-5 text-slate-400" />
        </div>

        {/* Transfer Amount Card with Interactive Keyboard Input */}
        <div className="stc-card-solid rounded-2xl p-4 border border-slate-200/90 shadow-sm relative focus-within:border-[#007a53] focus-within:ring-2 focus-within:ring-[#007a53]/15 transition-all">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">
              Transfer amount
            </p>
            <span className="text-[11px] font-semibold text-slate-400">
              Type using your keyboard
            </span>
          </div>

          <div className="flex items-center justify-between mt-1.5 gap-2">
            <div className="flex-1 flex items-center">
              <input
                ref={amountInputRef}
                id="transfer-amount-keyboard-input"
                type="text"
                inputMode="decimal"
                value={amountStr}
                onChange={handleAmountInputChange}
                placeholder="0"
                className="w-full text-4xl font-extrabold text-slate-900 tracking-tight bg-transparent outline-none placeholder:text-slate-300"
              />
              <span className="text-2xl font-bold text-slate-400 -ml-1">
                {amountStr.includes('.') ? '' : '.00'}
              </span>
            </div>

            <span className="text-lg font-extrabold text-slate-500 tracking-wider shrink-0 bg-slate-100 px-2.5 py-1 rounded-lg">
              {wallet.currency}
            </span>
          </div>

          {/* Quick preset amount chips */}
          <div className="flex gap-2 mt-3 pt-2.5 border-t border-slate-100">
            {['20', '50', '100'].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setAmountStr(preset)}
                className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all ${
                  amountStr === preset
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                +{preset} SAR
              </button>
            ))}
            <button
              type="button"
              onClick={() => setAmountStr(wallet.balance.toFixed(2))}
              className="py-1.5 px-3 rounded-lg text-xs font-bold bg-emerald-50 text-[#007a53] hover:bg-emerald-100 ml-auto transition-colors"
            >
              Max Balance
            </button>
          </div>

          {errorMessage && (
            <div className="mt-2.5 flex items-center gap-1.5 text-xs font-semibold text-rose-600 bg-rose-50 p-2 rounded-lg">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}
        </div>

        {/* Recipient Details Card */}
        <div className="stc-card-solid rounded-2xl p-4 border border-slate-200/90 shadow-sm space-y-3.5">
          {/* Recipient info */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <p className="text-sm font-bold text-slate-900">
                {contact.name}
              </p>
              <p className="text-xs text-slate-500 font-medium tracking-tight mt-0.5">
                {contact.phone}
              </p>
            </div>

            {contact.avatar ? (
              <div className="w-11 h-11 rounded-full overflow-hidden border border-slate-200 shadow-sm">
                <img
                  src={contact.avatar}
                  alt={contact.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm"
                style={{ backgroundColor: contact.color || '#D97706' }}
              >
                {contact.initials}
              </div>
            )}
          </div>

          {/* Purpose of transfer selector */}
          <div>
            <button
              id="select-purpose-field-btn"
              type="button"
              onClick={() => setShowPurposeSheet(true)}
              className="w-full text-left focus:outline-none group cursor-pointer"
            >
              <p className="text-xs font-medium text-slate-500 group-hover:text-slate-700">
                Purpose of transfer
              </p>
              <div className="mt-1 flex items-center justify-between py-1.5 border-b border-slate-200 group-hover:border-slate-400 transition-colors">
                <span className={`text-sm font-semibold ${selectedPurpose ? 'text-slate-900' : 'text-slate-400'}`}>
                  {selectedPurpose || 'Select purpose'}
                </span>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </div>
            </button>
          </div>

          {/* Notes (optional) */}
          <div>
            <label className="text-xs font-medium text-slate-500">
              Notes (optional)
            </label>
            <input
              id="transfer-notes-input"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Dinner share, Rent, Gift"
              className="w-full mt-1 py-1 text-sm font-medium text-slate-900 border-b border-slate-200 outline-none focus:border-slate-800 transition-colors bg-transparent placeholder:text-slate-300"
            />
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-auto pt-4 pb-2">
          <button
            id="confirm-transfer-submit-btn"
            onClick={handleStartConfirmation}
            disabled={!isValidAmount}
            className={`w-full py-4 rounded-2xl text-base font-bold text-white shadow-lg transition-all flex items-center justify-center gap-2 ${
              isValidAmount 
                ? 'bg-[#007a53] hover:bg-[#006847] active:scale-[0.99] shadow-emerald-700/20 cursor-pointer' 
                : 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Confirm & Transfer ({numericAmount.toFixed(2)} SAR)</span>
          </button>
        </div>
      </div>

      {/* Purpose of Transfer Bottom Sheet Modal */}
      <AnimatePresence>
        {showPurposeSheet && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPurposeSheet(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />

            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 280 }}
              className="relative w-full max-w-md bg-white rounded-t-3xl p-5 shadow-2xl z-10 max-h-[85vh] overflow-y-auto no-scrollbar"
            >
              <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-4"></div>

              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-base font-bold text-slate-900 tracking-tight">
                  Choose the purpose of your transfer
                </h3>
                <button
                  onClick={() => setShowPurposeSheet(false)}
                  className="p-1 text-slate-400 hover:text-slate-600 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Purpose Options List */}
              <div className="py-2 divide-y divide-slate-100">
                {PURPOSE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    id={`purpose-option-${opt.id.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => handleSelectPurpose(opt.id)}
                    className="w-full py-3.5 px-2 flex items-center justify-between hover:bg-slate-50 active:bg-slate-100 rounded-xl transition-colors text-left group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="text-slate-700 group-hover:text-slate-950 transition-colors">
                        {renderPurposeIcon(opt.iconName)}
                      </div>
                      <span className="text-sm font-semibold text-slate-800 group-hover:text-slate-950">
                        {opt.label}
                      </span>
                    </div>

                    {selectedPurpose === opt.id && (
                      <Check className="w-5 h-5 text-[#007a53] stroke-[2.5]" />
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Security Verification / Fast Processing Modal */}
      <AnimatePresence>
        {showPinModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isProcessing && setShowPinModal(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="relative w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl z-10 text-center space-y-4"
            >
              {isProcessing ? (
                <div className="py-8 space-y-4">
                  <div className="w-16 h-16 rounded-full border-4 border-emerald-100 border-t-[#007a53] animate-spin mx-auto"></div>
                  <p className="text-base font-bold text-slate-900">
                    Processing Secure Transfer...
                  </p>
                  <p className="text-xs text-slate-500">
                    Communicating with Saudi Central Bank (SAMA) SARIE network
                  </p>
                </div>
              ) : (
                <>
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-[#007a53] flex items-center justify-center mx-auto shadow-inner">
                    <Fingerprint className="w-8 h-8 stroke-[1.8]" />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Confirm Transfer
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      You are transferring <span className="font-bold text-slate-800">{numericAmount.toFixed(2)} {wallet.currency}</span> to <span className="font-bold text-slate-800">{contact.name}</span>
                    </p>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-3 text-left text-xs space-y-1.5 border border-slate-100">
                    <div className="flex justify-between text-slate-500">
                      <span>Recipient:</span>
                      <span className="font-semibold text-slate-800">{contact.name}</span>
                    </div>
                    <div className="flex justify-between text-slate-500">
                      <span>Mobile:</span>
                      <span className="font-semibold text-slate-800">{contact.phone}</span>
                    </div>
                    <div className="flex justify-between text-slate-500">
                      <span>Purpose:</span>
                      <span className="font-semibold text-slate-800">{selectedPurpose}</span>
                    </div>
                    <div className="flex justify-between text-slate-500">
                      <span>Fee / VAT:</span>
                      <span className="font-semibold text-emerald-600">0.00 SAR (Free)</span>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={() => setShowPinModal(false)}
                      className="flex-1 py-3 bg-slate-100 text-slate-700 font-semibold text-sm rounded-xl hover:bg-slate-200 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      id="security-verify-proceed-btn"
                      onClick={handleProcessTransaction}
                      className="flex-1 py-3 bg-[#007a53] text-white font-bold text-sm rounded-xl hover:bg-[#006847] shadow-md shadow-emerald-700/20 transition-all cursor-pointer"
                    >
                      Authorize
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
