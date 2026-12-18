export interface Guest {
  id: string;
  name: string;
  age: number;
  country: string;
  flag: string;
  amount: number;
  durationLabel: string;
  isOnline: boolean;
  statusText: string;
  avatarUrl?: string;
  avatarTone: {
    bg: string;
    accent: string;
    hair: string;
    skin: string;
  };
}

export interface DurationRate {
  id: string;
  label: string;
  seconds: number;
  amount: number;
}

export interface WithdrawalTransaction {
  id: string;
  amount: number;
  fee: number;
  total: number;
  date: string;
  status: 'Pending' | 'Completed';
  phone?: string;
  network?: string;
  recipientName?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'guest';
  text: string;
  timestamp: string;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  quote: string;
}

export interface PayoutToast {
  name: string;
  city: string;
  amount: number;
  timeAgo: string;
}
