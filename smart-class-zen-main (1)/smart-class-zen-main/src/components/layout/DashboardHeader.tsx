import { Bell, Search, User, ChevronDown, Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Badge } from '@/components/ui/badge';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';

interface DashboardHeaderProps {
  currentRole: 'admin' | 'hod' | 'tutor' | 'student';
  onRoleChange: (role: 'admin' | 'hod' | 'tutor' | 'student') => void;
}

const roleColors = {
  admin: 'bg-red-500 hover:bg-red-600',
  hod: 'bg-blue-500 hover:bg-blue-600',
  tutor: 'bg-green-500 hover:bg-green-600',
  student: 'bg-purple-500 hover:bg-purple-600'
};

const roleLabels = {
  admin: 'Administrator',
  hod: 'Head of Department',
  tutor: 'Faculty',
  student: 'Student'
};

export function DashboardHeader({ currentRole, onRoleChange }: DashboardHeaderProps) {
  const { theme, setTheme } = useTheme();

  return (
    <header className="h-16 border-b bg-card/50 backdrop-blur-sm flex items-center gap-4 px-6">
      <SidebarTrigger className="hover:bg-secondary" />
      
      <div className="flex-1 flex items-center gap-4">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search..." 
            className="pl-10 bg-background/50 border-border/50 focus:bg-background"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Theme Toggle */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2"
        >
          {theme === 'dark' ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </Button>

        {/* Notifications */}
        <Button variant="ghost" size="sm" className="relative p-2">
          <Bell className="h-4 w-4" />
          <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-destructive">
            3
          </Badge>
        </Button>

        {/* Role Switcher (Demo) */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="outline" 
              className={cn(
                "gap-2 text-white border-white/20",
                roleColors[currentRole]
              )}
            >
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">{roleLabels[currentRole]}</span>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Switch Role (Demo)</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {Object.entries(roleLabels).map(([role, label]) => (
              <DropdownMenuItem
                key={role}
                onClick={() => onRoleChange(role as any)}
                className={cn(
                  "cursor-pointer",
                  currentRole === role && "bg-primary text-primary-foreground"
                )}
              >
                <User className="mr-2 h-4 w-4" />
                {label}
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile Settings</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">Sign Out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}