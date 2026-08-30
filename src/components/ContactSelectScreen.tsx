import React, { useState, useMemo } from 'react';
import { 
  ChevronLeft, 
  Search, 
  QrCode, 
  UserPlus, 
  ChevronRight, 
  UserCheck, 
  Share2,
  X,
  PhoneCall
} from 'lucide-react';
import { Contact } from '../types';

interface ContactSelectScreenProps {
  contacts: Contact[];
  onSelectContact: (contact: Contact) => void;
  onBack: () => void;
  onPayUnsaved: () => void;
  onOpenQRScanner?: () => void;
}

export const ContactSelectScreen: React.FC<ContactSelectScreenProps> = ({
  contacts,
  onSelectContact,
  onBack,
  onPayUnsaved,
  onOpenQRScanner,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [invitedId, setInvitedId] = useState<string | null>(null);

  // Helper to format any raw phone input to clean standard display
  const formatPhoneInput = (input: string) => {
    const digitsOnly = input.replace(/\D/g, '');
    if (digitsOnly.startsWith('966') && digitsOnly.length >= 11) {
      const rest = digitsOnly.slice(3);
      return `+966 ${rest.slice(0, 2)} ${rest.slice(2, 5)} ${rest.slice(5)}`;
    }
    if (digitsOnly.startsWith('05') && digitsOnly.length >= 10) {
      return `+966 ${digitsOnly.slice(1, 3)} ${digitsOnly.slice(3, 6)} ${digitsOnly.slice(6)}`;
    }
    if (digitsOnly.startsWith('5') && digitsOnly.length >= 9) {
      return `+966 ${digitsOnly.slice(0, 2)} ${digitsOnly.slice(2, 5)} ${digitsOnly.slice(5)}`;
    }
    return input.trim();
  };

  // Direct pay for whatever is in the search query
  const handlePaySearchQuery = (query: string) => {
    if (!query.trim()) {
      onPayUnsaved();
      return;
    }
    const cleanQuery = query.trim();
    const formatted = formatPhoneInput(cleanQuery);
    const hasDigits = /\d/.test(cleanQuery);

    const directContact: Contact = {
      id: `direct-${Date.now()}`,
      name: hasDigits ? formatted : cleanQuery,
      phone: formatted,
      initials: hasDigits ? 'SA' : cleanQuery.slice(0, 2).toUpperCase(),
      isRegistered: true,
      color: '#007a53',
    };

    onSelectContact(directContact);
  };

  // Filter contacts by search query
  const filteredContacts = useMemo(() => {
    if (!searchQuery.trim()) return contacts;
    const q = searchQuery.toLowerCase().replace(/\s+/g, '');
    return contacts.filter((c) => {
      const nameMatch = c.name.toLowerCase().includes(searchQuery.toLowerCase());
      const phoneMatch = c.phone.replace(/\s+/g, '').includes(q);
      return nameMatch || phoneMatch;
    });
  }, [contacts, searchQuery]);

  // Group contacts alphabetically
  const groupedContacts = useMemo(() => {
    const groups: { [key: string]: Contact[] } = {};
    filteredContacts.forEach((contact) => {
      const firstLetter = contact.name.charAt(0).toUpperCase();
      if (!groups[firstLetter]) {
        groups[firstLetter] = [];
      }
      groups[firstLetter].push(contact);
    });
    return groups;
  }, [filteredContacts]);

  const sortedLetters = Object.keys(groupedContacts).sort();
  const alphabetLetters = [
    'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'P', 'R', 'S', 'T', 'U', 'V', 'W', 'Y', 'Z'
  ];

  const handleInvite = (e: React.MouseEvent, contact: Contact) => {
    e.stopPropagation();
    setInvitedId(contact.id);
    setTimeout(() => {
      setInvitedId(null);
    }, 2500);
  };

  const scrollToLetter = (letter: string) => {
    const element = document.getElementById(`section-letter-${letter}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/30 via-slate-50 to-white pb-12">
      {/* Top Header matching Screenshot 2 */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-4 pt-4 pb-3 border-b border-slate-100/80">
        <div className="flex items-center justify-between">
          <button
            id="back-to-home-btn"
            onClick={onBack}
            className="p-1.5 -ml-1.5 rounded-full text-slate-700 hover:bg-slate-100 active:scale-95 transition-all"
            title="Back"
          >
            <ChevronLeft className="w-6 h-6 stroke-[2.2]" />
          </button>

          <h1 className="text-base font-bold text-slate-900 tracking-tight">
            Transfer money
          </h1>

          <div className="w-6"></div> {/* balance spacer */}
        </div>

        {/* Search Bar matching Screenshot 2 */}
        <div className="mt-3 relative flex items-center">
          <div className="absolute left-3.5 text-slate-400 pointer-events-none">
            <Search className="w-4 h-4" strokeWidth={2} />
          </div>
          <input
            id="contact-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name or phone nu..."
            className="w-full bg-slate-100/90 text-slate-800 text-sm rounded-xl pl-9 pr-10 py-2.5 outline-none border border-transparent focus:border-slate-300 focus:bg-white transition-all placeholder:text-slate-400"
          />
          {searchQuery ? (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 text-slate-400 hover:text-slate-600 p-0.5"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <button
              id="qr-scan-btn"
              onClick={onOpenQRScanner}
              className="absolute right-3 text-slate-500 hover:text-slate-700 p-0.5"
              title="Scan QR Code"
            >
              <QrCode className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Direct Quick Pay Option when searching a number */}
      {searchQuery.trim() && (
        <div className="px-4 pt-2.5 pb-1">
          <button
            id="direct-pay-searched-number-btn"
            onClick={() => handlePaySearchQuery(searchQuery)}
            className="w-full bg-emerald-50/90 border border-emerald-200/90 rounded-2xl p-3.5 flex items-center gap-3.5 hover:bg-emerald-100/80 active:scale-[0.99] transition-all text-left group shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-[#007a53] text-white flex items-center justify-center shadow-sm shrink-0">
              <PhoneCall className="w-5 h-5 stroke-[2]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#007a53]">
                  Direct Transfer
                </span>
                <span className="text-[10px] bg-emerald-200/70 text-emerald-900 font-bold px-1.5 py-0.5 rounded">
                  No retyping needed
                </span>
              </div>
              <p className="text-sm font-extrabold text-slate-900 truncate mt-0.5">
                Send to {formatPhoneInput(searchQuery)}
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-[#007a53] group-hover:translate-x-0.5 transition-transform shrink-0" />
          </button>
        </div>
      )}

      {/* Pay Unsaved Phone Number Action Card matching Screenshot 2 */}
      {!searchQuery.trim() && (
        <div className="px-4 pt-3 pb-1">
          <button
            id="pay-unsaved-btn"
            onClick={onPayUnsaved}
            className="w-full stc-card rounded-2xl p-3.5 flex items-center gap-3.5 hover:shadow-md active:scale-[0.99] transition-all text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-[#007a53]/10 group-hover:text-[#007a53] transition-colors">
              <PhoneCall className="w-5 h-5 stroke-[1.8]" />
            </div>
            <div className="flex-1">
              <span className="text-sm font-bold text-slate-800 group-hover:text-slate-950">
                Pay unsaved phone number
              </span>
              <p className="text-[11px] text-slate-500">
                Send money directly using any Saudi or mobile number
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      )}

      {/* Contact List Container with Alphabet Index */}
      <div className="relative flex px-4 pt-2">
        <div className="flex-1 pr-6 space-y-4">
          {sortedLetters.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              <p className="text-sm font-medium">No contacts match "{searchQuery}"</p>
              <button
                id="send-searched-number-empty-state-btn"
                onClick={() => handlePaySearchQuery(searchQuery)}
                className="mt-3 inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#007a53] text-white text-xs font-bold rounded-xl hover:bg-[#006847] active:scale-95 shadow-md shadow-emerald-700/20 transition-all cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>Send to "{formatPhoneInput(searchQuery)}" directly</span>
              </button>
            </div>
          ) : (
            sortedLetters.map((letter) => (
              <div key={letter} id={`section-letter-${letter}`} className="space-y-2">
                {/* Section Letter Header matching Screenshot 2 */}
                <h3 className="text-sm font-bold text-slate-800 px-1 pt-2">
                  {letter}
                </h3>

                {/* Contact Cards in Group */}
                <div className="space-y-2">
                  {groupedContacts[letter].map((contact) => (
                    <div
                      key={contact.id}
                      id={`contact-item-${contact.id}`}
                      onClick={() => {
                        if (contact.isRegistered) {
                          onSelectContact(contact);
                        }
                      }}
                      className={`stc-card-solid rounded-2xl p-3 flex items-center justify-between transition-all ${
                        contact.isRegistered 
                          ? 'cursor-pointer hover:shadow-md hover:border-slate-300/80 active:scale-[0.99]' 
                          : 'opacity-90'
                      }`}
                    >
                      {/* Avatar + Info */}
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        {contact.avatar ? (
                          <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 border border-slate-200 shadow-sm">
                            <img
                              src={contact.avatar}
                              alt={contact.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : (
                          <div
                            className="w-11 h-11 rounded-full shrink-0 flex items-center justify-center text-white font-bold text-sm shadow-sm"
                            style={{ backgroundColor: contact.color || '#D97706' }}
                          >
                            {contact.initials}
                          </div>
                        )}

                        <div className="min-w-0 flex-1 pr-2">
                          <div className="flex items-center gap-1.5">
                            <p className="text-sm font-bold text-slate-900 truncate">
                              {contact.name}
                            </p>
                            {contact.isRegistered && (
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" title="STC Pay Registered User"></span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 font-medium tracking-tight mt-0.5">
                            {contact.phone}
                          </p>
                        </div>
                      </div>

                      {/* Right Action: Chevron for registered, Invite button for non-registered */}
                      <div className="shrink-0">
                        {contact.isRegistered ? (
                          <div className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700">
                            <ChevronRight className="w-5 h-5" />
                          </div>
                        ) : (
                          <button
                            id={`invite-btn-${contact.id}`}
                            onClick={(e) => handleInvite(e, contact)}
                            className={`px-3 py-1 text-xs font-semibold rounded-lg border transition-all ${
                              invitedId === contact.id
                                ? 'bg-emerald-50 border-emerald-300 text-[#007a53]'
                                : 'bg-slate-50/80 border-slate-200 text-slate-700 hover:bg-slate-100 active:scale-95'
                            }`}
                          >
                            {invitedId === contact.id ? 'Sent ✓' : 'Invite'}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Alphabet Index Scrubber on Far Right matching Screenshot 2 */}
        <div className="fixed right-1.5 top-32 bottom-20 flex flex-col justify-center items-center gap-0.5 text-[10px] font-bold text-slate-500 select-none z-10">
          {alphabetLetters.map((l) => (
            <button
              key={l}
              onClick={() => scrollToLetter(l)}
              className="w-4 h-3.5 flex items-center justify-center hover:text-[#007a53] active:scale-125 transition-transform"
            >
              {l}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
