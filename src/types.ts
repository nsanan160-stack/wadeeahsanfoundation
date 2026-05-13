export interface Volunteer {
  id?: string;
  name: string;
  role: string;
  email: string;
  joinedAt: string;
  imageUrl?: string;
}

export interface FinancialRecord {
  id?: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  date: string;
  description: string;
  recipient?: string;
}

export interface Collaboration {
  id?: string;
  instituteName: string;
  logoUrl?: string;
  description: string;
  partnersSince: string;
}

export interface Appeal {
  id?: string;
  title: string;
  goalAmount: number;
  currentAmount: number;
  description: string;
  deadline?: string;
  imageUrl?: string;
  videoUrl?: string;
}
