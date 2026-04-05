import { motion } from 'framer-motion';
import { User, Briefcase, Building2 } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAppStore } from '@/store/useAppStore';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { useState } from 'react';

const Profile = () => {
  const { user, updateUser } = useAppStore();
  const isAdmin = user?.role === 'admin';
  const [form, setForm] = useState({
    name: user?.name || '',
    monthlyIncome: user?.monthlyIncome?.toString() || '0',
    ctc: user?.ctc?.toString() || '0',
    incomeType: user?.incomeType || 'employee',
  });

  const handleSave = () => {
    updateUser({
      name: form.name,
      monthlyIncome: parseFloat(form.monthlyIncome) || 0,
      ctc: parseFloat(form.ctc) || 0,
      incomeType: form.incomeType as 'employee' | 'entrepreneur',
    });
    toast.success('Profile updated');
  };

  const formatCurrency = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

  return (
    <AppLayout>
      <div className="space-y-6 max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Profile</h1>
          <p className="text-muted-foreground mt-1">Manage your financial profile</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-16 w-16 rounded-full gradient-mixed flex items-center justify-center text-xl font-bold text-primary-foreground">
              {user?.name?.split(' ').map((n) => n[0]).join('') || '?'}
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">{user?.name || 'Loading...'}</h2>
              <div className="flex items-center gap-2 mt-1">
                <Badge className={isAdmin ? 'bg-primary/10 text-primary border-primary/20' : 'bg-electric-blue/10 text-electric-blue border-electric-blue/20'}>
                  {isAdmin ? 'Admin' : 'Viewer'}
                </Badge>
                <Badge variant="outline" className="border-border text-muted-foreground gap-1">
                  {user?.incomeType === 'employee' ? <Briefcase className="h-3 w-3" /> : <Building2 className="h-3 w-3" />}
                  {user?.incomeType === 'employee' ? 'Employee' : 'Entrepreneur'}
                </Badge>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-secondary/50 rounded-lg">
              <p className="text-xs text-muted-foreground">Monthly Income</p>
              <p className="text-lg font-bold text-foreground">{formatCurrency(user?.monthlyIncome || 0)}</p>
            </div>
            <div className="p-4 bg-secondary/50 rounded-lg">
              <p className="text-xs text-muted-foreground">Annual CTC</p>
              <p className="text-lg font-bold text-foreground">{formatCurrency(user?.ctc || 0)}</p>
            </div>
          </div>

          {isAdmin ? (
            <div className="space-y-4">
              <div>
                <Label className="text-muted-foreground">Full Name</Label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="bg-secondary border-border text-foreground" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Monthly Income (₹)</Label>
                  <Input type="number" value={form.monthlyIncome} onChange={(e) => setForm({ ...form, monthlyIncome: e.target.value })} className="bg-secondary border-border text-foreground" />
                </div>
                <div>
                  <Label className="text-muted-foreground">Annual CTC (₹)</Label>
                  <Input type="number" value={form.ctc} onChange={(e) => setForm({ ...form, ctc: e.target.value })} className="bg-secondary border-border text-foreground" />
                </div>
              </div>
              <div>
                <Label className="text-muted-foreground">Income Type</Label>
                <Select value={form.incomeType} onValueChange={(v: string) => setForm({ ...form, incomeType: v as 'employee' | 'entrepreneur' })}>
                  <SelectTrigger className="bg-secondary border-border text-foreground"><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="employee">Employee (Salaried)</SelectItem>
                    <SelectItem value="entrepreneur">Entrepreneur (Business)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleSave} className="gradient-mint text-primary-foreground hover:opacity-90">Save Changes</Button>
            </div>
          ) : (
            <div className="p-4 bg-secondary/30 rounded-lg text-center">
              <p className="text-sm text-muted-foreground">Switch to Admin mode to edit your profile</p>
            </div>
          )}
        </motion.div>
      </div>
    </AppLayout>
  );
};

export default Profile;
