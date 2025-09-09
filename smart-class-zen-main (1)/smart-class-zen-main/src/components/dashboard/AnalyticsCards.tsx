import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Users, 
  Calendar, 
  Clock, 
  AlertTriangle, 
  TrendingUp, 
  Building,
  GraduationCap,
  BookOpen
} from 'lucide-react';
import { cn } from '@/lib/utils';

const analyticsData = {
  admin: [
    {
      title: 'Total Faculty',
      value: '45',
      change: '+2 this month',
      icon: Users,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-950/20'
    },
    {
      title: 'Room Utilization',
      value: '87%',
      change: '+5% from last week',
      icon: Building,
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-950/20',
      progress: 87
    },
    {
      title: 'Active Classes',
      value: '128',
      change: 'This semester',
      icon: Calendar,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50 dark:bg-purple-950/20'
    },
    {
      title: 'Schedule Conflicts',
      value: '3',
      change: 'Needs attention',
      icon: AlertTriangle,
      color: 'text-red-500',
      bgColor: 'bg-red-50 dark:bg-red-950/20',
      urgent: true
    }
  ],
  hod: [
    {
      title: 'Department Faculty',
      value: '12',
      change: 'Computer Science',
      icon: Users,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-950/20'
    },
    {
      title: 'Workload Balance',
      value: '78%',
      change: 'Well distributed',
      icon: TrendingUp,
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-950/20',
      progress: 78
    },
    {
      title: 'Pending Approvals',
      value: '5',
      change: 'Schedule changes',
      icon: Clock,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50 dark:bg-orange-950/20'
    }
  ],
  tutor: [
    {
      title: 'My Classes',
      value: '8',
      change: 'This semester',
      icon: BookOpen,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-950/20'
    },
    {
      title: 'Teaching Hours',
      value: '24/week',
      change: 'Within limits',
      icon: Clock,
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-950/20'
    },
    {
      title: 'Student Strength',
      value: '240',
      change: 'Total enrolled',
      icon: GraduationCap,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50 dark:bg-purple-950/20'
    }
  ],
  student: [
    {
      title: 'Total Subjects',
      value: '6',
      change: 'This semester',
      icon: BookOpen,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-950/20'
    },
    {
      title: 'Weekly Hours',
      value: '30',
      change: 'Class hours',
      icon: Clock,
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-950/20'
    },
    {
      title: 'Attendance',
      value: '92%',
      change: 'Good standing',
      icon: Calendar,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50 dark:bg-purple-950/20',
      progress: 92
    }
  ]
};

interface AnalyticsCardsProps {
  role: 'admin' | 'hod' | 'tutor' | 'student';
}

export function AnalyticsCards({ role }: AnalyticsCardsProps) {
  const data = analyticsData[role];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {data.map((item, index) => (
        <Card 
          key={item.title} 
          className={cn(
            "hover-lift glass-card border-card-border/50",
            item.urgent && "ring-2 ring-red-500/20"
          )}
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {item.title}
            </CardTitle>
            <div className={cn("p-2 rounded-lg", item.bgColor)}>
              <item.icon className={cn("h-4 w-4", item.color)} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold">{item.value}</div>
                <div className="flex items-center gap-2 mt-1">
                  <p className={cn(
                    "text-xs",
                    item.urgent ? "text-red-600 dark:text-red-400" : "text-muted-foreground"
                  )}>
                    {item.change}
                  </p>
                  {item.urgent && (
                    <Badge variant="destructive" className="px-1 py-0 text-xs">
                      Urgent
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            {item.progress && (
              <div className="mt-3">
                <Progress 
                  value={item.progress} 
                  className="h-2" 
                />
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}