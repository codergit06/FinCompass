import { create } from 'zustand';
import { Transaction, BucketItem, UserProfile, MarketData, InsightsData } from '@/types';

interface AppState {
  token: string | null;
  user: UserProfile | null;
  transactions: Transaction[];
  bucketList: BucketItem[];
  marketData: MarketData[] | null;
  insights: InsightsData | null;
  
  login: (token: string, userData: any) => void;
  logout: () => void;
  updateUser: (updates: Partial<UserProfile>) => Promise<void>;
  addTransaction: (tx: Transaction) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  addBucketItem: (item: BucketItem) => Promise<void>;
  toggleBucketItem: (id: string) => void;
  removeBucketItem: (id: string) => void;
  updateBucketSaved: (id: string, amount: number) => void;
  fetchBackendData: () => Promise<void>;
}

const API_BASE = 'http://localhost:5000/api';
const getHeaders = (token?: string | null) => ({
  'Content-Type': 'application/json',
  ...(token ? { 'Authorization': `Bearer ${token}` } : {})
});

export const useAppStore = create<AppState>((set, get) => ({
  token: localStorage.getItem('token') || null,
  user: null,
  transactions: [],
  bucketList: [],
  marketData: null,
  insights: null,

  login: (token: string, userData: any) => {
    localStorage.setItem('token', token);
    set({ token, user: {
      ...userData,
      name: userData.name,
      role: (userData.role || '').toLowerCase() === 'admin' ? 'admin' : 'viewer',
      monthlyIncome: parseFloat(userData.monthlyincome) || parseFloat(userData.monthlyIncome) || 0,
      ctc: parseFloat(userData.annualctc) || parseFloat(userData.annualCTC) || 0,
      incomeType: (userData.incometype || userData.incomeType) === 'Business' ? 'entrepreneur' : 'employee',
    }});
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ token: null, user: null, transactions: [], bucketList: [], marketData: null, insights: null });
  },

  fetchBackendData: async () => {
    try {
      const { token } = get();
      if (!token) return;
      const headers = getHeaders(token);

      // Fetch user profile
      const userRes = await fetch(`${API_BASE}/user`, { headers });
      if (userRes.ok) {
        const u = await userRes.json();
        set((s) => ({
          user: {
            ...s.user,
            name: u.name,
            role: (u.role || '').toLowerCase() === 'admin' ? 'admin' : 'viewer',
            monthlyIncome: parseFloat(u.monthlyincome) || parseFloat(u.monthlyIncome) || 0,
            ctc: parseFloat(u.annualctc) || parseFloat(u.annualCTC) || 0,
            incomeType: (u.incometype || u.incomeType) === 'Business' ? 'entrepreneur' : 'employee',
          }
        }));
      }

      // Fetch transactions
      const txRes = await fetch(`${API_BASE}/transactions`, { headers });
      if (txRes.ok) {
        const txs = await txRes.json();
        set({ transactions: txs.map((t: any) => ({
          id: String(t.id),
          date: t.date ? t.date.split('T')[0] : '', // format date
          amount: parseFloat(t.amount) || 0,
          category: t.category,
          type: t.type,
          description: t.description,
          status: 'completed'
        })) });
      }

      // Fetch goals
      const goalsRes = await fetch(`${API_BASE}/goals`, { headers });
      if (goalsRes.ok) {
        const goals = await goalsRes.json();
        set({ bucketList: goals.map((g: any) => ({
          id: String(g.id),
          title: g.goalName,
          targetAmount: parseFloat(g.targetAmount) || 0,
          savedAmount: 0, 
          deadline: g.targetDate ? g.targetDate.split('T')[0] : '',
          completed: g.isCompleted,
          category: g.priority || 'General'
        })) });
      }

      // Fetch Market Trends
      const marketRes = await fetch(`${API_BASE}/market-trends`, { headers });
      if (marketRes.ok) {
        const market = await marketRes.json();
        set({ marketData: [
            { asset: 'Gold (24K)', currentRate: market.gold.currentPrice, previousRate: market.gold.currentPrice * (1 - market.gold.percentageChange/100), trend: market.gold.percentageChange > 0 ? 'up' : 'down', unit: '₹/g', suggestion: market.gold.suggestion },
            { asset: 'Silver', currentRate: market.silver.currentPrice, previousRate: market.silver.currentPrice * (1 - market.silver.percentageChange/100), trend: market.silver.percentageChange > 0 ? 'up' : 'down', unit: '₹/kg', suggestion: market.silver.suggestion },
            { asset: 'Bank FD', currentRate: market.bankFD.topRate, previousRate: market.bankFD.topRate, trend: 'stable', unit: '%', suggestion: market.bankFD.suggestion },
        ] });
      }

      // Fetch Insights
      const insightsRes = await fetch(`${API_BASE}/insights`, { headers });
      if (insightsRes.ok) {
        const ins = await insightsRes.json();
        set({ insights: ins.insights });
      }

    } catch (e) {
      console.error("Failed to fetch backend data", e);
    }
  },

  updateUser: async (updates) => {
    set((s) => ({ user: s.user ? { ...s.user, ...updates } : null }));
    try {
      const currentUser = get().user;
      if (!currentUser) return;
      await fetch(`${API_BASE}/user`, {
        method: 'PUT',
        headers: getHeaders(get().token),
        body: JSON.stringify({
          name: currentUser.name,
          role: currentUser.role === 'admin' ? 'Admin' : 'Viewer',
          incomeType: currentUser.incomeType === 'entrepreneur' ? 'Business' : 'Salary',
          monthlyIncome: currentUser.monthlyIncome,
          annualCTC: currentUser.ctc
        })
      });
      get().fetchBackendData(); // Trigger full refresh to update insights
    } catch (e) {
       console.error("Failed to update backend user profile", e);
    }
  },

  addTransaction: async (tx) => {
    set((s) => ({ transactions: [tx, ...s.transactions] }));
    try {
      await fetch(`${API_BASE}/transactions`, {
        method: 'POST',
        headers: getHeaders(get().token),
        body: JSON.stringify({
          date: tx.date,
          amount: tx.amount,
          category: tx.category,
          type: tx.type,
          description: tx.description
        })
      });
      get().fetchBackendData(); // refresh to get DB generated IDs and new insights
    } catch (e) { console.error(e) }
  },

  deleteTransaction: async (id) => {
    set((s) => ({
      transactions: s.transactions.filter((t) => t.id !== id),
    }));
    try {
      if (!isNaN(parseInt(id))) {
         await fetch(`${API_BASE}/transactions/${id}`, {
           method: 'DELETE',
           headers: getHeaders(get().token)
         });
         get().fetchBackendData(); // refresh insights
      }
    } catch (e) { console.error(e) }
  },

  addBucketItem: async (item) => {
    set((s) => ({ bucketList: [...s.bucketList, item] }));
    try {
      await fetch(`${API_BASE}/goals`, {
        method: 'POST',
        headers: getHeaders(get().token),
        body: JSON.stringify({
          goalName: item.title,
          targetAmount: item.targetAmount,
          targetDate: item.deadline,
          priority: item.category,
          isCompleted: item.completed
        })
      });
      get().fetchBackendData(); // refresh to get DB generated IDs and insights
    } catch (e) { console.error(e) }
  },

  toggleBucketItem: async (id) => {
    set((s) => ({
      bucketList: s.bucketList.map((b) => b.id === id ? { ...b, completed: !b.completed } : b),
    }));
    try {
      const item = get().bucketList.find((b) => b.id === id);
      if(item && !isNaN(parseInt(id))) {
        await fetch(`${API_BASE}/goals/${id}`, {
          method: 'PUT',
          headers: getHeaders(get().token),
          body: JSON.stringify({ isCompleted: item.completed })
        });
        get().fetchBackendData();
      }
    } catch (e) { console.error(e) }
  },

  removeBucketItem: async (id) => {
    set((s) => ({
      bucketList: s.bucketList.filter((b) => b.id !== id),
    }));
    try {
      if(!isNaN(parseInt(id))) {
        await fetch(`${API_BASE}/goals/${id}`, {
          method: 'DELETE',
          headers: getHeaders(get().token)
        });
        get().fetchBackendData();
      }
    } catch (e) { console.error(e) }
  },

  updateBucketSaved: (id, amount) => set((s) => ({
    bucketList: s.bucketList.map((b) => b.id === id ? { ...b, savedAmount: amount } : b),
  })),
}));
