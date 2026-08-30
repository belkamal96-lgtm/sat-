import React from 'react';
import { Store, Percent, Gift, Coffee, ShoppingBag, UtensilsCrossed, Sparkles } from 'lucide-react';

export const StoresTab: React.FC = () => {
  const offers = [
    {
      id: 'o1',
      title: 'Barn\'s Special Coffee',
      discount: '15% Cashback',
      category: 'Cafes',
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=300&auto=format&fit=crop&q=80',
    },
    {
      id: 'o2',
      title: 'Jarir Bookstore',
      discount: '10% Discount on Tech',
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=300&auto=format&fit=crop&q=80',
    },
    {
      id: 'o3',
      title: 'Al Baik Express',
      discount: 'Earn 2x Qitaf Points',
      category: 'Fast Food',
      image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=300&auto=format&fit=crop&q=80',
    }
  ];

  return (
    <div className="pb-24 px-4 space-y-4 pt-2">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
          Partner Stores & Qitaf
        </h2>
        <span className="text-xs font-bold text-[#007a53] bg-emerald-100 px-2.5 py-1 rounded-full">
          1,420 Qitaf Points
        </span>
      </div>

      <div className="stc-card-solid rounded-3xl p-4 bg-gradient-to-r from-purple-900 to-indigo-900 text-white shadow-md">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-purple-200 font-bold uppercase">STC Qitaf Rewards</span>
            <h3 className="text-xl font-extrabold mt-0.5">1,420 Points</h3>
            <p className="text-xs text-purple-200 mt-1">Equivalent to 142.00 SAR in store cash</p>
          </div>
          <button className="px-3.5 py-2 bg-white text-purple-950 font-bold text-xs rounded-xl shadow-sm">
            Redeem
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-800">Popular Cashbacks</h3>
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="stc-card-solid rounded-2xl p-3 flex items-center gap-3.5 border border-slate-200/90 shadow-sm"
          >
            <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-100 shrink-0">
              <img
                src={offer.image}
                alt={offer.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100/90 px-2 py-0.5 rounded-md">
                {offer.discount}
              </span>
              <h4 className="text-sm font-bold text-slate-900 mt-1">{offer.title}</h4>
              <p className="text-xs text-slate-500">{offer.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
