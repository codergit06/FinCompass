import { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Mail, Lock, Shield } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { useAppStore } from '@/store/useAppStore';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, fetchBackendData } = useAppStore();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter email and password');
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      
      if (!res.ok) {
        toast.error(data.error || 'Login failed');
        setIsLoading(false);
        return;
      }

      login(data.token, data.user);
      await fetchBackendData();
      toast.success('Successfully logged in!');
      navigate('/');
    } catch (e) {
      console.error(e);
      toast.error('Network error during login');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex w-full items-center justify-center bg-background/80 relative">
      {/* Abstract Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
         <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-electric-blue/20 rounded-full blur-[100px] opacity-50" />
         <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-gold/20 rounded-full blur-[100px] opacity-50" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="glass-card p-8 md:p-12 z-10 w-full max-w-md"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="h-16 w-16 rounded-xl gradient-mint flex items-center justify-center mb-4 shadow-lg shadow-mint/20">
            <Compass className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground tracking-tight">FinCompass</h1>
          <p className="text-muted-foreground mt-2 text-sm">Sign in to your financial dashboard</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-1">
            <Label className="text-muted-foreground">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                type="email" 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
                placeholder="admin@fincompass.com" 
                className="pl-9 bg-secondary/50 border-border text-foreground" 
              />
            </div>
          </div>
          
          <div className="space-y-1">
            <Label className="text-muted-foreground">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                type="password" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                placeholder="••••••••" 
                className="pl-9 bg-secondary/50 border-border text-foreground" 
              />
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full h-11 text-base gradient-mint text-primary-foreground mt-2 hover:shadow-lg hover:shadow-mint/20 transition-all font-semibold"
            disabled={isLoading}
          >
            {isLoading ? 'Authenticating...' : 'Sign In'}
          </Button>

          <div className="bg-secondary/30 rounded-lg p-4 mt-6 border border-border/50 text-xs text-muted-foreground space-y-2">
            <div className="flex items-center gap-2 mb-1 text-foreground font-medium">
              <Shield className="h-3 w-3 text-gold" /> Demo Accounts
            </div>
            <p>Admin: admin@fincompass.com / password123</p>
            <p>Viewer: viewer@fincompass.com / viewer123</p>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;
