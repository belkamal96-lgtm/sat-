import React, { useState } from 'react';
import { X, Users, Receipt, Check, Sparkles, Send } from 'lucide-react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Contact, WalletAccount } from '../types';

interface QattahModalProps {
  isOpen: boolean;
  onClose: () => void;
  contacts: Contact[];
  wallet: WalletAccount;
}

export const QattahModal: React.FC<QattahModalProps> = ({
  isOpen,
  onClose,
  contacts,
  wallet,
}) => {
  const [billTitle, setBillTitle] = useState('Dinner at Barn\'s & Shawarma');
  const [totalAmount, setTotalAmount] = useState('120');
  const [selectedContacts, setSelectedContacts] = useState<string[]>(['c2', 'c3', 'c8']);
  const [isSent, setIsSent] = useState(false);

  if (!isOpen) return null;

  const numericTotal = parseFloat(totalAmount) || 0;
  const totalMembers = selectedContacts.length + 1; // including self
  const perPersonShare = totalMembers > 0 ? (numericTotal / totalMembers).toFixed(2) : '0.00';

  const toggleContact = (id: string) => {
    setSelectedContacts((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const handleSendQattah = () => {
    setIsSent(true);
    try {
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.5 },
      });
    } catch {}

    setTimeout(() => {
      setIsSent(false);
      onClose();
    }, 1800);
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
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Qattah (Money Split)
            </h3>
            <p className="text-xs text-slate-500">
              Split bills instantly with your contacts
            </p>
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
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-[#007a53] flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>
            <h4 className="text-lg font-bold text-slate-900">
              Qattah Split Requests Sent!
            </h4>
            <p className="text-xs text-slate-500">
              {perPersonShare} SAR requested from each member
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700">
                  Bill or Event Name
                </label>
                <input
                  type="text"
                  value={billTitle}
                  onChange={(e) => setBillTitle(e.target.value)}
                  className="w-full mt-1 bg-slate-100 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 outline-none border border-slate-200"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700">
                  Total Bill Amount (SAR)
                </label>
                <input
                  type="number"
                  value={totalAmount}
                  onChange={(e) => setTotalAmount(e.target.value)}
                  className="w-full mt-1 bg-slate-100 rounded-xl px-3.5 py-2.5 text-xl font-extrabold text-slate-900 outline-none border border-slate-200"
                />
              </div>

              {/* Per Person Share Calculation Banner */}
              <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200/60 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-slate-600">Per person share</span>
                  <p className="text-xs text-emerald-800 font-medium">({totalMembers} members including you)</p>
                </div>
                <span className="text-lg font-extrabold text-[#007a53]">
                  {perPersonShare} SAR
                </span>
              </div>

              {/* Select Contacts */}
              <div>
                <p className="text-xs font-bold text-slate-700 mb-1.5">
                  Split with Contacts:
                </p>
                <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
                  {contacts.map((contact) => {
                    const isSelected = selectedContacts.includes(contact.id);
                    return (
                      <div
                        key={contact.id}
                        onClick={() => toggleContact(contact.id)}
                        className={`p-2.5 rounded-xl flex items-center justify-between border cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-emerald-50/50 border-[#007a53] text-slate-900'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold shrink-0">
                            {contact.initials}
                          </div>
                          <span className="text-xs font-bold truncate">{contact.name}</span>
                        </div>
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                          isSelected ? 'bg-[#007a53] border-[#007a53] text-white' : 'border-slate-300'
                        }`}>
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              onClick={handleSendQattah}
              className="w-full py-4 rounded-2xl bg-[#007a53] hover:bg-[#006847] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Create Qattah & Send Requests</span>
            </button>
          </>
        )}
      </motion.div>
    </div>
  );
};
