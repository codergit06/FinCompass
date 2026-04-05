import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign, Wallet, PiggyBank, ArrowUpRight } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { useMemo } from 'react';

export function SummaryCards() {
  const { transactions, user } = useAppStore();

  const stats = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const monthlyTx = transactions.filter((t) => {
      if(!t.date) return false;
      const d = new Date(t.date);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    const monthlyIncome = user?.monthlyIncome || 0;
    const monthlyExpenses = monthlyTx.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const totalIncome = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const totalExpenses = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    
    // Base balance can start with total earned income over all time - total expenses.
    // Sometimes users want balance to reflect current real money, but we'll stick to tracked transactions.
    const balance = totalIncome - totalExpenses + 100000; // Adding dummy starting balance
    const surplus = monthlyIncome - monthlyExpenses;

    return { balance, monthlyIncome, monthlyExpenses, surplus };
  }, [transactions, user]);

  const cards = [
    {
      title: 'Total Balance',
      value: stats.balance,
      icon: Wallet,
      gradient: 'gradient-mint',
      glow: 'glow-mint',
      trend: '+12.5%',
      trendUp: true,
    },
    {
      title: 'Monthly Income',
      value: stats.monthlyIncome,
      icon: DollarSign,
      gradient: 'gradient-blue',
      glow: 'glow-blue',
      trend: '+5.2%',
      trendUp: true,
    },
    {
      title: 'Monthly Expenses',
      value: stats.monthlyExpenses,
      icon: TrendingDown,
      gradient: 'gradient-gold',
      glow: 'glow-gold',
      trend: '-8.3%',
      trendUp: false,
    },
    {
      title: 'Investable Surplus',
      value: stats.surplus,
      icon: PiggyBank,
      gradient: 'gradient-mixed',
      glow: 'glow-mint',
      trend: `${((stats.surplus / (stats.monthlyIncome || 1)) * 100).toFixed(0)}% of income`,
      trendUp: stats.surplus > 0,
    },
  ];

  const formatCurrency = (n: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.4 }}
          className="glass-card p-5 group hover:scale-[1.02] transition-transform duration-300"
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`h-10 w-10 rounded-xl ${card.gradient} flex items-center justify-center`}>
              <card.icon className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className={`flex items-center gap-1 text-xs ${card.trendUp ? 'text-primary' : 'text-gold'}`}>
              {card.trendUp ? <ArrowUpRight className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {card.trend}
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-1">{card.title}</p>
          <p className="text-2xl font-bold text-foreground">{formatCurrency(card.value)}</p>
        </motion.div>
      ))}
    </div>
  );
}
