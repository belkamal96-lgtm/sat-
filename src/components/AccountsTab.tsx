import React, { useState } from 'react';
import { 
  Building, 
  Copy, 
  Check, 
  FileSpreadsheet, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownLeft, 
  ShieldCheck, 
  QrCode 
} from 'lucide-react';
import { WalletAccount, Transaction } from '../types';

interface AccountsTabProps {
  wallet: WalletAccount;
  transactions: Transaction[];
  onOpenAddMoney: () => void;
}

export const AccountsTab: React.FC<AccountsTabProps> = ({
  wallet,
  transactions,
  onOpenAddMoney,
}) => {
  const [copiedIban, setCopiedIban] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleCopyIban = () => {
    navigator.clipboard.writeText(wallet.iban.replace(/\s+/g, ''));
    setCopiedIban(true);
    setTimeout(() => setCopiedIban(false), 2000);
  };

  const handleDownloadStatement = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <div className="pb-24 px-4 space-y-4 pt-2">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
          Accounts & IBAN
        </h2>
        <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">
          Primary Wallet
        </span>
      </div>

      {/* Main Account Details Card */}
      <div className="stc-card-solid rounded-3xl p-5 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase">Available Balance</span>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-0.5">
              {wallet.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}{' '}
              <span className="text-base font-bold text-slate-600">{wallet.currency}</span>
            </p>
          </div>
          <button
            onClick={onOpenAddMoney}
            className="px-3.5 py-2 bg-[#007a53] text-white text-xs font-bold rounded-xl hover:bg-[#006847] shadow-sm transition-all"
          >
            + Top Up
          </button>
        </div>

        {/* IBAN Card */}
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
            <span>Saudi National IBAN (SARIE)</span>
            <span className="text-[#007a53] font-bold">Active</span>
          </div>

          <div className="flex items-center justify-between">
            <p className="font-mono text-sm font-bold text-slate-900 tracking-wider">
              {wallet.iban}
            </p>
            <button
              onClick={handleCopyIban}
              className="p-1.5 bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors shadow-xs"
              title="Copy IBAN"
            >
              {copiedIban ? <Check className="w-4 h-4 text-[#007a53]" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <p className="text-[10px] text-slate-400">
            Linked to Arab National Bank (ANB) / STC Bank infrastructure
          </p>
        </div>
      </div>

      {/* Quick Statements & Export */}
      <div className="stc-card-solid rounded-2xl p-4 flex items-center justify-between border border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#4f008c] flex items-center justify-center">
            <FileSpreadsheet className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">Official Bank Statement</p>
            <p className="text-xs text-slate-500">August 2026 e-Statement (PDF/CSV)</p>
          </div>
        </div>
        <button
          onClick={handleDownloadStatement}
          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-colors"
        >
          {downloaded ? 'Downloaded ✓' : 'Download'}
        </button>
      </div>

      {/* Spending Insights by category */}
      <div className="stc-card-solid rounded-2xl p-4 border border-slate-200 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-bold text-slate-900">Spending Overview</h4>
          <span className="text-xs text-slate-500">This Month</span>
        </div>

        <div className="space-y-2.5">
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-600">Transfers & Friends</span>
              <span className="text-slate-900">320.00 SAR (65%)</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="w-[65%] h-full bg-[#0048fe] rounded-full"></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-600">Entertainment & Riyadh Season</span>
              <span className="text-slate-900">110.00 SAR (22%)</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="w-[22%] h-full bg-[#007a53] rounded-full"></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-600">Coffee & Dining</span>
              <span className="text-slate-900">65.00 SAR (13%)</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="w-[13%] h-full bg-amber-500 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
