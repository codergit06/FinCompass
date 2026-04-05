import { motion } from 'framer-motion';
import { Lightbulb, TrendingUp, Shield, Coins } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { useMemo } from 'react';

export function InvestmentSuggestions() {
  const { transactions, user, marketData, insights } = useAppStore();

  const suggestions = useMemo(() => {
    const tips: { icon: React.ElementType; title: string; description: string; accent: string }[] = [];

    // 1. Utilize Backend Insights
    if (insights?.investmentTrigger) {
      tips.push({
        icon: TrendingUp,
        title: 'Healthy Surplus',
        description: insights.investmentTrigger,
        accent: 'gradient-mint',
      });
    }

    if (insights?.overSpendingAlert) {
       tips.push({
         icon: Shield,
         title: 'Over-Spending Warning',
         description: insights.overSpendingAlert,
         accent: 'gradient-blue'
       });
    }

    const gold = marketData?.find((m) => m.asset.includes('Gold'));

    if (gold?.trend === 'down') {
      const drop = gold.previousRate ? (((gold.previousRate - gold.currentRate) / gold.previousRate) * 100).toFixed(1) : '2.0';
      tips.push({
        icon: Coins,
        title: 'Gold Opportunity',
        description: `Gold is down ${drop}% — could be a good time to accumulate.`,
        accent: 'gradient-gold',
      });
    }

    tips.push({
      icon: Lightbulb,
      title: 'FD Rates',
      description: 'Top bank FD rates are at 7%+. Consider parking short-term funds in fixed deposits.',
      accent: 'gradient-blue',
    });

    return tips;
  }, [transactions, user, marketData, insights]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="glass-card p-5"
    >
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="h-5 w-5 text-gold" />
        <h3 className="text-lg font-semibold text-foreground">Smart Guidance</h3>
      </div>
      <div className="space-y-3">
        {suggestions.map((tip, i) => (
          <div key={i} className="flex gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
            <div className={`h-9 w-9 rounded-lg ${tip.accent} flex items-center justify-center shrink-0`}>
              <tip.icon className="h-4 w-4 text-primary-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{tip.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{tip.description}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
