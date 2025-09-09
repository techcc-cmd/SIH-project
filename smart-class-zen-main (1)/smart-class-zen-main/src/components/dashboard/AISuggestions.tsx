import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Sparkles, 
  AlertCircle, 
  CheckCircle, 
  Clock, 
  UserX,
  Calendar,
  TrendingUp
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const aiSuggestions = [
  {
    id: 1,
    type: 'faculty_absence',
    priority: 'high',
    title: 'Faculty Absence Predicted',
    description: 'Dr. Smith has a pattern indicating potential absence on Friday. Consider arranging a substitute.',
    action: 'Assign Substitute',
    icon: UserX,
    color: 'text-red-500',
    bgColor: 'bg-red-50 dark:bg-red-950/20'
  },
  {
    id: 2,
    type: 'room_optimization',
    priority: 'medium',
    title: 'Room Utilization Optimization',
    description: 'CS-301 is underutilized on Wednesdays. Consider moving the Physics lab here to optimize space.',
    action: 'Optimize Schedule',
    icon: TrendingUp,
    color: 'text-blue-500',
    bgColor: 'bg-blue-50 dark:bg-blue-950/20'
  },
  {
    id: 3,
    type: 'schedule_conflict',
    priority: 'high',
    title: 'Potential Schedule Conflict',
    description: 'Two classes scheduled in CS-101 at 2:00 PM on Thursday. Auto-resolution suggested.',
    action: 'Auto-Resolve',
    icon: AlertCircle,
    color: 'text-orange-500',
    bgColor: 'bg-orange-50 dark:bg-orange-950/20'
  },
  {
    id: 4,
    type: 'workload_balance',
    priority: 'low',
    title: 'Faculty Workload Balancing',
    description: 'Prof. Johnson has lighter load this week. Available for additional classes if needed.',
    action: 'View Details',
    icon: CheckCircle,
    color: 'text-green-500',
    bgColor: 'bg-green-50 dark:bg-green-950/20'
  }
];

const priorityColors = {
  high: 'bg-red-500',
  medium: 'bg-orange-500',
  low: 'bg-green-500'
};

export function AISuggestions() {
  const { toast } = useToast();

  const handleApplySuggestion = (suggestion: string) => {
    toast({
      title: "Suggestion Applied",
      description: `Successfully applied: ${suggestion}`,
    });
  };

  const handleDismissSuggestion = (suggestion: string) => {
    toast({
      title: "Suggestion Dismissed", 
      description: `Dismissed: ${suggestion}`,
    });
  };

  return (
    <Card className="glass-card">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-gradient-primary">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <CardTitle>AI Suggestions</CardTitle>
        </div>
        <Badge variant="secondary" className="animate-pulse-slow">
          4 Active
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {aiSuggestions.map((suggestion, index) => (
            <div
              key={suggestion.id}
              className={cn(
                "p-4 rounded-lg border transition-all duration-200 hover:shadow-md",
                "animate-fade-in",
                suggestion.priority === 'high' ? 'border-red-200 dark:border-red-800/30' :
                suggestion.priority === 'medium' ? 'border-orange-200 dark:border-orange-800/30' :
                'border-green-200 dark:border-green-800/30'
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-3">
                <div className={cn("p-2 rounded-lg", suggestion.bgColor)}>
                  <suggestion.icon className={cn("h-4 w-4", suggestion.color)} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-sm">{suggestion.title}</h4>
                    <div className={cn(
                      "w-2 h-2 rounded-full",
                      priorityColors[suggestion.priority]
                    )} />
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3">
                    {suggestion.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>2 minutes ago</span>
                    </div>
                    
                    <Button 
                      size="sm" 
                      variant={suggestion.priority === 'high' ? 'default' : 'outline'}
                      className="h-7 text-xs"
                      onClick={() => handleApplySuggestion(suggestion.title)}
                    >
                      {suggestion.action}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 pt-4 border-t">
          <Button variant="ghost" className="w-full text-sm">
            View All Suggestions
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}