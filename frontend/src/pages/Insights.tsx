import { useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingDown, TrendingUp, AlertTriangle, Award, Sparkles } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAppStore } from '@/store/useAppStore';
import { toast } from 'sonner';

const COLORS = ['#00e5a0', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#f97316', '#10b981', '#6366f1'];

const Insights = () => {
  const { transactions, marketData } = useAppStore();

  const insights = useMemo(() => {
    const now = new Date();
    const thisMonth = transactions.filter((t) => {
      if (!t.date) return false;
      const d = new Date(t.date);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear() && t.type === 'expense';
    });
    const lastMonth = transactions.filter((t) => {
      if (!t.date) return false;
      const d = new Date(t.date);
      return d.getMonth() === now.getMonth() - 1 && d.getFullYear() === now.getFullYear() && t.type === 'expense';
    });

    const thisTotal = thisMonth.reduce((s, t) => s + t.amount, 0);
    const lastTotal = lastMonth.reduce((s, t) => s + t.amount, 0);
    const pctChange = lastTotal > 0 ? ((thisTotal - lastTotal) / lastTotal * 100) : 0;

    const catMap: Record<string, number> = {};
    thisMonth.forEach((t) => { catMap[t.category] = (catMap[t.category] || 0) + t.amount; });
    const highestCat = Object.entries(catMap).sort((a, b) => b[1] - a[1])[0];

    return { thisTotal, lastTotal, pctChange, highestCat, catMap };
  }, [transactions]);

  // Simulated market notification
  useEffect(() => {
    const gold = marketData?.find((m) => m.asset.includes('Gold'));
    if (gold?.trend === 'down') {
      const timer = setTimeout(() => {
        toast('Gold price dropped — Good time to invest?', {
          icon: <Sparkles className="h-4 w-4 text-gold" />,
          duration: 6000,
        });
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [marketData]);

  const barData = Object.entries(insights.catMap).map(([name, value], i) => ({
    name,
    value,
    color: COLORS[i % COLORS.length]
  }));

  const formatCurrency = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

  return (
    <AppLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Insights & Analytics</h1>
          <p className="text-muted-foreground mt-1">Deep dive into your spending patterns</p>
        </motion.div>

        {/* Insight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-5">
            <div className="flex items-center gap-2 mb-2">
              {insights.pctChange <= 0 ? <TrendingDown className="h-5 w-5 text-primary" /> : <TrendingUp className="h-5 w-5 text-destructive" />}
              <h3 className="text-sm font-medium text-muted-foreground">Month-over-Month</h3>
            </div>
            <p className="text-2xl font-bold text-foreground">{Math.abs(insights.pctChange).toFixed(1)}%</p>
            <p className="text-xs text-muted-foreground mt-1">
              {insights.pctChange <= 0 ? `You spent less than last month!` : `Spending increased from last month`}
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-5">
            <div className="flex items-center gap-2 mb-2">
              <Award className="h-5 w-5 text-gold" />
              <h3 className="text-sm font-medium text-muted-foreground">Top Category</h3>
            </div>
            <p className="text-2xl font-bold text-foreground">{insights.highestCat?.[0] || '—'}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {insights.highestCat ? formatCurrency(insights.highestCat[1]) : 'No data'} this month
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-5">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-5 w-5 text-electric-blue" />
              <h3 className="text-sm font-medium text-muted-foreground">This Month</h3>
            </div>
            <p className="text-2xl font-bold text-foreground">{formatCurrency(insights.thisTotal)}</p>
            <p className="text-xs text-muted-foreground mt-1">Total expenses</p>
          </motion.div>
        </div>

        {/* Category Bar Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-5">
          <h3 className="text-lg font-semibold text-foreground mb-4">Spending by Category</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 4%, 16%)" horizontal={false} />
                <XAxis type="number" stroke="hsl(240, 5%, 55%)" fontSize={12} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                <YAxis type="category" dataKey="name" stroke="hsl(240, 5%, 55%)" fontSize={12} width={100} />
                <Tooltip
                  contentStyle={{ background: 'rgb(75 75 86 / 89%)', border: '1px solid hsl(240, 4%, 16%)', borderRadius: '8px', color: 'hsl(0, 0%, 95%)' }}
                  formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, '']}
                />
                <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                  {barData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
};

export default Insights;
