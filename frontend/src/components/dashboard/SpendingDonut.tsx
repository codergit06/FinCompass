import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { useMemo } from 'react';

const COLORS = ['#00e5a0', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#f97316', '#10b981', '#6366f1'];

export function SpendingDonut() {
  const { transactions } = useAppStore();

  const categorySpending = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const catMap: Record<string, number> = {};
    expenses.forEach(t => {
      catMap[t.category] = (catMap[t.category] || 0) + t.amount;
    });
    return Object.entries(catMap)
      .map(([name, value], i) => ({
        name,
        value,
        color: COLORS[i % COLORS.length]
      }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  const total = categorySpending.reduce((s, c) => s + c.value, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="glass-card p-5"
    >
      <h3 className="text-lg font-semibold text-foreground mb-4">Spending Breakdown</h3>
      {total === 0 ? (
        <div className="h-[280px] flex items-center justify-center text-muted-foreground text-sm">
          No expenses recorded yet.
        </div>
      ) : (
        <div className="h-[280px] flex items-center">
          <div className="w-1/2 h-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categorySpending}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {categorySpending.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: 'rgb(75 75 86 / 89%)',
                    border: '1px solid hsl(240, 4%, 16%)',
                    borderRadius: '8px',
                    color: 'hsl(0, 0%, 95%)',
                  }}
                  formatter={(value: number) => [`₹${value.toLocaleString('en-IN')}`, '']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="w-1/2 space-y-1.5 overflow-auto max-h-[280px] pr-2">
            {categorySpending.map((cat) => (
              <div key={cat.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 truncate">
                  <div className="h-2.5 w-2.5 rounded-full shrink-0" style={{ background: cat.color }} />
                  <span className="text-muted-foreground truncate">{cat.name}</span>
                </div>
                <span className="text-foreground font-medium ml-2">{((cat.value / total) * 100).toFixed(0)}%</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
