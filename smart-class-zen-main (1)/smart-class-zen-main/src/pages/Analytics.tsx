import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BarChart3, TrendingUp, Users, Calendar, Download, Filter } from "lucide-react";
import { AnalyticsCards } from "@/components/dashboard/AnalyticsCards";

const Analytics = () => {
  const [currentRole, setCurrentRole] = useState<'admin' | 'hod' | 'tutor' | 'student'>('admin');
  const [timeRange, setTimeRange] = useState('7d');

  const detailedMetrics = {
    roomUtilization: [
      { room: 'CS-101', utilization: 85, status: 'high' },
      { room: 'CS-201', utilization: 72, status: 'medium' },
      { room: 'CS-301', utilization: 95, status: 'high' },
      { room: 'MATH-101', utilization: 45, status: 'low' },
      { room: 'PHY-101', utilization: 68, status: 'medium' }
    ],
    facultyWorkload: [
      { name: 'Dr. Smith', hours: 18, status: 'optimal' },
      { name: 'Prof. Johnson', hours: 24, status: 'high' },
      { name: 'Dr. Brown', hours: 12, status: 'low' },
      { name: 'Dr. Wilson', hours: 20, status: 'optimal' },
      { name: 'Prof. Davis', hours: 26, status: 'high' }
    ]
  };

  return (
    <DashboardLayout currentRole={currentRole} onRoleChange={setCurrentRole}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Analytics Dashboard
            </h1>
            <p className="text-muted-foreground">Comprehensive insights and performance metrics</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              {['7d', '30d', '90d'].map((range) => (
                <Button
                  key={range}
                  variant={timeRange === range ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setTimeRange(range)}
                >
                  {range}
                </Button>
              ))}
            </div>
            <Button className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Analytics Cards */}
        <AnalyticsCards role={currentRole} />

        {/* Detailed Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Room Utilization Details */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                Room Utilization Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {detailedMetrics.roomUtilization.map((room, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div>
                      <p className="font-medium">{room.room}</p>
                      <p className="text-sm text-muted-foreground">{room.utilization}% utilized</p>
                    </div>
                    <Badge variant={
                      room.status === 'high' ? 'destructive' :
                      room.status === 'medium' ? 'default' : 'secondary'
                    }>
                      {room.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Faculty Workload Details */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Faculty Workload Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {detailedMetrics.facultyWorkload.map((faculty, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div>
                      <p className="font-medium">{faculty.name}</p>
                      <p className="text-sm text-muted-foreground">{faculty.hours} hours/week</p>
                    </div>
                    <Badge variant={
                      faculty.status === 'high' ? 'destructive' :
                      faculty.status === 'optimal' ? 'default' : 'secondary'
                    }>
                      {faculty.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Trends and Insights */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Key Insights & Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800">
                <h4 className="font-semibold text-blue-900 dark:text-blue-100">Peak Usage Hours</h4>
                <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">10 AM - 2 PM shows highest room utilization</p>
              </div>
              <div className="p-4 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800">
                <h4 className="font-semibold text-green-900 dark:text-green-100">Efficiency Gain</h4>
                <p className="text-sm text-green-700 dark:text-green-300 mt-1">15% improvement in schedule optimization</p>
              </div>
              <div className="p-4 rounded-lg bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-800">
                <h4 className="font-semibold text-orange-900 dark:text-orange-100">Attention Needed</h4>
                <p className="text-sm text-orange-700 dark:text-orange-300 mt-1">3 faculty members are overloaded</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;