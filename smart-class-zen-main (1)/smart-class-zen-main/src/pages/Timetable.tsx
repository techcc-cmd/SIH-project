import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { TimetableGrid } from "@/components/dashboard/TimetableGrid";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Filter, Download, Plus, Search, RefreshCw } from "lucide-react";
import { Input } from "@/components/ui/input";

const Timetable = () => {
  const [currentRole, setCurrentRole] = useState<'admin' | 'hod' | 'tutor' | 'student'>('admin');
  const [viewMode, setViewMode] = useState<'week' | 'month'>('week');
  const [selectedWeek, setSelectedWeek] = useState('current');

  const conflicts = [
    { type: 'Room Conflict', details: 'CS-101 double booked at 10 AM Monday', severity: 'high' },
    { type: 'Faculty Overlap', details: 'Dr. Smith scheduled in two places', severity: 'medium' },
    { type: 'Student Clash', details: 'Batch CS-3A has overlapping classes', severity: 'low' }
  ];

  const recentChanges = [
    { action: 'Added new class', details: 'Machine Learning - Thursday 2 PM', time: '5 min ago' },
    { action: 'Room changed', details: 'Database Systems moved to CS-301', time: '12 min ago' },
    { action: 'Faculty updated', details: 'Dr. Wilson assigned to Web Dev', time: '25 min ago' }
  ];

  return (
    <DashboardLayout currentRole={currentRole} onRoleChange={setCurrentRole}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Timetable Management
            </h1>
            <p className="text-muted-foreground">
              {currentRole === 'admin' ? 'Manage and optimize schedules system-wide' : 
               currentRole === 'student' ? 'View your personalized class schedule' :
               'Manage your department schedule'}
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              {['week', 'month'].map((mode) => (
                <Button
                  key={mode}
                  variant={viewMode === mode ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode(mode as 'week' | 'month')}
                >
                  {mode}
                </Button>
              ))}
            </div>
            {(currentRole === 'admin' || currentRole === 'hod') && (
              <>
                <Button variant="outline" className="gap-2">
                  <RefreshCw className="h-4 w-4" />
                  Auto-Optimize
                </Button>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Class
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search classes, faculty, or rooms..." 
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Conflicts Alert */}
        {(currentRole === 'admin' || currentRole === 'hod') && conflicts.length > 0 && (
          <Card className="border-destructive/50 bg-destructive/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <Calendar className="h-5 w-5" />
                Schedule Conflicts ({conflicts.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {conflicts.map((conflict, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-background/50">
                    <div>
                      <p className="font-medium">{conflict.type}</p>
                      <p className="text-sm text-muted-foreground">{conflict.details}</p>
                    </div>
                    <Badge variant={
                      conflict.severity === 'high' ? 'destructive' :
                      conflict.severity === 'medium' ? 'default' : 'secondary'
                    }>
                      {conflict.severity}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Main Timetable Grid */}
        <TimetableGrid role={currentRole} />

        {/* Recent Changes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {/* Quick Stats */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Schedule Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary">156</p>
                    <p className="text-sm text-muted-foreground">Total Classes</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-500">142</p>
                    <p className="text-sm text-muted-foreground">Scheduled</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-orange-500">3</p>
                    <p className="text-sm text-muted-foreground">Conflicts</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-500">87%</p>
                    <p className="text-sm text-muted-foreground">Efficiency</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Recent Changes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentChanges.map((change, index) => (
                  <div key={index} className="p-3 rounded-lg bg-muted/50">
                    <p className="font-medium text-sm">{change.action}</p>
                    <p className="text-xs text-muted-foreground mt-1">{change.details}</p>
                    <p className="text-xs text-primary mt-1">{change.time}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Timetable;