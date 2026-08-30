import React, { useState } from 'react';
import { 
  Plus, 
  Send, 
  Landmark, 
  Mail, 
  Receipt, 
  Globe, 
  ChevronUp, 
  ChevronDown,
  ArrowUpRight, 
  ArrowDownLeft, 
  Sparkles, 
  CreditCard,
  ShieldCheck,
  ChevronRight,
  TrendingUp,
  History
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Transaction, WalletAccount } from '../types';

interface HomeScreenProps {
  wallet: WalletAccount;
  transactions: Transaction[];
  onStartTransfer: () => void;
  onOpenAddMoney: () => void;
  onOpenRiyadhSeason: () => void;
  onOpenEidiya: () => void;
  onOpenQattah: () => void;
  onOpenInternational: () => void;
  onSelectTransaction: (txn: Transaction) => void;
  onOpenCards: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  wallet,
  transactions,
  onStartTransfer,
  onOpenAddMoney,
  onOpenRiyadhSeason,
  onOpenEidiya,
  onOpenQattah,
  onOpenInternational,
  onSelectTransaction,
  onOpenCards,
}) => {
  const [activeDot, setActiveDot] = useState(0);
  const [showRecentSheet, setShowRecentSheet] = useState(false);

  // Format balance into whole and decimal parts with comma separators
  const formattedBalance = wallet.balance.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const [wholePart, decimalPart] = formattedBalance.split('.');

  const quickActions = [
    {
      id: 'add-money',
      title: 'Add money',
      icon: Plus,
      iconBox: (
        <div className="w-10 h-10 rounded-xl bg-slate-100/90 flex items-center justify-center text-slate-800 shadow-sm border border-slate-200/60">
          <div className="relative">
            <CreditCard className="w-5 h-5" strokeWidth={1.8} />
            <span className="absolute -top-1.5 -right-1.5 bg-[#007a53] text-white rounded-full p-0.5">
              <Plus className="w-2.5 h-2.5 stroke-[3]" />
            </span>
          </div>
        </div>
      ),
      badge: null,
      onClick: onOpenAddMoney,
    },
    {
      id: 'transfer-contact',
      title: 'Transfer to contact',
      icon: Send,
      iconBox: (
        <div className="w-10 h-10 rounded-xl bg-slate-100/90 flex items-center justify-center text-slate-800 shadow-sm border border-slate-200/60">
          <div className="border border-slate-700 rounded-md p-1">
            <Send className="w-4 h-4 text-slate-800" strokeWidth={2} />
          </div>
        </div>
      ),
      badge: null,
      onClick: onStartTransfer,
    },
    {
      id: 'riyadh-season',
      title: 'Riyadh season',
      icon: Landmark,
      iconBox: (
        <div className="w-10 h-10 rounded-xl bg-slate-100/90 flex items-center justify-center text-slate-800 shadow-sm border border-slate-200/60">
          <Landmark className="w-5 h-5 text-slate-800" strokeWidth={1.8} />
        </div>
      ),
      badge: 'New',
      onClick: onOpenRiyadhSeason,
    },
    {
      id: 'eidiya',
      title: 'Eidiya',
      icon: Mail,
      iconBox: (
        <div className="w-10 h-10 rounded-xl bg-slate-100/90 flex items-center justify-center text-slate-800 shadow-sm border border-slate-200/60">
          <Mail className="w-5 h-5 text-slate-800" strokeWidth={1.8} />
        </div>
      ),
      badge: 'New',
      onClick: onOpenEidiya,
    },
    {
      id: 'qattah',
      title: 'Qattah\n(money split)',
      icon: Receipt,
      iconBox: (
        <div className="w-10 h-10 rounded-xl bg-slate-100/90 flex items-center justify-center text-slate-800 shadow-sm border border-slate-200/60">
          <Receipt className="w-5 h-5 text-slate-800" strokeWidth={1.8} />
        </div>
      ),
      badge: null,
      onClick: onOpenQattah,
    },
    {
      id: 'intl-transfer',
      title: 'International\ntransfer',
      icon: Globe,
      iconBox: (
        <div className="w-10 h-10 rounded-xl bg-slate-100/90 flex items-center justify-center text-slate-800 shadow-sm border border-slate-200/60">
          <Globe className="w-5 h-5 text-slate-800" strokeWidth={1.8} />
        </div>
      ),
      badge: null,
      onClick: onOpenInternational,
    },
  ];

  return (
    <div className="pb-24 px-4 space-y-4">
      {/* Current Balance Section matching Screenshot 1 */}
      <div className="text-center pt-2 pb-2">
        <button
          id="current-balance-header-btn"
          onClick={onOpenAddMoney}
          className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-700 text-sm font-medium transition-colors"
        >
          <span>Current balance</span>
          <span className="w-4 h-4 rounded-[4px] bg-[#007a53] text-white flex items-center justify-center text-xs font-bold leading-none">
            +
          </span>
        </button>

        <div className="mt-1 flex items-baseline justify-center gap-1.5 flex-wrap">
          <span className="text-lg font-bold text-slate-800 tracking-tight">
            {wallet.currency}
          </span>
          <div className="flex items-baseline">
            <span className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
              {wholePart}
            </span>
            <span className="text-xl font-bold text-slate-800 ml-0.5">
              .{decimalPart}
            </span>
          </div>
        </div>
      </div>

      {/* 6 Quick Action Grid matching Screenshot 1 */}
      <div className="grid grid-cols-2 gap-3">
        {quickActions.map((action) => (
          <button
            key={action.id}
            id={`quick-action-${action.id}`}
            onClick={action.onClick}
            className="stc-card relative rounded-2xl p-4 flex flex-col items-center justify-center text-center gap-2 hover:shadow-md hover:border-slate-300/80 active:scale-[0.98] transition-all duration-150 group min-h-[128px]"
          >
            {/* "New" Badge top right */}
            {action.badge && (
              <span className="absolute top-2.5 right-2.5 px-2 py-0.5 text-[10px] font-semibold tracking-wide bg-emerald-100/90 text-emerald-800 rounded-md border border-emerald-200/60">
                {action.badge}
              </span>
            )}

            {action.iconBox}

            <span className="text-xs font-semibold text-slate-800 leading-tight whitespace-pre-line group-hover:text-slate-950">
              {action.title}
            </span>
          </button>
        ))}
      </div>

      {/* Pagination dots (3 dots) */}
      <div className="flex items-center justify-center gap-1.5 py-1">
        {[0, 1, 2].map((idx) => (
          <button
            key={idx}
            onClick={() => setActiveDot(idx)}
            className={`transition-all duration-200 rounded-full ${
              activeDot === idx 
                ? 'w-2 h-2 bg-slate-900' 
                : 'w-1.5 h-1.5 bg-slate-300 hover:bg-slate-400'
            }`}
            aria-label={`Page ${idx + 1}`}
          />
        ))}
      </div>

      {/* Floating pull-up expand button matching Screenshot 1 */}
      <div className="flex justify-center -mt-1 mb-1">
        <button
          id="pull-up-history-btn"
          onClick={() => setShowRecentSheet(!showRecentSheet)}
          className="w-10 h-10 rounded-full bg-white shadow-md border border-slate-100 flex items-center justify-center text-slate-700 hover:bg-slate-50 active:scale-95 transition-all"
          title={showRecentSheet ? "Hide transactions" : "View recent transactions"}
        >
          {showRecentSheet ? (
            <ChevronDown className="w-5 h-5 text-slate-700 stroke-[2.5]" />
          ) : (
            <ChevronUp className="w-5 h-5 text-slate-700 stroke-[2.5]" />
          )}
        </button>
      </div>

      {/* Promo Banner Card matching Screenshot 1: STC pay card */}
      <div 
        onClick={onOpenCards}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-700 to-purple-900 text-white p-4 shadow-md cursor-pointer hover:shadow-lg transition-all group"
      >
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full backdrop-blur-sm">
                0.5% Cashback
              </span>
              <span className="text-[11px] text-emerald-100 font-medium">
                • Instant Mada
              </span>
            </div>
            <h4 className="text-base font-bold mt-1 text-white tracking-tight">
              stc pay card
            </h4>
            <p className="text-xs text-white/80 font-medium mt-0.5">
              Order your physical card or create digital cards instantly
            </p>
          </div>

          <div className="relative flex items-center">
            {/* Visual stacked mini cards */}
            <div className="w-14 h-9 rounded-md bg-emerald-800 border border-white/30 shadow-md rotate-[-8deg] translate-x-3 translate-y-1 flex items-center justify-center">
              <span className="text-[8px] font-bold text-white/90">mada</span>
            </div>
            <div className="w-14 h-9 rounded-md bg-purple-800 border border-white/40 shadow-lg rotate-[4deg] flex items-center justify-center">
              <span className="text-[8px] font-bold text-white">VISA</span>
            </div>
          </div>
        </div>

        {/* Decorative background aura */}
        <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
      </div>

      {/* Recent Activity Drawer / List */}
      <div className="stc-card-solid rounded-2xl p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-slate-600" />
            <h3 className="text-sm font-bold text-slate-800">
              Recent Transactions
            </h3>
          </div>
          <button 
            id="view-all-txns-btn"
            onClick={() => setShowRecentSheet(true)}
            className="text-xs font-semibold text-[#007a53] hover:underline flex items-center gap-0.5"
          >
            <span>View all</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {transactions.length === 0 ? (
          <div className="py-6 text-center text-slate-400 text-xs">
            No transactions yet. Start by transferring to a contact!
          </div>
        ) : (
          <div className="space-y-2.5">
            {transactions.slice(0, 4).map((txn) => {
              const isDebit = txn.type === 'transfer_out' || txn.type === 'merchant_payment';
              return (
                <div
                  key={txn.id}
                  id={`txn-row-${txn.id}`}
                  onClick={() => onSelectTransaction(txn)}
                  className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 active:bg-slate-100 transition-colors cursor-pointer border border-transparent hover:border-slate-100"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                      isDebit 
                        ? 'bg-rose-50 text-rose-600 border border-rose-100' 
                        : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                    }`}>
                      {isDebit ? (
                        <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                      ) : (
                        <ArrowDownLeft className="w-4 h-4 stroke-[2.2]" />
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 leading-tight">
                        {txn.title}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {txn.dateString} • {txn.timeString}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className={`text-xs font-bold ${
                      isDebit ? 'text-slate-900' : 'text-emerald-600'
                    }`}>
                      {isDebit ? '-' : '+'} {txn.amount.toFixed(2)} {txn.currency}
                    </p>
                    <span className="inline-block text-[10px] text-slate-400 capitalize">
                      {txn.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Trust & Security Badge */}
      <div className="flex items-center justify-center gap-2 text-slate-400 text-[11px] py-2">
        <ShieldCheck className="w-4 h-4 text-[#007a53]" />
        <span>Regulated by Saudi Central Bank (SAMA) • 256-bit SSL</span>
      </div>
    </div>
  );
};
