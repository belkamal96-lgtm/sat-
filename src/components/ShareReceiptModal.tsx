import React, { useState } from 'react';
import { 
  X, 
  Download, 
  Share2, 
  Check, 
  Copy, 
  ShieldCheck, 
  Printer, 
  QrCode 
} from 'lucide-react';
import { motion } from 'motion/react';
import { Transaction } from '../types';

interface ShareReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  transaction: Transaction | null;
}

export const ShareReceiptModal: React.FC<ShareReceiptModalProps> = ({
  isOpen,
  onClose,
  transaction,
}) => {
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen || !transaction) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`STC Pay e-Receipt: ${transaction.referenceNumber} - ${transaction.amount} ${transaction.currency}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.94, opacity: 0 }}
        className="relative w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl z-10 space-y-4 max-h-[90vh] overflow-y-auto no-scrollbar"
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black tracking-widest text-[#4f008c] uppercase">
              stc pay
            </span>
            <span className="text-xs font-semibold text-slate-500">
              • Official e-Receipt
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-700 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Receipt Card */}
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/90 text-left space-y-3 relative overflow-hidden">
          {/* Watermark */}
          <div className="absolute -right-4 -bottom-4 text-slate-200/40 text-7xl font-black select-none pointer-events-none">
            STC
          </div>

          <div className="text-center pb-2 border-b border-dashed border-slate-200">
            <h4 className="text-base font-extrabold text-slate-900">
              Transfer Receipt
            </h4>
            <p className="text-[11px] text-slate-500">
              Saudi Payments Network (SARIE) Verified
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Status:</span>
              <span className="font-bold text-[#007a53] flex items-center gap-1">
                <Check className="w-3.5 h-3.5 stroke-[3]" /> Successful
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">Recipient:</span>
              <span className="font-bold text-slate-900">{transaction.recipientName || transaction.title}</span>
            </div>

            {transaction.recipientPhone && (
              <div className="flex justify-between">
                <span className="text-slate-500">Phone:</span>
                <span className="font-semibold text-slate-800">{transaction.recipientPhone}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span className="text-slate-500">Amount:</span>
              <span className="font-extrabold text-slate-900 text-sm">
                {transaction.amount.toFixed(2)} {transaction.currency}
              </span>
            </div>

            {transaction.purpose && (
              <div className="flex justify-between">
                <span className="text-slate-500">Purpose:</span>
                <span className="font-semibold text-slate-800">{transaction.purpose}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span className="text-slate-500">Transfer Fee:</span>
              <span className="font-semibold text-emerald-700">0.00 SAR (Free)</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">VAT (15%):</span>
              <span className="font-semibold text-slate-700">0.00 SAR</span>
            </div>

            <div className="flex justify-between pt-1 border-t border-dashed border-slate-200">
              <span className="text-slate-500">Reference No:</span>
              <span className="font-mono font-bold text-slate-900">{transaction.referenceNumber}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">Date & Time:</span>
              <span className="text-slate-700">{transaction.dateString} • {transaction.timeString}</span>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-slate-200/80">
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-[#007a53]" />
              <span>SAMA Regulated</span>
            </div>
            <div className="text-[10px] text-slate-400 font-mono">
              AUTH-OK
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={handleCopyLink}
            className="py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#007a53]" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Summary</span>
              </>
            )}
          </button>

          <button
            onClick={handleDownload}
            className="py-3 bg-[#007a53] hover:bg-[#006847] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-emerald-700/20 transition-all"
          >
            {downloaded ? (
              <>
                <Check className="w-4 h-4" />
                <span>Saved PDF ✓</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Save Receipt</span>
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
};
