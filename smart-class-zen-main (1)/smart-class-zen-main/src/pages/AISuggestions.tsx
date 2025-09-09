import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { AISuggestions as AISuggestionsComponent } from "@/components/dashboard/AISuggestions";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Brain, TrendingUp, AlertTriangle, CheckCircle, Clock, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AISuggestions = () => {
  const [currentRole, setCurrentRole] = useState<'admin' | 'hod' | 'tutor' | 'student'>('admin');
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const suggestions = [
    {
      id: 1,
      type: 'optimization',
      title: 'Room Utilization Optimization',
      description: 'Move CS-301 classes to CS-101 during 2-4 PM to improve room utilization by 15%',
      impact: 'high',
      confidence: 92,
      status: 'pending'
    },
    {
      id: 2,
      type: 'workload',
      title: 'Faculty Workload Balancing',
      description: 'Redistribute 2 classes from Prof. Johnson (24h) to Dr. Brown (12h) for better balance',
      impact: 'medium',
      confidence: 87,
      status: 'pending'
    },
    {
      id: 3,
      type: 'prediction',
      title: 'Attendance Pattern Alert',
      description: 'Friday 4-5 PM classes show 30% lower attendance. Consider rescheduling.',
      impact: 'medium',
      confidence: 78,
      status: 'new'
    },
    {
      id: 4,
      type: 'conflict',
      title: 'Potential Schedule Conflict',
      description: 'Dr. Smith might have overlapping commitments next Tuesday. Suggest backup plan.',
      impact: 'low',
      confidence: 65,
      status: 'applied'
    }
  ];

  const insights = [
    {
      title: 'Peak Usage Prediction',
      description: 'Next week will see 20% higher room demand on Wednesday',
      icon: TrendingUp,
      color: 'text-blue-500'
    },
    {
      title: 'Faculty Absence Forecast',
      description: '2 faculty members likely to request leave in next 2 weeks',
      icon: AlertTriangle,
      color: 'text-orange-500'
    },
    {
      title: 'Optimal Schedule Window',
      description: 'Best time slots for new classes: Tue/Thu 10-11 AM',
      icon: Clock,
      color: 'text-green-500'
    }
  ];

  const handleApplySuggestion = async (id: number) => {
    setIsGenerating(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsGenerating(false);
    
    toast({
      title: "Suggestion Applied",
      description: "The AI suggestion has been successfully implemented.",
    });
  };

  const handleGenerateNew = async () => {
    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsGenerating(false);
    
    toast({
      title: "New Suggestions Generated",
      description: "AI has analyzed recent data and generated fresh recommendations.",
    });
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-red-500 bg-red-50 dark:bg-red-950/20';
      case 'medium': return 'text-orange-500 bg-orange-50 dark:bg-orange-950/20';
      case 'low': return 'text-blue-500 bg-blue-50 dark:bg-blue-950/20';
      default: return 'text-gray-500 bg-gray-50 dark:bg-gray-950/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'applied': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'pending': return <Clock className="h-4 w-4 text-orange-500" />;
      case 'new': return <Sparkles className="h-4 w-4 text-blue-500" />;
      default: return null;
    }
  };

  return (
    <DashboardLayout currentRole={currentRole} onRoleChange={setCurrentRole}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              AI Suggestions
            </h1>
            <p className="text-muted-foreground">Intelligent recommendations for schedule optimization</p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={handleGenerateNew}
              disabled={isGenerating}
            >
              <RefreshCw className={`h-4 w-4 ${isGenerating ? 'animate-spin' : ''}`} />
              Generate New
            </Button>
            <Button className="gap-2">
              <Brain className="h-4 w-4" />
              AI Insights
            </Button>
          </div>
        </div>

        {/* AI Insights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {insights.map((insight, index) => (
            <Card key={index} className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg bg-primary/10`}>
                    <insight.icon className={`h-5 w-5 ${insight.color}`} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">{insight.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{insight.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main AI Suggestions Component */}
        <AISuggestionsComponent />

        {/* Detailed Suggestions */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Detailed AI Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {suggestions.map((suggestion) => (
                <div key={suggestion.id} className="p-4 rounded-lg border border-border/50 bg-card/50">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {getStatusIcon(suggestion.status)}
                        <h4 className="font-semibold">{suggestion.title}</h4>
                        <Badge variant="outline" className={getImpactColor(suggestion.impact)}>
                          {suggestion.impact} impact
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {suggestion.confidence}% confidence
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{suggestion.description}</p>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-muted rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full transition-all duration-300" 
                            style={{ width: `${suggestion.confidence}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground">{suggestion.confidence}%</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      {suggestion.status === 'pending' && (
                        <>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleApplySuggestion(suggestion.id)}
                            disabled={isGenerating}
                          >
                            Apply
                          </Button>
                          <Button variant="ghost" size="sm">
                            Dismiss
                          </Button>
                        </>
                      )}
                      {suggestion.status === 'applied' && (
                        <Badge variant="default" className="text-green-600 bg-green-100 dark:bg-green-900/20">
                          Applied
                        </Badge>
                      )}
                      {suggestion.status === 'new' && (
                        <Badge variant="secondary">
                          New
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Performance Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>AI Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Suggestion Accuracy</span>
                  <span className="font-bold text-green-500">94.2%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Applied Suggestions</span>
                  <span className="font-bold">847</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Efficiency Gained</span>
                  <span className="font-bold text-blue-500">+18.5%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Conflicts Prevented</span>
                  <span className="font-bold text-orange-500">23</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Recent AI Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <div>
                    <p className="text-sm font-medium">Optimized room allocation</p>
                    <p className="text-xs text-muted-foreground">2 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                  <div>
                    <p className="text-sm font-medium">Predicted faculty absence</p>
                    <p className="text-xs text-muted-foreground">15 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-orange-500" />
                  <div>
                    <p className="text-sm font-medium">Detected schedule conflict</p>
                    <p className="text-xs text-muted-foreground">1 hour ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AISuggestions;