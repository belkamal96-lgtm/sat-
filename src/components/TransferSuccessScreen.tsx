import React, { useEffect, useState } from 'react';
import { 
  Check, 
  Share2, 
  FileText, 
  ChevronDown, 
  Download, 
  Copy, 
  CheckCheck,
  ArrowRight,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Contact, Transaction, TransferPurpose } from '../types';

interface TransferSuccessScreenProps {
  transaction: Transaction;
  contact: Contact;
  onDone: () => void;
  onOpenReceipt: () => void;
}

export const TransferSuccessScreen: React.FC<TransferSuccessScreenProps> = ({
  transaction,
  contact,
  onDone,
  onOpenReceipt,
}) => {
  const [copied, setCopied] = useState(false);
  const [showNotification, setShowNotification] = useState(true);

  // Trigger vibrant celebratory confetti immediately on payment confirmation
  useEffect(() => {
    let timer1: NodeJS.Timeout | null = null;
    try {
      // First immediate burst
      confetti({
        particleCount: 60,
        spread: 80,
        origin: { y: 0.35 },
        colors: ['#007a53', '#0048fe', '#4f008c', '#10b981', '#f59e0b'],
      });

      // Side celebratory cannon bursts
      timer1 = setTimeout(() => {
        try {
          confetti({
            particleCount: 40,
            angle: 60,
            spread: 55,
            origin: { x: 0, y: 0.4 },
            colors: ['#007a53', '#10b981', '#3b82f6'],
          });
          confetti({
            particleCount: 40,
            angle: 120,
            spread: 55,
            origin: { x: 1, y: 0.4 },
            colors: ['#4f008c', '#f59e0b', '#007a53'],
          });
        } catch {}
      }, 250);
    } catch {
      // ignore in environments without canvas
    }

    return () => {
      if (timer1) clearTimeout(timer1);
      try {
        confetti.reset();
      } catch {}
    };
  }, []);

  const handleDoneClick = () => {
    try {
      confetti.reset();
    } catch {}
    onDone();
  };

  const handleCopyRef = () => {
    navigator.clipboard.writeText(transaction.referenceNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/20 via-slate-50 to-white pb-8 px-4 flex flex-col justify-between">
      {/* Top Push Notification Banner matching Screenshot 6 */}
      <motion.div
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 20, stiffness: 260 }}
        className="pt-2"
      >
        <div className="bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-lg border border-slate-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            {/* STC Pay Logo icon */}
            <div className="w-8 h-8 rounded-full bg-[#0048fe] flex items-center justify-center text-white shrink-0 shadow-sm ring-2 ring-blue-100">
              <span className="text-[10px] font-black tracking-tighter">stc</span>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-extrabold text-[#4f008c] tracking-wide uppercase">
                  STCPAY
                </span>
                <span className="text-[11px] font-medium text-slate-700 truncate">
                  Debit via wallet transfer {transaction.amount.toFixed(1)} {transaction.currency}...
                </span>
              </div>
              <p className="text-[10px] text-slate-400">
                Just now • Transferred to {contact.name}
              </p>
            </div>
          </div>
          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
        </div>
      </motion.div>

      {/* Main Success Section matching Screenshot 6 */}
      <div className="my-auto py-4 text-center space-y-5">
        {/* Money Transfer Hand Illustration matching Screenshot 6 */}
        <div className="flex justify-center">
          <div className="relative">
            <svg
              className="w-24 h-24 text-slate-800"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Hand Sleeve Pattern */}
              <rect x="24" y="16" width="12" height="14" rx="2" fill="#2b1055" />
              <path d="M26 18L34 26M34 18L26 26" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              
              {/* Stylized Hand holding Note */}
              <path
                d="M36 24C44 26 54 28 62 36C65 39 68 44 65 47C62 50 56 46 52 44L44 40"
                stroke="#1e293b"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M48 29L64 36C67 37.5 70 41 68 43.5C66 46 62 45 58 43"
                stroke="#1e293b"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Currency Bill */}
              <rect
                x="32"
                y="38"
                width="36"
                height="22"
                rx="2"
                fill="#f8fafc"
                stroke="#1e293b"
                strokeWidth="2"
              />
              {/* Bank building icon on bill */}
              <rect x="42" y="44" width="16" height="10" rx="1.5" fill="#007a53" />
              <path d="M50 42L41 46H59L50 42Z" fill="#007a53" />

              {/* Arrows cycle underneath */}
              <path
                d="M38 68H62M62 68L56 63M62 68L56 73"
                stroke="#64748b"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M62 76H38M38 76L44 71M38 76L44 81"
                stroke="#64748b"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Glowing checkmark badge */}
            <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md ring-2 ring-white">
              <Check className="w-4 h-4 stroke-[3]" />
            </div>
          </div>
        </div>

        {/* Heading & Subtitle matching Screenshot 6 */}
        <div className="space-y-1">
          <h2 className="text-2xl font-extrabold text-slate-950 tracking-tight">
            Thank you!
          </h2>
          <p className="text-sm font-medium text-slate-500">
            Your transfer has been succesfull!
          </p>
        </div>

        {/* Transaction Summary Card matching Screenshot 6 */}
        <div className="stc-card-solid rounded-3xl p-5 text-left border border-slate-200/90 shadow-sm space-y-4">
          {/* Row 1: Contacts */}
          <div>
            <p className="text-xs font-semibold text-slate-500">
              Contacts
            </p>
            <p className="text-base font-bold text-slate-900 mt-1">
              {contact.name}
            </p>
          </div>

          <hr className="border-slate-100" />

          {/* Row 2: Amount transferred */}
          <div>
            <p className="text-xs font-semibold text-slate-500">
              Amount transferred
            </p>
            <p className="text-base font-extrabold text-slate-900 mt-1">
              {transaction.amount.toFixed(1)} {transaction.currency}
            </p>
          </div>

          <hr className="border-slate-100" />

          {/* Row 3: Mobile number matching Screenshot 6 (Unblurred as requested) */}
          <div>
            <p className="text-xs font-semibold text-slate-500">
              Mobile number
            </p>
            <p className="text-sm font-bold text-slate-900 tracking-wider mt-1">
              {contact.phone}
            </p>
          </div>

          <hr className="border-slate-100" />

          {/* Row 4: Transaction Reference ID */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500">
                Transaction ID
              </p>
              <p className="text-xs font-bold text-slate-700 tracking-wide mt-0.5">
                {transaction.referenceNumber}
              </p>
            </div>
            <button
              onClick={handleCopyRef}
              className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
              title="Copy Reference Number"
            >
              {copied ? (
                <CheckCheck className="w-4 h-4 text-emerald-600" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Actions matching Screenshot 6 */}
      <div className="space-y-3 pt-2">
        {/* Share Transaction Info Button */}
        <button
          id="share-transaction-info-btn"
          onClick={onOpenReceipt}
          className="w-full py-2.5 flex items-center justify-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors"
        >
          <FileText className="w-4 h-4 text-slate-600 stroke-[2]" />
          <span>Share transaction info</span>
        </button>

        {/* Big Done Button matching Screenshot 6 */}
        <button
          id="transfer-done-btn"
          onClick={handleDoneClick}
          className="w-full py-4 rounded-2xl bg-[#007a53] hover:bg-[#006847] active:scale-[0.99] text-base font-bold text-white shadow-lg shadow-emerald-700/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Done</span>
        </button>
      </div>
    </div>
  );
};
