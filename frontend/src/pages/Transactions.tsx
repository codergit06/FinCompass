import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, ArrowUpDown, Trash2, Eye } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

const categories = ['Salary', 'Freelance', 'Rent', 'Groceries', 'Dining', 'Transport', 'Shopping', 'Utilities', 'Health', 'Entertainment', 'Investment', 'Education'];

const Transactions = () => {
  const { transactions, user, addTransaction, deleteTransaction } = useAppStore();
  const isAdmin = user?.role === 'admin';
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newTx, setNewTx] = useState({ description: '', amount: '', category: 'Salary', type: 'income' as 'income' | 'expense' });

  const filtered = useMemo(() => {
    let list = [...transactions];
    if (search) list = list.filter((t) => t.description.toLowerCase().includes(search.toLowerCase()));
    if (catFilter !== 'all') list = list.filter((t) => t.category === catFilter);
    if (typeFilter !== 'all') list = list.filter((t) => t.type === typeFilter);
    list.sort((a, b) => {
      const m = sortDir === 'asc' ? 1 : -1;
      if (sortBy === 'date') return m * (new Date(a.date).getTime() - new Date(b.date).getTime());
      return m * (a.amount - b.amount);
    });
    return list;
  }, [transactions, search, catFilter, typeFilter, sortBy, sortDir]);

  const handleAdd = () => {
    if (!newTx.description || !newTx.amount) return;
    addTransaction({
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      amount: parseFloat(newTx.amount),
      category: newTx.category,
      type: newTx.type,
      description: newTx.description,
      status: 'completed',
    });
    setNewTx({ description: '', amount: '', category: 'Salary', type: 'income' });
    setDialogOpen(false);
    toast.success('Transaction added');
  };

  const handleDelete = (id: string) => {
    deleteTransaction(id);
    toast.success('Transaction deleted successfully!');
  };

  const formatCurrency = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

  return (
    <AppLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Transactions</h1>
            <p className="text-muted-foreground mt-1">{filtered.length} records</p>
          </div>
          {isAdmin && (
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 gradient-mint text-primary-foreground hover:opacity-90">
                  <Plus className="h-4 w-4" />
                  Add Transaction
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-border">
                <DialogHeader>
                  <DialogTitle className="text-foreground">New Transaction</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label className="text-muted-foreground">Description</Label>
                    <Input value={newTx.description} onChange={(e) => setNewTx({ ...newTx, description: e.target.value })} className="bg-secondary border-border text-foreground" />
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Amount (₹)</Label>
                    <Input type="number" value={newTx.amount} onChange={(e) => setNewTx({ ...newTx, amount: e.target.value })} className="bg-secondary border-border text-foreground" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground">Type</Label>
                      <Select value={newTx.type} onValueChange={(v) => setNewTx({ ...newTx, type: v as 'income' | 'expense' })}>
                        <SelectTrigger className="bg-secondary border-border text-foreground"><SelectValue /></SelectTrigger>
                        <SelectContent className="bg-card border-border">
                          <SelectItem value="income">Income</SelectItem>
                          <SelectItem value="expense">Expense</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Category</Label>
                      <Select value={newTx.category} onValueChange={(v) => setNewTx({ ...newTx, category: v })}>
                        <SelectTrigger className="bg-secondary border-border text-foreground"><SelectValue /></SelectTrigger>
                        <SelectContent className="bg-card border-border">
                          {categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button onClick={handleAdd} className="w-full gradient-mint text-primary-foreground hover:opacity-90">Add</Button>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>

        {/* Filters */}
        <div className="glass-card p-4 flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search transactions..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 bg-secondary border-border text-foreground" />
          </div>
          <Select value={catFilter} onValueChange={setCatFilter}>
            <SelectTrigger className="w-[150px] bg-secondary border-border text-foreground"><SelectValue placeholder="Category" /></SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-[130px] bg-secondary border-border text-foreground"><SelectValue placeholder="Type" /></SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="income">Income</SelectItem>
              <SelectItem value="expense">Expense</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" className="gap-1 border-border text-muted-foreground" onClick={() => {
            if (sortBy === 'date') { setSortBy('amount'); } else { setSortBy('date'); }
            setSortDir((d) => d === 'asc' ? 'desc' : 'asc');
          }}>
            <ArrowUpDown className="h-3.5 w-3.5" />
            {sortBy === 'date' ? 'Date' : 'Amount'}
          </Button>
        </div>

        {/* Table */}
        <div className="glass-card overflow-hidden">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <Eye className="h-12 w-12 mb-3 opacity-30" />
              <p className="text-lg font-medium">No transactions found</p>
              <p className="text-sm">Try adjusting your filters</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left text-xs font-medium text-muted-foreground p-4">Date</th>
                    <th className="text-left text-xs font-medium text-muted-foreground p-4">Description</th>
                    <th className="text-left text-xs font-medium text-muted-foreground p-4">Category</th>
                    <th className="text-left text-xs font-medium text-muted-foreground p-4">Type</th>
                    <th className="text-right text-xs font-medium text-muted-foreground p-4">Amount</th>
                    <th className="text-left text-xs font-medium text-muted-foreground p-4">Status</th>
                    {isAdmin && <th className="text-right text-xs font-medium text-muted-foreground p-4">Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {filtered.map((tx) => (
                      <motion.tr
                        key={tx.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
                      >
                        <td className="p-4 text-sm text-muted-foreground">{new Date(tx.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</td>
                        <td className="p-4 text-sm text-foreground font-medium">{tx.description}</td>
                        <td className="p-4"><Badge variant="outline" className="text-xs border-border text-muted-foreground">{tx.category}</Badge></td>
                        <td className="p-4">
                          <Badge className={`text-xs ${tx.type === 'income' ? 'bg-primary/10 text-primary border-primary/20' : 'bg-gold/10 text-gold border-gold/20'}`}>
                            {tx.type}
                          </Badge>
                        </td>
                        <td className={`p-4 text-sm font-semibold text-right ${tx.type === 'income' ? 'text-primary' : 'text-foreground'}`}>
                          {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                        </td>
                        <td className="p-4">
                          <Badge variant="outline" className={`text-xs ${tx.status === 'completed' ? 'border-primary/30 text-primary' : tx.status === 'pending' ? 'border-gold/30 text-gold' : 'border-destructive/30 text-destructive'}`}>
                            {tx.status}
                          </Badge>
                        </td>
                        {isAdmin && (
                          <td className="p-4 text-right">
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent className="bg-card border-border">
                                <AlertDialogHeader>
                                  <AlertDialogTitle className="text-foreground">Are you absolutely sure?</AlertDialogTitle>
                                  <AlertDialogDescription className="text-muted-foreground">
                                    This action cannot be undone. This will permanently delete your transaction and remove the data from our servers.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel className="bg-secondary text-foreground hover:bg-secondary/80 border-border">Cancel</AlertDialogCancel>
                                  <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90" onClick={() => handleDelete(tx.id)}>Yes, delete</AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </td>
                        )}
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default Transactions;
