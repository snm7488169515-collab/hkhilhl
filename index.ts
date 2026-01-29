export interface User {
  id: string;
  username: string;
  name: string;
  email: string;
  mobile: string;
  balance: number;
  profileImage?: string;
  kycStatus: 'pending' | 'verified' | 'rejected';
}

export interface Lifafa {
  id: string;
  type: 'normal' | 'dice' | 'toss' | 'scratch';
  amount: number;
  message: string;
  senderId: string;
  senderName: string;
  recipientCount: number;
  claimedCount: number;
  status: 'active' | 'claimed' | 'expired';
  createdAt: string;
  expiresAt: string;
  link: string;
}

export interface Transaction {
  id: string;
  type: 'sent' | 'received' | 'add_fund' | 'withdraw';
  amount: number;
  description: string;
  counterparty?: string;
  status: 'pending' | 'completed' | 'failed';
  createdAt: string;
}

export interface WalletData {
  balance: number;
  totalSent: number;
  totalReceived: number;
  activeLifafas: number;
  totalTransactions: number;
}

export interface CreateLifafaData {
  type: 'normal' | 'dice' | 'toss' | 'scratch';
  amount: number;
  message: string;
  recipientType: 'single' | 'multiple' | 'random';
  recipientCount?: number;
}

export interface NavItem {
  label: string;
  icon: string;
  path: string;
}
