import { useAppStore } from '@/store/useAppStore';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { motion } from 'framer-motion';

export function MarketTicker() {
  const { marketData } = useAppStore();

  const trendIcon = (trend: string) => {
    if (trend === 'up') return <TrendingUp className="h-3 w-3 text-primary" />;
    if (trend === 'down') return <TrendingDown className="h-3 w-3 text-destructive" />;
    return <Minus className="h-3 w-3 text-muted-foreground" />;
  };

  const pctChange = (curr: number, prev: number) => {
    if (!prev) return '0.0%';
    const pct = ((curr - prev) / prev * 100).toFixed(1);
    return curr >= prev ? `+${pct}%` : `${pct}%`;
  };

  if (!marketData || marketData.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="glass-card overflow-hidden"
    >
      <div className="py-2.5 px-4">
        <span className="text-xs font-medium text-muted-foreground">Live Market</span>
      </div>
      <div className="overflow-hidden">
        <div className="flex ticker-scroll whitespace-nowrap">
          {[...marketData, ...marketData, ...marketData].map((m, i) => (
            <div key={i} className="inline-flex items-center gap-3 px-6 py-2.5 border-r border-border">
              <span className="text-xs font-medium text-foreground">{m.asset}</span>
              <span className="text-xs font-bold text-foreground">
                {m.currentRate.toLocaleString('en-IN')} {m.unit}
              </span>
              <div className="flex items-center gap-1">
                {trendIcon(m.trend)}
                <span className={`text-xs ${m.trend === 'up' ? 'text-primary' : m.trend === 'down' ? 'text-destructive' : 'text-muted-foreground'}`}>
                  {pctChange(m.currentRate, m.previousRate)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
