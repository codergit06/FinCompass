import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from './AppSidebar';
import { useAppStore } from '@/store/useAppStore';
import { Badge } from '@/components/ui/badge';
import { Eye } from 'lucide-react';

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const { user } = useAppStore();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-14 flex items-center justify-between border-b border-border px-4 bg-background/80 backdrop-blur-md sticky top-0 z-30">
            <div className="flex items-center gap-3">
              <SidebarTrigger />
            </div>
            <div className="flex items-center gap-3">
              {user?.role === 'viewer' && (
                <Badge variant="outline" className="border-electric-blue text-electric-blue gap-1">
                  <Eye className="h-3 w-3" />
                  View Only
                </Badge>
              )}
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full gradient-mixed flex items-center justify-center text-xs font-bold text-primary-foreground">
                  {user?.name?.split(' ').map(n => n[0]).join('') || '?'}
                </div>
                <span className="text-sm font-medium text-foreground hidden sm:block">{user?.name || 'Loading...'}</span>
              </div>
            </div>
          </header>
          <main className="flex-1 p-4 md:p-6 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
