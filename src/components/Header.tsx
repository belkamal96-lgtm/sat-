import React from 'react';
import { Bell, RefreshCw } from 'lucide-react';
import { WalletAccount } from '../types';

interface HeaderProps {
  wallet: WalletAccount;
  onOpenNotifications: () => void;
  onOpenProfile: () => void;
  unreadCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  wallet,
  onOpenNotifications,
  onOpenProfile,
  unreadCount = 2,
}) => {
  return (
    <header className="px-5 pt-4 pb-2 flex items-center justify-between z-20">
      {/* User Avatar & Status */}
      <button 
        id="user-profile-btn"
        onClick={onOpenProfile}
        className="flex items-center gap-3 group focus:outline-none"
        title="View Profile & Settings"
      >
        <div className="relative">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/80 shadow-sm ring-1 ring-slate-200/50">
            <img 
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80" 
              alt="User profile" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
        </div>
      </button>

      {/* STC Pay Logo / Brand Watermark in center */}
      <div className="flex flex-col items-center">
        <span className="text-[11px] font-extrabold tracking-widest text-[#4f008c] uppercase">
          stc pay
        </span>
      </div>

      {/* Notification Bell */}
      <button
        id="notifications-bell-btn"
        onClick={onOpenNotifications}
        className="relative p-2 rounded-full text-slate-700 hover:bg-slate-200/50 active:scale-95 transition-all focus:outline-none"
        title="Notifications"
      >
        <Bell className="w-6 h-6 text-slate-800" strokeWidth={1.8} />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white animate-pulse"></span>
        )}
      </button>
    </header>
  );
};
