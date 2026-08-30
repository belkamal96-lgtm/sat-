import React, { useState } from 'react';
import { X, Landmark, Ticket, Sparkles, MapPin, Check, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { WalletAccount } from '../types';

interface RiyadhSeasonModalProps {
  isOpen: boolean;
  onClose: () => void;
  wallet: WalletAccount;
  onBuyPass: (zoneName: string, price: number) => void;
}

export const RiyadhSeasonModal: React.FC<RiyadhSeasonModalProps> = ({
  isOpen,
  onClose,
  wallet,
  onBuyPass,
}) => {
  const [selectedZone, setSelectedZone] = useState<{
    id: string;
    title: string;
    location: string;
    price: number;
    cashback: string;
    tag: string;
  }>({
    id: 'z1',
    title: 'Boulevard World Entry Pass',
    location: 'Hittin, Riyadh',
    price: 55.0,
    cashback: '5% Cashback',
    tag: 'Popular',
  });

  const [purchased, setPurchased] = useState(false);

  if (!isOpen) return null;

  const zones = [
    {
      id: 'z1',
      title: 'Boulevard World Entry Pass',
      location: 'Hittin, Riyadh',
      price: 55.0,
      cashback: '5% Cashback',
      tag: 'Popular',
    },
    {
      id: 'z2',
      title: 'Boulevard City VIP Access',
      location: 'Riyadh Boulevard',
      price: 120.0,
      cashback: '10% Cashback',
      tag: 'VIP Experience',
    },
    {
      id: 'z3',
      title: 'Wonder Garden Ticket',
      location: 'King Fahd Rd',
      price: 35.0,
      cashback: '5% Cashback',
      tag: 'Family',
    },
  ];

  const handlePurchase = () => {
    if (wallet.balance < selectedZone.price) return;
    setPurchased(true);
    setTimeout(() => {
      onBuyPass(selectedZone.title, selectedZone.price);
      setPurchased(false);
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
            <span className="text-xs font-bold bg-purple-100 text-[#4f008c] px-2 py-0.5 rounded-md">
              Official Partner
            </span>
            <h3 className="text-lg font-bold text-slate-900">
              Riyadh Season Fast Pay
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {purchased ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-[#007a53] flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>
            <h4 className="text-lg font-bold text-slate-900">
              Ticket Booked & Fast QR Ready!
            </h4>
            <p className="text-xs text-slate-500">
              {selectedZone.price.toFixed(2)} SAR debited with 5% instant cashback
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-2.5">
              {zones.map((zone) => {
                const isSelected = selectedZone.id === zone.id;
                return (
                  <div
                    key={zone.id}
                    onClick={() => setSelectedZone(zone)}
                    className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'border-[#007a53] bg-emerald-50/40 ring-1 ring-[#007a53]'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                        {zone.cashback}
                      </span>
                      <span className="text-xs text-slate-400">{zone.tag}</span>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">{zone.title}</h4>
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5" /> {zone.location}
                        </p>
                      </div>
                      <p className="text-base font-extrabold text-slate-900">
                        {zone.price.toFixed(2)} SAR
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={handlePurchase}
              disabled={wallet.balance < selectedZone.price}
              className="w-full py-4 rounded-2xl bg-[#007a53] hover:bg-[#006847] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Ticket className="w-4 h-4" />
              <span>Book & Pay {selectedZone.price} SAR</span>
            </button>
          </>
        )}
      </motion.div>
    </div>
  );
};
