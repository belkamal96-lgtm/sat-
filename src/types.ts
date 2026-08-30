export interface Contact {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  initials: string;
  isRegistered: boolean;
  color?: string;
}

export type TransferPurpose = 
  | 'Investment'
  | 'Item purchases'
  | 'Family and friends expenses'
  | 'Medication'
  | 'Travel expenses'
  | 'Educational expenses'
  | 'Personal transfer'
  | 'Bills & Utilities'
  | 'Gifts & Charity';

export interface PurposeOption {
  id: TransferPurpose;
  label: string;
  iconName: string;
  color?: string;
}

export interface Transaction {
  id: string;
  referenceNumber: string;
  type: 'transfer_out' | 'transfer_in' | 'top_up' | 'merchant_payment' | 'qattah' | 'eidiya';
  title: string;
  subtitle: string;
  amount: number;
  currency: string;
  recipientName?: string;
  recipientPhone?: string;
  recipientAvatar?: string;
  purpose?: TransferPurpose;
  notes?: string;
  timestamp: number;
  dateString: string;
  timeString: string;
  status: 'completed' | 'processing' | 'failed';
  fee: number;
  vat: number;
}

export interface WalletAccount {
  name: string;
  balance: number;
  currency: string;
  iban: string;
  accountNumber: string;
  tier: string;
  dailyLimit: number;
  spentToday: number;
}

export interface VirtualCard {
  id: string;
  cardNumber: string;
  cardHolder: string;
  expiry: string;
  cvv: string;
  type: 'mada' | 'visa_platinum' | 'digital_cashback';
  isFrozen: boolean;
  spendingLimit: number;
  color: string;
}

export type MainTab = 'home' | 'accounts' | 'cards' | 'stores' | 'more';

export type CurrentScreen = 
  | 'home'
  | 'contact_select'
  | 'transfer_amount'
  | 'transfer_success'
  | 'add_money'
  | 'unsaved_transfer'
  | 'qattah'
  | 'eidiya'
  | 'riyadh_season'
  | 'international_transfer';
