import React from 'react';
import { X, Bell, ArrowUpRight, ArrowDownLeft, ShieldCheck, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { Transaction } from '../types';

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  transactions: Transaction[];
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  isOpen,
  onClose,
  transactions,
}) => {
  if (!isOpen) return null;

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
            <Bell className="w-5 h-5 text-[#007a53]" />
            <h3 className="text-lg font-bold text-slate-900">
              Notifications & Alerts
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2.5">
          {/* Security alert notification */}
          <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-100 text-[#007a53] flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">
                SARIE Instant Transfer Protection Active
              </p>
              <p className="text-[11px] text-slate-600 mt-0.5">
                Your wallet is secured with SAMA 2-factor authentication & instant SMS alerts.
              </p>
              <span className="text-[10px] text-slate-400 mt-1 block">Today</span>
            </div>
          </div>

          {/* Dynamic transaction notifications */}
          {transactions.map((txn) => {
            const isDebit = txn.type === 'transfer_out' || txn.type === 'merchant_payment';
            return (
              <div
                key={txn.id}
                className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3"
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                  isDebit ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-[#007a53]'
                }`}>
                  {isDebit ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownLeft className="w-4 h-4" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold text-slate-900">
                      {isDebit ? 'Debit Alert' : 'Credit Alert'}
                    </p>
                    <span className="text-[10px] text-slate-400">
                      {txn.timeString}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    {isDebit ? 'Transferred' : 'Received'} {txn.amount.toFixed(2)} {txn.currency} to {txn.recipientName || txn.title}.
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};
