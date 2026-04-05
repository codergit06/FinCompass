import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Target, CheckCircle2, Trash2, PartyPopper } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

const BucketListPage = () => {
  const { bucketList, user, addBucketItem, toggleBucketItem, removeBucketItem } = useAppStore();
  const isAdmin = user?.role === 'admin';
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newItem, setNewItem] = useState({ title: '', targetAmount: '', category: '', deadline: '' });

  const handleAdd = () => {
    if (!newItem.title || !newItem.targetAmount) return;
    addBucketItem({
      id: Date.now().toString(),
      title: newItem.title,
      targetAmount: parseFloat(newItem.targetAmount),
      savedAmount: 0,
      deadline: newItem.deadline || '2026-12-31',
      completed: false,
      category: newItem.category || 'General',
    });
    setNewItem({ title: '', targetAmount: '', category: '', deadline: '' });
    setDialogOpen(false);
    toast.success('Goal added to bucket list!');
  };

  const handleRemove = (id: string) => {
    removeBucketItem(id);
    toast.success('Goal deleted successfully!');
  };

  const formatCurrency = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

  const active = bucketList.filter((b) => !b.completed);
  const completed = bucketList.filter((b) => b.completed);

  return (
    <AppLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Bucket List</h1>
            <p className="text-muted-foreground mt-1">Plan and track your financial goals</p>
          </div>
          {isAdmin && (
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 gradient-mint text-primary-foreground hover:opacity-90">
                  <Plus className="h-4 w-4" />
                  Add Goal
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-border">
                <DialogHeader>
                  <DialogTitle className="text-foreground">New Goal</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label className="text-muted-foreground">Goal Title</Label>
                    <Input value={newItem.title} onChange={(e) => setNewItem({ ...newItem, title: e.target.value })} placeholder="e.g. Buy MacBook Pro" className="bg-secondary border-border text-foreground" />
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Target Amount (₹)</Label>
                    <Input type="number" value={newItem.targetAmount} onChange={(e) => setNewItem({ ...newItem, targetAmount: e.target.value })} className="bg-secondary border-border text-foreground" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground">Category</Label>
                      <Input value={newItem.category} onChange={(e) => setNewItem({ ...newItem, category: e.target.value })} placeholder="Tech, Travel..." className="bg-secondary border-border text-foreground" />
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Deadline</Label>
                      <Input type="date" value={newItem.deadline} onChange={(e) => setNewItem({ ...newItem, deadline: e.target.value })} className="bg-secondary border-border text-foreground" />
                    </div>
                  </div>
                  <Button onClick={handleAdd} className="w-full gradient-mint text-primary-foreground hover:opacity-90">Add Goal</Button>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>

        {/* Active Goals */}
        {active.length === 0 && completed.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-16 flex flex-col items-center justify-center text-center">
            <Target className="h-16 w-16 text-muted-foreground/30 mb-4" />
            <p className="text-lg font-medium text-muted-foreground">No goals yet</p>
            <p className="text-sm text-muted-foreground/70 mt-1">Start planning your financial future</p>
          </motion.div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AnimatePresence>
                {active.map((item, i) => {
                  const pct = Math.min((item.savedAmount / item.targetAmount) * 100, 100);
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: i * 0.05 }}
                      className="glass-card p-5 hover:scale-[1.01] transition-transform"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-foreground">{item.title}</h3>
                          <Badge variant="outline" className="text-xs border-border text-muted-foreground mt-1">{item.category}</Badge>
                        </div>
                        {isAdmin && (
                          <div className="flex gap-1">
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary" onClick={() => { toggleBucketItem(item.id); toast.success('Goal completed! 🎉'); }}>
                              <CheckCircle2 className="h-4 w-4" />
                            </Button>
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
                                    This action cannot be undone. This will permanently delete your financial goal.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel className="bg-secondary text-foreground hover:bg-secondary/80 border-border">Cancel</AlertDialogCancel>
                                  <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90" onClick={() => handleRemove(item.id)}>Yes, delete</AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        )}
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Saved: {formatCurrency(item.savedAmount)}</span>
                          <span className="text-foreground font-medium">{formatCurrency(item.targetAmount)}</span>
                        </div>
                        <Progress value={pct} className="h-2 bg-secondary [&>div]:gradient-mint" />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{pct.toFixed(0)}% complete</span>
                          <span>Due: {new Date(item.deadline).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {completed.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <PartyPopper className="h-5 w-5 text-gold" />
                  <h2 className="text-lg font-semibold text-foreground">Completed</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {completed.map((item) => (
                    <div key={item.id} className="glass-card p-5 opacity-70">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                        <h3 className="font-semibold text-foreground line-through">{item.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{formatCurrency(item.targetAmount)}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </AppLayout>
  );
};

export default BucketListPage;
