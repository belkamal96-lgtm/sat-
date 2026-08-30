import React, { useState } from 'react';
import { X, Mail, Gift, Heart, Send, Check, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Contact, WalletAccount } from '../types';

interface EidiyaModalProps {
  isOpen: boolean;
  onClose: () => void;
  contacts: Contact[];
  wallet: WalletAccount;
  onSendEidiya: (recipient: Contact, amount: number, message: string) => void;
}

export const EidiyaModal: React.FC<EidiyaModalProps> = ({
  isOpen,
  onClose,
  contacts,
  wallet,
  onSendEidiya,
}) => {
  const [selectedContact, setSelectedContact] = useState<Contact | null>(contacts[1] || null);
  const [amount, setAmount] = useState('50');
  const [theme, setTheme] = useState<'gold' | 'emerald' | 'purple'>('gold');
  const [greeting, setGreeting] = useState('كل عام وأنتم بخير - Eid Mubarak!');
  const [isSent, setIsSent] = useState(false);

  if (!isOpen) return null;

  const numericAmount = parseFloat(amount) || 0;

  const handleSend = () => {
    if (!selectedContact || numericAmount <= 0 || numericAmount > wallet.balance) return;
    setIsSent(true);

    try {
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.5 },
        colors: ['#f59e0b', '#10b981', '#6366f1'],
      });
    } catch {}

    setTimeout(() => {
      onSendEidiya(selectedContact, numericAmount, greeting);
      setIsSent(false);
      onClose();
    }, 1500);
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
        className="relative w-full max-w-md bg-white rounded-t-3xl p-5 shadow-2xl z-10 space-y-4 max-h-[85vh] overflow-y-auto no-scrollbar"
      >
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto"></div>

        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md">
              Special Gift
            </span>
            <h3 className="text-lg font-bold text-slate-900">
              Send Eidiya Envelope
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSent ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
              <Sparkles className="w-8 h-8 stroke-[2]" />
            </div>
            <h4 className="text-xl font-bold text-slate-900">
              Eidiya Envelope Sent!
            </h4>
            <p className="text-xs text-slate-500">
              {numericAmount.toFixed(2)} SAR delivered with festive animation to {selectedContact?.name}
            </p>
          </div>
        ) : (
          <>
            {/* Gift Envelope Visual */}
            <div className={`rounded-3xl p-5 text-white shadow-lg relative overflow-hidden text-center space-y-2 ${
              theme === 'gold' 
                ? 'bg-gradient-to-tr from-amber-600 via-amber-500 to-yellow-400' 
                : theme === 'emerald'
                ? 'bg-gradient-to-tr from-emerald-800 via-teal-700 to-emerald-600'
                : 'bg-gradient-to-tr from-purple-900 via-indigo-800 to-purple-600'
            }`}>
              <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mx-auto">
                <Gift className="w-5 h-5 text-white" />
              </div>
              <p className="text-xs font-bold tracking-widest uppercase opacity-90">
                Eidiya Digital Gift
              </p>
              <p className="text-2xl font-extrabold tracking-tight">
                {numericAmount.toFixed(2)} SAR
              </p>
              <p className="text-xs font-medium italic opacity-95">
                "{greeting}"
              </p>
            </div>

            {/* Recipient Picker */}
            <div>
              <label className="text-xs font-bold text-slate-700">Recipient</label>
              <select
                value={selectedContact?.id || ''}
                onChange={(e) => {
                  const c = contacts.find((item) => item.id === e.target.value);
                  if (c) setSelectedContact(c);
                }}
                className="w-full mt-1 bg-slate-100 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 outline-none border border-slate-200"
              >
                {contacts.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.phone})
                  </option>
                ))}
              </select>
            </div>

            {/* Amount */}
            <div>
              <label className="text-xs font-bold text-slate-700">Gift Amount (SAR)</label>
              <div className="grid grid-cols-4 gap-2 mt-1">
                {['20', '50', '100', '200'].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAmount(val)}
                    className={`py-2 rounded-xl text-xs font-bold transition-all ${
                      amount === val 
                        ? 'bg-slate-900 text-white' 
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {val} SAR
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleSend}
              disabled={numericAmount <= 0 || numericAmount > wallet.balance}
              className="w-full py-4 rounded-2xl bg-[#007a53] hover:bg-[#006847] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Send Festive Eidiya ({numericAmount} SAR)</span>
            </button>
          </>
        )}
      </motion.div>
    </div>
  );
};
