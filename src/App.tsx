import React, { useState, useEffect } from 'react';
import { 
  Contact, 
  CurrentScreen, 
  MainTab, 
  Transaction, 
  TransferPurpose, 
  WalletAccount 
} from './types';
import { 
  INITIAL_CONTACTS, 
  INITIAL_TRANSACTIONS, 
  INITIAL_WALLET 
} from './data/initialData';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomeScreen } from './components/HomeScreen';
import { ContactSelectScreen } from './components/ContactSelectScreen';
import { TransferAmountScreen } from './components/TransferAmountScreen';
import { TransferSuccessScreen } from './components/TransferSuccessScreen';
import { AddMoneyModal } from './components/AddMoneyModal';
import { PayUnsavedModal } from './components/PayUnsavedModal';
import { ShareReceiptModal } from './components/ShareReceiptModal';
import { QattahModal } from './components/QattahModal';
import { EidiyaModal } from './components/EidiyaModal';
import { RiyadhSeasonModal } from './components/RiyadhSeasonModal';
import { CardsTab } from './components/CardsTab';
import { AccountsTab } from './components/AccountsTab';
import { StoresTab } from './components/StoresTab';
import { MoreTab } from './components/MoreTab';
import { NotificationsModal } from './components/NotificationsModal';

export default function App() {
  // Wallet State with LocalStorage Persistence
  const [wallet, setWallet] = useState<WalletAccount>(() => {
    const saved = localStorage.getItem('stc_pay_wallet_v3');
    return saved ? JSON.parse(saved) : INITIAL_WALLET;
  });

  // Transactions State
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('stc_pay_transactions_v3');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  // Contacts List
  const [contacts, setContacts] = useState<Contact[]>(() => {
    const saved = localStorage.getItem('stc_pay_contacts_v3');
    return saved ? JSON.parse(saved) : INITIAL_CONTACTS;
  });

  // Navigation & Screen State
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [currentScreen, setCurrentScreen] = useState<CurrentScreen>('home');
  
  // Selected Contact for Transfer
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  // Last completed transaction for success screen
  const [latestTransaction, setLatestTransaction] = useState<Transaction | null>(null);

  // Modals
  const [isAddMoneyOpen, setIsAddMoneyOpen] = useState(false);
  const [isPayUnsavedOpen, setIsPayUnsavedOpen] = useState(false);
  const [isQattahOpen, setIsQattahOpen] = useState(false);
  const [isEidiyaOpen, setIsEidiyaOpen] = useState(false);
  const [isRiyadhSeasonOpen, setIsRiyadhSeasonOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [receiptTransaction, setReceiptTransaction] = useState<Transaction | null>(null);

  // Save to LocalStorage on updates
  useEffect(() => {
    localStorage.setItem('stc_pay_wallet_v3', JSON.stringify(wallet));
  }, [wallet]);

  useEffect(() => {
    localStorage.setItem('stc_pay_transactions_v3', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('stc_pay_contacts_v3', JSON.stringify(contacts));
  }, [contacts]);

  // Handle Initiating a Transfer
  const handleStartTransfer = () => {
    setCurrentScreen('contact_select');
  };

  // Handle Contact Selected -> Proceed to Amount Screen
  const handleSelectContact = (contact: Contact) => {
    setSelectedContact(contact);
    setCurrentScreen('transfer_amount');
  };

  // Handle Unsaved Phone Number Hand-off
  const handleUnsavedContactProceed = (contact: Contact) => {
    // Add to contacts list if not present
    setContacts((prev) => [contact, ...prev]);
    setSelectedContact(contact);
    setCurrentScreen('transfer_amount');
  };

  // Confirm Transfer Execution (Deduct from balance, record transaction)
  const handleConfirmTransfer = (data: {
    amount: number;
    purpose: TransferPurpose;
    notes?: string;
  }) => {
    if (!selectedContact) return;

    const newTxnId = `txn-${Date.now()}`;
    const refNum = `TXN-${Math.floor(10000000 + Math.random() * 90000000)}`;

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const dateStr = 'Today';

    const newTxn: Transaction = {
      id: newTxnId,
      referenceNumber: refNum,
      type: 'transfer_out',
      title: selectedContact.name,
      subtitle: 'Transfer to contact',
      amount: data.amount,
      currency: wallet.currency,
      recipientName: selectedContact.name,
      recipientPhone: selectedContact.phone,
      recipientAvatar: selectedContact.avatar,
      purpose: data.purpose,
      notes: data.notes,
      timestamp: Date.now(),
      dateString: dateStr,
      timeString: timeStr,
      status: 'completed',
      fee: 0.00,
      vat: 0.00,
    };

    // Deduct balance
    setWallet((prev) => ({
      ...prev,
      balance: Math.max(0, prev.balance - data.amount),
      spentToday: prev.spentToday + data.amount,
    }));

    // Prepend to transactions
    setTransactions((prev) => [newTxn, ...prev]);
    setLatestTransaction(newTxn);

    // Switch to Success Screen (Screenshot 6)
    setCurrentScreen('transfer_success');
  };

  // Add Money / Deposit Funds
  const handleAddFunds = (amount: number, method: string) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const newTxn: Transaction = {
      id: `topup-${Date.now()}`,
      referenceNumber: `TXN-${Math.floor(10000000 + Math.random() * 90000000)}`,
      type: 'top_up',
      title: `Deposit via ${method}`,
      subtitle: 'Added money to wallet',
      amount: amount,
      currency: wallet.currency,
      timestamp: Date.now(),
      dateString: 'Today',
      timeString: timeStr,
      status: 'completed',
      fee: 0.00,
      vat: 0.00,
    };

    setWallet((prev) => ({
      ...prev,
      balance: prev.balance + amount,
    }));
    setTransactions((prev) => [newTxn, ...prev]);
  };

  // Riyadh Season Pass purchase
  const handleBuyRiyadhPass = (zoneTitle: string, price: number) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newTxn: Transaction = {
      id: `rs-${Date.now()}`,
      referenceNumber: `TXN-${Math.floor(10000000 + Math.random() * 90000000)}`,
      type: 'merchant_payment',
      title: zoneTitle,
      subtitle: 'Riyadh Season Entertainment Pass',
      amount: price,
      currency: wallet.currency,
      purpose: 'Item purchases',
      timestamp: Date.now(),
      dateString: 'Today',
      timeString: timeStr,
      status: 'completed',
      fee: 0.00,
      vat: 0.00,
    };

    setWallet((prev) => ({
      ...prev,
      balance: Math.max(0, prev.balance - price),
    }));
    setTransactions((prev) => [newTxn, ...prev]);
  };

  // Send Eidiya
  const handleSendEidiya = (recipient: Contact, amount: number, message: string) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newTxn: Transaction = {
      id: `eidiya-${Date.now()}`,
      referenceNumber: `TXN-${Math.floor(10000000 + Math.random() * 90000000)}`,
      type: 'eidiya',
      title: `Eidiya to ${recipient.name}`,
      subtitle: message,
      amount: amount,
      currency: wallet.currency,
      recipientName: recipient.name,
      recipientPhone: recipient.phone,
      purpose: 'Gifts & Charity',
      notes: message,
      timestamp: Date.now(),
      dateString: 'Today',
      timeString: timeStr,
      status: 'completed',
      fee: 0.00,
      vat: 0.00,
    };

    setWallet((prev) => ({
      ...prev,
      balance: Math.max(0, prev.balance - amount),
    }));
    setTransactions((prev) => [newTxn, ...prev]);
  };

  // Reset Wallet Demo
  const handleResetBalance = () => {
    localStorage.removeItem('stc_pay_wallet_v3');
    localStorage.removeItem('stc_pay_transactions_v3');
    localStorage.removeItem('stc_pay_contacts_v3');
    setWallet(INITIAL_WALLET);
    setTransactions(INITIAL_TRANSACTIONS);
    setContacts(INITIAL_CONTACTS);
    setCurrentScreen('home');
    setActiveTab('home');
  };

  // Handle Tab Switch
  const handleSelectTab = (tab: MainTab) => {
    setActiveTab(tab);
    if (currentScreen !== 'home') {
      setCurrentScreen('home');
    }
  };

  return (
    <div className="min-h-screen stc-bg-pattern flex items-center justify-center p-0 sm:p-4">
      {/* Mobile Frame Container */}
      <main className="w-full max-w-md bg-white/90 backdrop-blur-md sm:rounded-[36px] shadow-2xl overflow-hidden min-h-screen sm:min-h-[820px] relative border-0 sm:border sm:border-slate-200/80 flex flex-col justify-between">
        
        {/* Main Flow Router */}
        <div className="flex-1 flex flex-col">
          {currentScreen === 'home' && (
            <>
              {/* Top Header */}
              <Header
                wallet={wallet}
                onOpenNotifications={() => setIsNotificationsOpen(true)}
                onOpenProfile={() => setActiveTab('more')}
                unreadCount={2}
              />

              {/* Tab views */}
              {activeTab === 'home' && (
                <HomeScreen
                  wallet={wallet}
                  transactions={transactions}
                  onStartTransfer={handleStartTransfer}
                  onOpenAddMoney={() => setIsAddMoneyOpen(true)}
                  onOpenRiyadhSeason={() => setIsRiyadhSeasonOpen(true)}
                  onOpenEidiya={() => setIsEidiyaOpen(true)}
                  onOpenQattah={() => setIsQattahOpen(true)}
                  onOpenInternational={() => setIsPayUnsavedOpen(true)}
                  onSelectTransaction={(txn) => setReceiptTransaction(txn)}
                  onOpenCards={() => setActiveTab('cards')}
                />
              )}

              {activeTab === 'accounts' && (
                <AccountsTab
                  wallet={wallet}
                  transactions={transactions}
                  onOpenAddMoney={() => setIsAddMoneyOpen(true)}
                />
              )}

              {activeTab === 'cards' && (
                <CardsTab wallet={wallet} />
              )}

              {activeTab === 'stores' && (
                <StoresTab />
              )}

              {activeTab === 'more' && (
                <MoreTab
                  wallet={wallet}
                  onResetBalance={handleResetBalance}
                  onOpenNotifications={() => setIsNotificationsOpen(true)}
                />
              )}
            </>
          )}

          {/* Screen 2: Contact List (Screenshot 2) */}
          {currentScreen === 'contact_select' && (
            <ContactSelectScreen
              contacts={contacts}
              onSelectContact={handleSelectContact}
              onBack={() => setCurrentScreen('home')}
              onPayUnsaved={() => setIsPayUnsavedOpen(true)}
              onOpenQRScanner={() => setIsPayUnsavedOpen(true)}
            />
          )}

          {/* Screen 3, 4, 5: Transfer Amount & Purpose (Screenshot 3, 4, 5) */}
          {currentScreen === 'transfer_amount' && selectedContact && (
            <TransferAmountScreen
              contact={selectedContact}
              wallet={wallet}
              onBack={() => setCurrentScreen('contact_select')}
              onConfirmTransfer={handleConfirmTransfer}
            />
          )}

          {/* Screen 6: Success Confirmation (Screenshot 6) */}
          {currentScreen === 'transfer_success' && selectedContact && latestTransaction && (
            <TransferSuccessScreen
              transaction={latestTransaction}
              contact={selectedContact}
              onDone={() => {
                setCurrentScreen('home');
                setActiveTab('home');
                setSelectedContact(null);
                setLatestTransaction(null);
                setReceiptTransaction(null);
                setIsPayUnsavedOpen(false);
                setIsNotificationsOpen(false);
                setIsAddMoneyOpen(false);
              }}
              onOpenReceipt={() => setReceiptTransaction(latestTransaction)}
            />
          )}
        </div>

        {/* Persistent Bottom Nav (on Home/Accounts/Cards/Stores/More views) */}
        {currentScreen === 'home' && (
          <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />
        )}
      </main>

      {/* Global Modals */}
      <AddMoneyModal
        isOpen={isAddMoneyOpen}
        onClose={() => setIsAddMoneyOpen(false)}
        wallet={wallet}
        onAddFunds={handleAddFunds}
      />

      <PayUnsavedModal
        isOpen={isPayUnsavedOpen}
        onClose={() => setIsPayUnsavedOpen(false)}
        onProceedToTransfer={handleUnsavedContactProceed}
      />

      <QattahModal
        isOpen={isQattahOpen}
        onClose={() => setIsQattahOpen(false)}
        contacts={contacts}
        wallet={wallet}
      />

      <EidiyaModal
        isOpen={isEidiyaOpen}
        onClose={() => setIsEidiyaOpen(false)}
        contacts={contacts}
        wallet={wallet}
        onSendEidiya={handleSendEidiya}
      />

      <RiyadhSeasonModal
        isOpen={isRiyadhSeasonOpen}
        onClose={() => setIsRiyadhSeasonOpen(false)}
        wallet={wallet}
        onBuyPass={handleBuyRiyadhPass}
      />

      <ShareReceiptModal
        isOpen={!!receiptTransaction}
        onClose={() => setReceiptTransaction(null)}
        transaction={receiptTransaction}
      />

      <NotificationsModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        transactions={transactions}
      />
    </div>
  );
}
