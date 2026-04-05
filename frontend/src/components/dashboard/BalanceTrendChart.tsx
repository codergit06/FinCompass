import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { useMemo } from 'react';

export function BalanceTrendChart() {
  const { transactions } = useAppStore();

  const balanceTrendData = useMemo(() => {
    // Generate last 6 months list
    const months = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push({
        monthStr: d.toLocaleString('en-US', { month: 'short' }),
        monthNum: d.getMonth(),
        yearNum: d.getFullYear(),
        income: 0,
        expenses: 0,
        balance: 0
      });
    }

    // Accumulate transactions
    transactions.forEach(t => {
      if (!t.date) return;
      const d = new Date(t.date);
      const entry = months.find(m => m.monthNum === d.getMonth() && m.yearNum === d.getFullYear());
      if (entry) {
        if (t.type === 'income') entry.income += t.amount;
        if (t.type === 'expense') entry.expenses += t.amount;
      }
    });

    // Calculate rolling balance mock-up (since we only have 6 months partial data)
    let currentBalance = 100000; // Base starting balance
    return months.map(m => {
      currentBalance += (m.income - m.expenses);
      return {
        month: m.monthStr,
        income: m.income,
        expenses: m.expenses,
        balance: currentBalance > 0 ? currentBalance : 0
      };
    });
  }, [transactions]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="glass-card p-5"
    >
      <h3 className="text-lg font-semibold text-foreground mb-4">Balance Trend (Last 6 Months)</h3>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={balanceTrendData}>
            <defs>
              <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(160, 100%, 45%)" stopOpacity={0.4} />
                <stop offset="100%" stopColor="hsl(160, 100%, 45%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(217, 100%, 56%)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="hsl(217, 100%, 56%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 4%, 16%)" />
            <XAxis dataKey="month" stroke="hsl(240, 5%, 55%)" fontSize={12} />
            <YAxis stroke="hsl(240, 5%, 55%)" fontSize={12} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
            <Tooltip
              contentStyle={{
                background: 'hsl(240, 6%, 10%)',
                border: '1px solid hsl(240, 4%, 16%)',
                borderRadius: '8px',
                color: 'hsl(0, 0%, 95%)',
              }}
              formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, '']}
            />
            <Area type="monotone" dataKey="balance" stroke="hsl(160, 100%, 45%)" fill="url(#balanceGradient)" strokeWidth={2} name="Balance" />
            <Area type="monotone" dataKey="income" stroke="hsl(217, 100%, 56%)" fill="url(#incomeGradient)" strokeWidth={2} name="Income" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
