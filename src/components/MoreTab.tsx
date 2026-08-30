import React from 'react';
import { 
  ShieldCheck, 
  Settings, 
  HelpCircle, 
  Smartphone, 
  Bell, 
  Lock, 
  RotateCcw, 
  Globe2, 
  QrCode, 
  FileText,
  LogOut 
} from 'lucide-react';
import { WalletAccount } from '../types';

interface MoreTabProps {
  wallet: WalletAccount;
  onResetBalance: () => void;
  onOpenNotifications: () => void;
}

export const MoreTab: React.FC<MoreTabProps> = ({
  wallet,
  onResetBalance,
  onOpenNotifications,
}) => {
  return (
    <div className="pb-24 px-4 space-y-4 pt-2">
      <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
        Settings & Security
      </h2>

      {/* Security Status Box */}
      <div className="stc-card-solid rounded-2xl p-4 flex items-center gap-3.5 border border-emerald-200 bg-emerald-50/40">
        <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#007a53] flex items-center justify-center">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-slate-900">High Security Tier Active</h4>
          <p className="text-xs text-slate-600">Biometrics & SAMA Real-Time Fraud Protection enabled</p>
        </div>
      </div>

      {/* Actions List */}
      <div className="stc-card-solid rounded-2xl divide-y divide-slate-100 border border-slate-200 shadow-sm">
        <button 
          onClick={onOpenNotifications}
          className="w-full p-3.5 flex items-center justify-between hover:bg-slate-50 text-left transition-colors"
        >
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-slate-600" />
            <div>
              <p className="text-sm font-bold text-slate-900">Notifications & Alerts</p>
              <p className="text-xs text-slate-500">SMS & Push notifications for SARIE transfers</p>
            </div>
          </div>
          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">Enabled</span>
        </button>

        <div className="p-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Globe2 className="w-5 h-5 text-slate-600" />
            <div>
              <p className="text-sm font-bold text-slate-900">Language / اللغة</p>
              <p className="text-xs text-slate-500">English (Default) / العربية</p>
            </div>
          </div>
          <span className="text-xs font-semibold text-slate-600">English</span>
        </div>

        <div className="p-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-slate-600" />
            <div>
              <p className="text-sm font-bold text-slate-900">Daily Transfer Limit</p>
              <p className="text-xs text-slate-500">{wallet.dailyLimit.toLocaleString()} SAR daily</p>
            </div>
          </div>
        </div>

        <button
          onClick={onResetBalance}
          className="w-full p-3.5 flex items-center justify-between hover:bg-rose-50 text-rose-600 text-left transition-colors"
        >
          <div className="flex items-center gap-3">
            <RotateCcw className="w-5 h-5" />
            <div>
              <p className="text-sm font-bold">Reset Demo Wallet Balance</p>
              <p className="text-xs text-rose-500">Restore initial SAR 56,453,567.78 and sample state</p>
            </div>
          </div>
        </button>
      </div>

      <div className="text-center text-xs text-slate-400 pt-2 space-y-1">
        <p>STC Pay App Version 4.8.2 (Build 2026)</p>
        <p>Regulated by Saudi Central Bank (SAMA)</p>
      </div>
    </div>
  );
};
