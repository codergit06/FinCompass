export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  type: 'income' | 'expense';
  description: string;
  status: 'completed' | 'pending' | 'failed';
}

export interface BucketItem {
  id: string;
  title: string;
  targetAmount: number;
  savedAmount: number;
  deadline: string;
  completed: boolean;
  category: string;
}

export interface UserProfile {
  name: string;
  role: 'admin' | 'viewer';
  monthlyIncome: number;
  ctc: number;
  incomeType: 'employee' | 'entrepreneur';
  avatar?: string;
}

export interface MarketData {
  asset: string;
  currentRate: number;
  previousRate: number;
  trend: 'up' | 'down' | 'stable';
  unit: string;
  suggestion?: string;
}

export interface InsightsData {
  investmentTrigger: string | null;
  overSpendingAlert: string | null;
  goalsProgressPercentage: number;
}
