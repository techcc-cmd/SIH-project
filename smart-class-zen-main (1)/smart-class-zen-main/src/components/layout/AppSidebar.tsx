import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Settings, 
  BarChart3, 
  Clock, 
  BookOpen, 
  Shield,
  Sparkles,
  FileText,
  ClipboardList,
  UserCheck,
  GraduationCap,
  CalendarOff
} from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface AppSidebarProps {
  currentRole: 'admin' | 'hod' | 'tutor' | 'student';
}

const navigationItems = {
  admin: [
    { title: 'Dashboard', url: '/', icon: LayoutDashboard },
    { title: 'Analytics', url: '/analytics', icon: BarChart3 },
    { title: 'Timetable', url: '/timetable', icon: Calendar },
    { title: 'Faculty Management', url: '/faculty', icon: Users },
    { title: 'Leave Management', url: '/leaves', icon: CalendarOff },
    { title: 'OD Management', url: '/od-requests', icon: ClipboardList },
    { title: 'Mark Management', url: '/marks', icon: GraduationCap },
    { title: 'Permissions', url: '/permissions', icon: Shield },
    { title: 'AI Suggestions', url: '/ai-suggestions', icon: Sparkles },
    { title: 'Reports', url: '/reports', icon: FileText },
    { title: 'Settings', url: '/settings', icon: Settings },
  ],
  hod: [
    { title: 'Dashboard', url: '/', icon: LayoutDashboard },
    { title: 'Department Schedule', url: '/department', icon: Calendar },
    { title: 'Faculty Workload', url: '/workload', icon: Users },
    { title: 'Leave Approvals', url: '/leaves', icon: UserCheck },
    { title: 'OD Approvals', url: '/od-requests', icon: ClipboardList },
    { title: 'View Marks', url: '/marks', icon: GraduationCap },
    { title: 'Analytics', url: '/analytics', icon: BarChart3 },
    { title: 'Settings', url: '/settings', icon: Settings },
  ],
  tutor: [
    { title: 'Dashboard', url: '/', icon: LayoutDashboard },
    { title: 'My Classes', url: '/classes', icon: BookOpen },
    { title: 'Schedule', url: '/schedule', icon: Calendar },
    { title: 'Apply Leave', url: '/leaves', icon: CalendarOff },
    { title: 'Apply OD', url: '/od-requests', icon: ClipboardList },
    { title: 'Mark Students', url: '/marks', icon: GraduationCap },
    { title: 'Availability', url: '/availability', icon: Clock },
    { title: 'Settings', url: '/settings', icon: Settings },
  ],
  student: [
    { title: 'Dashboard', url: '/', icon: LayoutDashboard },
    { title: 'My Timetable', url: '/timetable', icon: Calendar },
    { title: 'Apply Leave', url: '/leaves', icon: CalendarOff },
    { title: 'Apply OD', url: '/od-requests', icon: ClipboardList },
    { title: 'View Marks', url: '/marks', icon: GraduationCap },
    { title: 'Preferences', url: '/preferences', icon: Settings },
  ],
};

export function AppSidebar({ currentRole }: AppSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;
  
  const items = navigationItems[currentRole];
  
  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath.startsWith(path);
  };
  
  const getRoleBadgeClass = (role: string) => {
    const classes = {
      admin: 'role-admin',
      hod: 'role-hod', 
      tutor: 'role-tutor',
      student: 'role-student'
    };
    return classes[role as keyof typeof classes];
  };

  return (
    <Sidebar className={cn(collapsed ? "w-16" : "w-64", "transition-all duration-300")}>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-gradient-primary">
            <Calendar className="h-6 w-6 text-white" />
          </div>
          {!collapsed && (
            <div>
              <h2 className="font-bold text-lg text-foreground">SmartClass</h2>
              <span className={cn(
                "text-xs px-2 py-1 rounded-full font-medium capitalize",
                getRoleBadgeClass(currentRole)
              )}>
                {currentRole}
              </span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200",
                        isActive(item.url)
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "hover:bg-secondary text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <item.icon className="h-5 w-5 flex-shrink-0" />
                      {!collapsed && <span className="font-medium">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}