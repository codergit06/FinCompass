import { motion } from 'framer-motion';
import { SummaryCards } from '@/components/dashboard/SummaryCards';
import { BalanceTrendChart } from '@/components/dashboard/BalanceTrendChart';
import { SpendingDonut } from '@/components/dashboard/SpendingDonut';
import { MarketTicker } from '@/components/dashboard/MarketTicker';
import { InvestmentSuggestions } from '@/components/dashboard/InvestmentSuggestions';
import { AppLayout } from '@/components/layout/AppLayout';

const Dashboard = () => {
  return (
    <AppLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">Your financial compass at a glance</p>
        </motion.div>

        <MarketTicker />
        <SummaryCards />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <BalanceTrendChart />
          </div>
          <div>
            <SpendingDonut />
          </div>
        </div>

        <InvestmentSuggestions />
      </div>
    </AppLayout>
  );
};

export default Dashboard;
