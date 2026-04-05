// export interface Transaction {
//   id: string;
//   date: string;
//   amount: number;
//   category: string;
//   type: 'income' | 'expense';
//   description: string;
//   status: 'completed' | 'pending' | 'failed';
// }

// export interface BucketItem {
//   id: string;
//   title: string;
//   targetAmount: number;
//   savedAmount: number;
//   deadline: string;
//   completed: boolean;
//   category: string;
// }

// export interface UserProfile {
//   name: string;
//   role: 'admin' | 'viewer';
//   monthlyIncome: number;
//   ctc: number;
//   incomeType: 'employee' | 'entrepreneur';
//   avatar?: string;
// }

// export interface MarketData {
//   asset: string;
//   currentRate: number;
//   previousRate: number;
//   trend: 'up' | 'down' | 'stable';
//   unit: string;
// }

// export const mockUser: UserProfile = {
//   name: 'Alex Morgan',
//   role: 'admin',
//   monthlyIncome: 125000,
//   ctc: 1800000,
//   incomeType: 'employee',
// };

// export const mockTransactions: Transaction[] = [
//   { id: '1', date: '2026-04-01', amount: 125000, category: 'Salary', type: 'income', description: 'Monthly Salary - April', status: 'completed' },
//   { id: '2', date: '2026-04-02', amount: 15000, category: 'Rent', type: 'expense', description: 'Monthly Rent Payment', status: 'completed' },
//   { id: '3', date: '2026-04-03', amount: 4500, category: 'Groceries', type: 'expense', description: 'Weekly Groceries - BigBasket', status: 'completed' },
//   { id: '4', date: '2026-03-28', amount: 8000, category: 'Dining', type: 'expense', description: 'Team Dinner - The Grand', status: 'completed' },
//   { id: '5', date: '2026-03-25', amount: 2500, category: 'Transport', type: 'expense', description: 'Uber rides this week', status: 'completed' },
//   { id: '6', date: '2026-03-20', amount: 12000, category: 'Shopping', type: 'expense', description: 'New Running Shoes - Nike', status: 'completed' },
//   { id: '7', date: '2026-03-18', amount: 35000, category: 'Freelance', type: 'income', description: 'UI Design Project Payment', status: 'completed' },
//   { id: '8', date: '2026-03-15', amount: 3000, category: 'Utilities', type: 'expense', description: 'Electricity & Water Bill', status: 'completed' },
//   { id: '9', date: '2026-03-12', amount: 6500, category: 'Health', type: 'expense', description: 'Annual Health Checkup', status: 'completed' },
//   { id: '10', date: '2026-03-10', amount: 1500, category: 'Entertainment', type: 'expense', description: 'Netflix + Spotify Subscription', status: 'completed' },
//   { id: '11', date: '2026-03-08', amount: 125000, category: 'Salary', type: 'income', description: 'Monthly Salary - March', status: 'completed' },
//   { id: '12', date: '2026-03-05', amount: 20000, category: 'Investment', type: 'expense', description: 'SIP - Mutual Fund', status: 'completed' },
//   { id: '13', date: '2026-02-28', amount: 9000, category: 'Shopping', type: 'expense', description: 'Winter Jacket - Zara', status: 'pending' },
//   { id: '14', date: '2026-02-25', amount: 15000, category: 'Rent', type: 'expense', description: 'Monthly Rent Payment', status: 'completed' },
//   { id: '15', date: '2026-02-20', amount: 125000, category: 'Salary', type: 'income', description: 'Monthly Salary - February', status: 'completed' },
//   { id: '16', date: '2026-04-02', amount: 7500, category: 'Education', type: 'expense', description: 'Online Course - Advanced React', status: 'pending' },
// ];

// export const mockBucketList: BucketItem[] = [
//   { id: 'b1', title: 'MacBook Pro M4', targetAmount: 250000, savedAmount: 175000, deadline: '2026-06-01', completed: false, category: 'Tech' },
//   { id: 'b2', title: 'Goa Vacation', targetAmount: 60000, savedAmount: 60000, deadline: '2026-05-15', completed: true, category: 'Travel' },
//   { id: 'b3', title: 'Emergency Fund', targetAmount: 500000, savedAmount: 320000, deadline: '2026-12-31', completed: false, category: 'Savings' },
//   { id: 'b4', title: 'Home Gym Setup', targetAmount: 80000, savedAmount: 25000, deadline: '2026-08-01', completed: false, category: 'Fitness' },
// ];

// export const mockMarketData: MarketData[] = [
//   { asset: 'Gold (24K)', currentRate: 7200, previousRate: 7350, trend: 'down', unit: '₹/g' },
//   { asset: 'Silver', currentRate: 92, previousRate: 89, trend: 'up', unit: '₹/g' },
//   { asset: 'SBI FD (1Y)', currentRate: 6.8, previousRate: 6.8, trend: 'stable', unit: '%' },
//   { asset: 'HDFC FD (1Y)', currentRate: 7.0, previousRate: 6.9, trend: 'up', unit: '%' },
//   { asset: 'Nifty 50', currentRate: 22450, previousRate: 22100, trend: 'up', unit: 'pts' },
//   { asset: 'Sensex', currentRate: 73800, previousRate: 73200, trend: 'up', unit: 'pts' },
// ];

// export const balanceTrendData = [
//   { month: 'Oct', balance: 180000, income: 125000, expenses: 68000 },
//   { month: 'Nov', balance: 215000, income: 125000, expenses: 72000 },
//   { month: 'Dec', balance: 258000, income: 160000, expenses: 85000 },
//   { month: 'Jan', balance: 295000, income: 125000, expenses: 62000 },
//   { month: 'Feb', balance: 340000, income: 125000, expenses: 70000 },
//   { month: 'Mar', balance: 398000, income: 160000, expenses: 78000 },
//   { month: 'Apr', balance: 445000, income: 125000, expenses: 55000 },
// ];

// export const categorySpending = [
//   { name: 'Rent', value: 15000, color: '#00e5a0' },
//   { name: 'Groceries', value: 4500, color: '#3b82f6' },
//   { name: 'Dining', value: 8000, color: '#f59e0b' },
//   { name: 'Shopping', value: 12000, color: '#ef4444' },
//   { name: 'Transport', value: 2500, color: '#8b5cf6' },
//   { name: 'Utilities', value: 3000, color: '#06b6d4' },
//   { name: 'Health', value: 6500, color: '#ec4899' },
//   { name: 'Entertainment', value: 1500, color: '#f97316' },
//   { name: 'Investment', value: 20000, color: '#10b981' },
//   { name: 'Education', value: 7500, color: '#6366f1' },
// ];
