import { useState } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from './AppSidebar';
import { DashboardHeader } from './DashboardHeader';
import { cn } from '@/lib/utils';

interface DashboardLayoutProps {
  children: React.ReactNode;
  currentRole: 'admin' | 'hod' | 'tutor' | 'student';
  onRoleChange: (role: 'admin' | 'hod' | 'tutor' | 'student') => void;
}

export function DashboardLayout({ children, currentRole, onRoleChange }: DashboardLayoutProps) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar currentRole={currentRole} />
        
        <div className="flex-1 flex flex-col">
          <DashboardHeader 
            currentRole={currentRole} 
            onRoleChange={onRoleChange}
          />
          
          <main className="flex-1 p-6 overflow-auto">
            <div className="animate-fade-in">
              {children}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}