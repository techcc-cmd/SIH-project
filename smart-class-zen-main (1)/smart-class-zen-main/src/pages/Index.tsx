import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { AnalyticsCards } from "@/components/dashboard/AnalyticsCards";
import { TimetableGrid } from "@/components/dashboard/TimetableGrid";
import { AISuggestions } from "@/components/dashboard/AISuggestions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Download, 
  FileText, 
  BarChart3, 
  Users, 
  Calendar,
  Bell,
  Settings,
  Sparkles
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [currentRole, setCurrentRole] = useState<'admin' | 'hod' | 'tutor' | 'student'>('admin');
  const { toast } = useToast();

  const getRoleWelcomeMessage = (role: string) => {
    const messages = {
      admin: "Welcome back, Administrator! Here's your system overview.",
      hod: "Good morning, Head of Department! Your department insights await.",
      tutor: "Hello Faculty! Your teaching dashboard is ready.",
      student: "Hi there! Check your personalized academic schedule."
    };
    return messages[role as keyof typeof messages];
  };

  const getQuickActions = (role: string) => {
    const actions = {
      admin: [
        { label: "Manage Faculty", icon: Users, variant: "default" as const },
        { label: "System Settings", icon: Settings, variant: "outline" as const },
        { label: "Export Reports", icon: Download, variant: "outline" as const }
      ],
      hod: [
        { label: "Approve Changes", icon: FileText, variant: "default" as const },
        { label: "View Analytics", icon: BarChart3, variant: "outline" as const },
        { label: "Faculty Workload", icon: Users, variant: "outline" as const }
      ],
      tutor: [
        { label: "My Schedule", icon: Calendar, variant: "default" as const },
        { label: "Update Availability", icon: Bell, variant: "outline" as const },
        { label: "Request Swap", icon: FileText, variant: "outline" as const }
      ],
      student: [
        { label: "View Timetable", icon: Calendar, variant: "default" as const },
        { label: "Set Preferences", icon: Settings, variant: "outline" as const },
        { label: "Notifications", icon: Bell, variant: "outline" as const }
      ]
    };
    return actions[role as keyof typeof actions];
  };

  const handleQuickAction = (actionLabel: string) => {
    toast({
      title: `${actionLabel} Clicked`,
      description: `Opening ${actionLabel.toLowerCase()} interface...`,
    });
  };

  const handleExportAction = (type: string) => {
    toast({
      title: "Export Started",
      description: `Generating ${type} export file...`,
    });
  };

  return (
    <DashboardLayout currentRole={currentRole} onRoleChange={setCurrentRole}>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Smart Classroom Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">
              {getRoleWelcomeMessage(currentRole)}
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            {getQuickActions(currentRole).map((action, index) => (
              <Button 
                key={action.label} 
                variant={action.variant}
                className="gap-2"
                size="sm"
                onClick={() => handleQuickAction(action.label)}
              >
                <action.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{action.label}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Analytics Cards */}
        <AnalyticsCards role={currentRole} />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Timetable - Takes 2 columns on large screens */}
          <div className="lg:col-span-2">
            <TimetableGrid role={currentRole} />
          </div>

          {/* Right Sidebar - AI Suggestions and Quick Stats */}
          <div className="space-y-6">
            {(currentRole === 'admin' || currentRole === 'hod') && (
              <AISuggestions />
            )}
            
            {/* Recent Activity Card */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { action: "Schedule updated", time: "2 min ago", type: "success" },
                    { action: "New faculty added", time: "15 min ago", type: "info" },
                    { action: "Room conflict resolved", time: "1 hour ago", type: "warning" },
                    { action: "Report generated", time: "2 hours ago", type: "default" }
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${
                          activity.type === 'success' ? 'bg-green-500' :
                          activity.type === 'warning' ? 'bg-orange-500' :
                          activity.type === 'info' ? 'bg-blue-500' :
                          'bg-gray-500'
                        }`} />
                        <span className="text-sm">{activity.action}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Export Options */}
            {(currentRole === 'admin' || currentRole === 'hod') && (
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Download className="h-5 w-5 text-primary" />
                    Export Options
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button 
                      variant="outline" 
                      className="w-full justify-start gap-2"
                      onClick={() => handleExportAction('Schedule Report (PDF)')}
                    >
                      <FileText className="h-4 w-4" />
                      Schedule Report (PDF)
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start gap-2"
                      onClick={() => handleExportAction('Analytics (Excel)')}
                    >
                      <BarChart3 className="h-4 w-4" />
                      Analytics (Excel)
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start gap-2"
                      onClick={() => handleExportAction('Faculty Report (PDF)')}
                    >
                      <Users className="h-4 w-4" />
                      Faculty Report (PDF)
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Bottom Stats for Students */}
        {currentRole === 'student' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  Personalized Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20">
                    <p className="text-sm font-medium">Study Group Available</p>
                    <p className="text-xs text-muted-foreground">Data Structures - Tomorrow 3 PM</p>
                  </div>
                  <div className="p-3 rounded-lg bg-green-50 dark:bg-green-950/20">
                    <p className="text-sm font-medium">Free Slot Detected</p>
                    <p className="text-xs text-muted-foreground">Perfect time for library session</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Quick Preferences</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Morning Classes</span>
                    <Badge variant="secondary">Preferred</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Weekend Sessions</span>
                    <Badge variant="outline">Optional</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Lab Sessions</span>
                    <Badge variant="default">Required</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Index;
