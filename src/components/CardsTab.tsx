import React, { useState } from 'react';
import { 
  CreditCard, 
  Lock, 
  Unlock, 
  Eye, 
  EyeOff, 
  Plus, 
  ShieldCheck, 
  Sparkles, 
  Copy, 
  Check, 
  SlidersHorizontal 
} from 'lucide-react';
import { VirtualCard, WalletAccount } from '../types';
import { INITIAL_CARDS } from '../data/initialData';

interface CardsTabProps {
  wallet: WalletAccount;
}

export const CardsTab: React.FC<CardsTabProps> = ({ wallet }) => {
  const [cards, setCards] = useState<VirtualCard[]>(INITIAL_CARDS);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [revealSensitive, setRevealSensitive] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeCard = cards[activeCardIndex] || cards[0];

  const toggleFreeze = () => {
    setCards((prev) =>
      prev.map((c, i) =>
        i === activeCardIndex ? { ...c, isFrozen: !c.isFrozen } : c
      )
    );
  };

  const handleCopyCardNumber = () => {
    navigator.clipboard.writeText(activeCard.cardNumber.replace(/•/g, '4'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="pb-24 px-4 space-y-4 pt-2">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
          My STC Pay Cards
        </h2>
        <span className="text-xs font-bold text-emerald-700 bg-emerald-100/80 px-2.5 py-1 rounded-full">
          Mada & Visa Platinum
        </span>
      </div>

      {/* Card Switcher Pills */}
      <div className="flex gap-2">
        {cards.map((card, idx) => (
          <button
            key={card.id}
            onClick={() => setActiveCardIndex(idx)}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all ${
              activeCardIndex === idx
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {card.type === 'mada' ? '🇸🇦 Mada Digital' : '💳 Visa Platinum'}
          </button>
        ))}
      </div>

      {/* Interactive Digital Card Visual */}
      <div className={`relative w-full rounded-3xl p-6 text-white shadow-xl bg-gradient-to-tr ${activeCard.color} overflow-hidden border border-white/20 transition-all duration-300 ${
        activeCard.isFrozen ? 'grayscale opacity-75' : ''
      }`}>
        {/* Chip & Logo */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* EMV Chip */}
            <div className="w-10 h-8 rounded-md bg-amber-300/90 border border-amber-400/80 flex items-center justify-center shadow-inner">
              <div className="w-6 h-5 border border-amber-600/40 rounded-sm grid grid-cols-2 gap-0.5"></div>
            </div>
            {/* Contactless */}
            <svg className="w-5 h-5 text-white/80" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" opacity="0.2"/>
              <path d="M7 12c0-2.76 2.24-5 5-5s5 2.24 5 5" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
              <path d="M9.5 12c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
            </svg>
          </div>

          <div className="text-right">
            <span className="text-sm font-extrabold tracking-widest uppercase">
              stc pay
            </span>
            <p className="text-[10px] text-white/80 uppercase font-semibold">
              {activeCard.type === 'mada' ? 'mada debit' : 'visa platinum'}
            </p>
          </div>
        </div>

        {/* Card Number */}
        <div className="mt-8 flex items-center justify-between">
          <p className="text-xl font-mono font-bold tracking-widest">
            {revealSensitive ? '4173 8920 1492 9104' : activeCard.cardNumber}
          </p>
          <button
            onClick={handleCopyCardNumber}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors"
            title="Copy Card Number"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>

        {/* Holder, Expiry & CVV */}
        <div className="mt-6 flex items-end justify-between text-xs">
          <div>
            <span className="text-[9px] uppercase tracking-wider text-white/70 block">
              Card Holder
            </span>
            <p className="font-bold tracking-wider">{activeCard.cardHolder}</p>
          </div>

          <div className="flex gap-4 text-right">
            <div>
              <span className="text-[9px] uppercase tracking-wider text-white/70 block">
                Expires
              </span>
              <p className="font-bold font-mono">{activeCard.expiry}</p>
            </div>
            <div>
              <span className="text-[9px] uppercase tracking-wider text-white/70 block">
                CVV
              </span>
              <p className="font-bold font-mono">
                {revealSensitive ? activeCard.cvv : '•••'}
              </p>
            </div>
          </div>
        </div>

        {/* Frozen Overlay */}
        {activeCard.isFrozen && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center gap-2 text-white font-bold text-sm">
            <Lock className="w-5 h-5" />
            <span>Card is Temporarily Frozen</span>
          </div>
        )}
      </div>

      {/* Card Controls */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={toggleFreeze}
          className={`p-3.5 rounded-2xl flex items-center gap-3 border transition-all ${
            activeCard.isFrozen 
              ? 'bg-emerald-50 border-emerald-300 text-[#007a53]' 
              : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
          }`}
        >
          <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center">
            {activeCard.isFrozen ? <Unlock className="w-4 h-4 text-[#007a53]" /> : <Lock className="w-4 h-4" />}
          </div>
          <div className="text-left">
            <p className="text-xs font-bold">{activeCard.isFrozen ? 'Unfreeze' : 'Freeze Card'}</p>
            <p className="text-[10px] text-slate-500">Instant security</p>
          </div>
        </button>

        <button
          onClick={() => setRevealSensitive(!revealSensitive)}
          className="p-3.5 rounded-2xl bg-white border border-slate-200 text-slate-800 hover:bg-slate-50 flex items-center gap-3 transition-all"
        >
          <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center">
            {revealSensitive ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </div>
          <div className="text-left">
            <p className="text-xs font-bold">{revealSensitive ? 'Hide Details' : 'Show CVV & No'}</p>
            <p className="text-[10px] text-slate-500">Protected view</p>
          </div>
        </button>
      </div>

      {/* Monthly Online Limit Card */}
      <div className="stc-card-solid rounded-2xl p-4 space-y-2 border border-slate-200">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-slate-800">Monthly Spending Limit</span>
          <span className="font-extrabold text-[#007a53]">{activeCard.spendingLimit} SAR</span>
        </div>
        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div className="w-1/4 h-full bg-[#007a53] rounded-full"></div>
        </div>
        <p className="text-[11px] text-slate-500">
          420.00 SAR spent of {activeCard.spendingLimit} SAR limit
        </p>
      </div>
    </div>
  );
};
