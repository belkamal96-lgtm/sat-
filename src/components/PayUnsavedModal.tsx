import React, { useState } from 'react';
import { 
  X, 
  Phone, 
  User, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2 
} from 'lucide-react';
import { motion } from 'motion/react';
import { Contact } from '../types';

interface PayUnsavedModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProceedToTransfer: (contact: Contact) => void;
}

export const PayUnsavedModal: React.FC<PayUnsavedModalProps> = ({
  isOpen,
  onClose,
  onProceedToTransfer,
}) => {
  const [name, setName] = useState('');
  const [countryCode, setCountryCode] = useState('+966');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  if (!isOpen) return null;

  const handleProceed = () => {
    if (!phoneNumber.trim()) return;

    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      const cleanPhone = `${countryCode} ${phoneNumber.replace(/\s+/g, '')}`;
      const contactName = name.trim() || `User ${phoneNumber.slice(-4)}`;
      
      const newContact: Contact = {
        id: `unsaved-${Date.now()}`,
        name: contactName,
        phone: cleanPhone,
        initials: contactName.slice(0, 2).toUpperCase(),
        isRegistered: true,
        color: '#007a53',
      };

      onProceedToTransfer(newContact);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      />

      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 280 }}
        className="relative w-full max-w-md bg-white rounded-t-3xl p-5 shadow-2xl z-10 space-y-4"
      >
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto"></div>

        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Pay unsaved phone number
            </h3>
            <p className="text-xs text-slate-500">
              Instant transfer to any STC Pay or SARIE linked mobile
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          {/* Phone input with country code */}
          <div>
            <label className="text-xs font-bold text-slate-700">
              Mobile Number <span className="text-rose-500">*</span>
            </label>
            <div className="mt-1 flex gap-2">
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className="bg-slate-100 text-slate-800 text-sm font-bold rounded-xl px-3 py-3 border border-slate-200 outline-none"
              >
                <option value="+966">🇸🇦 +966 (KSA)</option>
                <option value="+971">🇦🇪 +971 (UAE)</option>
                <option value="+965">🇰🇼 +965 (KWT)</option>
                <option value="+973">🇧🇭 +973 (BHR)</option>
                <option value="+974">🇶🇦 +974 (QAT)</option>
                <option value="+968">🇴🇲 +968 (OMN)</option>
                <option value="+91">🇮🇳 +91 (IND)</option>
                <option value="+1">🇺🇸 +1 (USA)</option>
                <option value="+44">🇬🇧 +44 (UK)</option>
              </select>

              <input
                id="unsaved-phone-input"
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="50 123 4567"
                className="flex-1 bg-slate-100 text-slate-900 font-bold text-base rounded-xl px-3.5 py-3 border border-slate-200 outline-none focus:border-slate-400 focus:bg-white transition-all placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Optional recipient name */}
          <div>
            <label className="text-xs font-bold text-slate-700">
              Recipient Name (Optional)
            </label>
            <input
              id="unsaved-name-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Abrar Safami, Grocery store"
              className="w-full mt-1 bg-slate-100 text-slate-900 font-medium text-sm rounded-xl px-3.5 py-3 border border-slate-200 outline-none focus:border-slate-400 focus:bg-white transition-all placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center gap-2 p-3 bg-emerald-50 text-emerald-800 rounded-xl text-xs">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-[#007a53]" />
            <span>Number will be securely verified across STC Pay and local SARIE routing.</span>
          </div>

          {/* Action button */}
          <div className="pt-2">
            <button
              id="proceed-unsaved-transfer-btn"
              type="button"
              onClick={handleProceed}
              disabled={!phoneNumber.trim() || isVerifying}
              className={`w-full py-4 rounded-2xl text-base font-bold text-white shadow-lg transition-all flex items-center justify-center gap-2 ${
                phoneNumber.trim() && !isVerifying
                  ? 'bg-[#007a53] hover:bg-[#006847] shadow-emerald-700/20 active:scale-[0.99] cursor-pointer'
                  : 'bg-slate-300 text-slate-500 cursor-not-allowed'
              }`}
            >
              {isVerifying ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Verifying Account...</span>
                </div>
              ) : (
                <>
                  <span>Continue to Transfer</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
