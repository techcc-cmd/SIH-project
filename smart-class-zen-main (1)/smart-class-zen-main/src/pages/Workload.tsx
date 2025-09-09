import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Users, BarChart3, AlertCircle, TrendingUp, Download, RefreshCw } from "lucide-react";

const Workload = () => {
  const [currentRole, setCurrentRole] = useState<'admin' | 'hod' | 'tutor' | 'student'>('hod');

  const workloadData = [
    {
      name: "Dr. Sarah Johnson",
      totalHours: 18,
      maxHours: 20,
      subjects: ["Machine Learning", "AI Fundamentals"],
      classes: 6,
      utilization: 90,
      status: "optimal",
      trend: "+2"
    },
    {
      name: "Prof. Michael Brown", 
      totalHours: 24,
      maxHours: 20,
      subjects: ["Database Systems", "SQL Programming"],
      classes: 8,
      utilization: 120,
      status: "overloaded",
      trend: "+4"
    },
    {
      name: "Dr. Emily Davis",
      totalHours: 12,
      maxHours: 20,
      subjects: ["Web Development"],
      classes: 4,
      utilization: 60,
      status: "underutilized",
      trend: "-1"
    },
    {
      name: "Dr. James Wilson",
      totalHours: 21,
      maxHours: 20,
      subjects: ["Data Structures", "Algorithms"],
      classes: 7,
      utilization: 105,
      status: "slightly_over",
      trend: "+1"
    },
    {
      name: "Prof. Lisa Anderson",
      totalHours: 19,
      maxHours: 20,
      subjects: ["Software Engineering", "Project Management"],
      classes: 6,
      utilization: 95,
      status: "optimal",
      trend: "0"
    }
  ];

  const recommendations = [
    {
      type: "Redistribute Load",
      description: "Transfer 2 classes from Prof. Brown to Dr. Davis",
      impact: "High",
      effort: "Medium"
    },
    {
      type: "Hire Additional Faculty",
      description: "Consider hiring for Database specialization",
      impact: "High", 
      effort: "High"
    },
    {
      type: "Schedule Optimization",
      description: "Optimize Dr. Wilson's schedule to reduce overtime",
      impact: "Medium",
      effort: "Low"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimal': return 'bg-green-500';
      case 'overloaded': return 'bg-red-500';
      case 'underutilized': return 'bg-blue-500';
      case 'slightly_over': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'optimal': return 'default';
      case 'overloaded': return 'destructive';
      case 'underutilized': return 'secondary';
      case 'slightly_over': return 'outline';
      default: return 'secondary';
    }
  };

  return (
    <DashboardLayout currentRole={currentRole} onRoleChange={setCurrentRole}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Faculty Workload Analysis
            </h1>
            <p className="text-muted-foreground">Monitor and optimize faculty teaching loads</p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Rebalance
            </Button>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Average Workload</p>
                  <p className="text-2xl font-bold">18.8 hrs</p>
                  <p className="text-xs text-green-500">Within limits</p>
                </div>
                <BarChart3 className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Overloaded Faculty</p>
                  <p className="text-2xl font-bold text-red-500">2</p>
                  <p className="text-xs text-muted-foreground">Need attention</p>
                </div>
                <AlertCircle className="h-8 w-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Underutilized</p>
                  <p className="text-2xl font-bold text-blue-500">1</p>
                  <p className="text-xs text-muted-foreground">Can take more</p>
                </div>
                <TrendingUp className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Efficiency</p>
                  <p className="text-2xl font-bold text-green-500">94%</p>
                  <p className="text-xs text-green-500">+3% this week</p>
                </div>
                <Users className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Workload Analysis */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Faculty Workload Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {workloadData.map((faculty, index) => (
                <div key={index} className="p-4 rounded-lg bg-muted/50">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">{faculty.name}</h3>
                      <p className="text-sm text-muted-foreground">{faculty.subjects.join(" • ")}</p>
                      <p className="text-sm text-muted-foreground">{faculty.classes} classes this week</p>
                    </div>
                    <div className="text-right">
                      <Badge variant={getStatusVariant(faculty.status)}>
                        {faculty.status.replace('_', ' ')}
                      </Badge>
                      <p className="text-sm text-muted-foreground mt-1">
                        {faculty.totalHours}/{faculty.maxHours} hours
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Workload Utilization</span>
                      <span className={faculty.utilization > 100 ? 'text-red-500' : 'text-green-500'}>
                        {faculty.utilization}%
                      </span>
                    </div>
                    <Progress 
                      value={Math.min(faculty.utilization, 100)} 
                      className="h-2"
                    />
                    {faculty.utilization > 100 && (
                      <div className="flex items-center gap-1 text-xs text-red-500">
                        <AlertCircle className="h-3 w-3" />
                        <span>Exceeds recommended load by {faculty.utilization - 100}%</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Recommendations */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              AI Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recommendations.map((rec, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800">
                  <div>
                    <h4 className="font-semibold text-blue-900 dark:text-blue-100">{rec.type}</h4>
                    <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">{rec.description}</p>
                    <div className="flex gap-2 mt-2">
                      <Badge variant="outline">Impact: {rec.impact}</Badge>
                      <Badge variant="outline">Effort: {rec.effort}</Badge>
                    </div>
                  </div>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    Apply
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Workload;