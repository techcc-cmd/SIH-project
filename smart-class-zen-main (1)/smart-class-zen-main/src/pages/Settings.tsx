import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings as SettingsIcon, Bell, Shield, User, Palette, Database, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Settings = () => {
  const [currentRole, setCurrentRole] = useState<'admin' | 'hod' | 'tutor' | 'student'>('admin');
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      push: true,
      schedule: true,
      conflicts: true
    },
    schedule: {
      autoOptimize: true,
      conflictDetection: true,
      workloadBalance: false,
      studentPreferences: true
    },
    system: {
      darkMode: false,
      compactView: false,
      autoSave: true,
      aiSuggestions: true
    }
  });
  
  const { toast } = useToast();

  const handleSettingChange = (category: string, setting: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [setting]: value
      }
    }));
  };

  const handleSave = () => {
    toast({
      title: "Settings Saved",
      description: "Your preferences have been updated successfully.",
    });
  };

  return (
    <DashboardLayout currentRole={currentRole} onRoleChange={setCurrentRole}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Settings
            </h1>
            <p className="text-muted-foreground">Manage your preferences and system configuration</p>
          </div>
          
          <Button onClick={handleSave} className="gap-2">
            <SettingsIcon className="h-4 w-4" />
            Save Changes
          </Button>
        </div>

        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
            <TabsTrigger value="permissions">Permissions</TabsTrigger>
          </TabsList>

          {/* General Settings */}
          <TabsContent value="general">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5 text-primary" />
                    Profile Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" defaultValue="Administrator" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue="admin@university.edu" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="department">Department</Label>
                    <Input id="department" defaultValue="Computer Science" />
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="h-5 w-5 text-primary" />
                    Appearance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Dark Mode</Label>
                      <p className="text-sm text-muted-foreground">Toggle dark/light theme</p>
                    </div>
                    <Switch 
                      checked={settings.system.darkMode}
                      onCheckedChange={(checked) => handleSettingChange('system', 'darkMode', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Compact View</Label>
                      <p className="text-sm text-muted-foreground">Reduce spacing in interface</p>
                    </div>
                    <Switch 
                      checked={settings.system.compactView}
                      onCheckedChange={(checked) => handleSettingChange('system', 'compactView', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Auto Save</Label>
                      <p className="text-sm text-muted-foreground">Automatically save changes</p>
                    </div>
                    <Switch 
                      checked={settings.system.autoSave}
                      onCheckedChange={(checked) => handleSettingChange('system', 'autoSave', checked)}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Notifications */}
          <TabsContent value="notifications">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  Notification Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive updates via email</p>
                  </div>
                  <Switch 
                    checked={settings.notifications.email}
                    onCheckedChange={(checked) => handleSettingChange('notifications', 'email', checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Push Notifications</Label>
                    <p className="text-sm text-muted-foreground">Browser push notifications</p>
                  </div>
                  <Switch 
                    checked={settings.notifications.push}
                    onCheckedChange={(checked) => handleSettingChange('notifications', 'push', checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Schedule Changes</Label>
                    <p className="text-sm text-muted-foreground">Notify about timetable updates</p>
                  </div>
                  <Switch 
                    checked={settings.notifications.schedule}
                    onCheckedChange={(checked) => handleSettingChange('notifications', 'schedule', checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Conflict Alerts</Label>
                    <p className="text-sm text-muted-foreground">Alert for scheduling conflicts</p>
                  </div>
                  <Switch 
                    checked={settings.notifications.conflicts}
                    onCheckedChange={(checked) => handleSettingChange('notifications', 'conflicts', checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Schedule Settings */}
          <TabsContent value="schedule">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  Schedule Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Auto Optimization</Label>
                    <p className="text-sm text-muted-foreground">Automatically optimize schedules</p>
                  </div>
                  <Switch 
                    checked={settings.schedule.autoOptimize}
                    onCheckedChange={(checked) => handleSettingChange('schedule', 'autoOptimize', checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Conflict Detection</Label>
                    <p className="text-sm text-muted-foreground">Real-time conflict detection</p>
                  </div>
                  <Switch 
                    checked={settings.schedule.conflictDetection}
                    onCheckedChange={(checked) => handleSettingChange('schedule', 'conflictDetection', checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Workload Balancing</Label>
                    <p className="text-sm text-muted-foreground">Balance faculty workloads</p>
                  </div>
                  <Switch 
                    checked={settings.schedule.workloadBalance}
                    onCheckedChange={(checked) => handleSettingChange('schedule', 'workloadBalance', checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Student Preferences</Label>
                    <p className="text-sm text-muted-foreground">Consider student time preferences</p>
                  </div>
                  <Switch 
                    checked={settings.schedule.studentPreferences}
                    onCheckedChange={(checked) => handleSettingChange('schedule', 'studentPreferences', checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>AI Suggestions</Label>
                    <p className="text-sm text-muted-foreground">Enable AI-powered recommendations</p>
                  </div>
                  <Switch 
                    checked={settings.system.aiSuggestions}
                    onCheckedChange={(checked) => handleSettingChange('system', 'aiSuggestions', checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Permissions */}
          <TabsContent value="permissions">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  Role-Based Permissions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Admin Permissions */}
                  <div className="space-y-4">
                    <h4 className="font-semibold text-lg">Administrator</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4">
                      <div className="flex items-center justify-between">
                        <Label>Manage Faculty</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>System Settings</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Export Reports</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>User Management</Label>
                        <Switch defaultChecked />
                      </div>
                    </div>
                  </div>

                  {/* HoD Permissions */}
                  <div className="space-y-4">
                    <h4 className="font-semibold text-lg">Head of Department</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4">
                      <div className="flex items-center justify-between">
                        <Label>Department Schedule</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Faculty Workload</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Approve Changes</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Analytics Access</Label>
                        <Switch defaultChecked />
                      </div>
                    </div>
                  </div>

                  {/* Faculty Permissions */}
                  <div className="space-y-4">
                    <h4 className="font-semibold text-lg">Faculty</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4">
                      <div className="flex items-center justify-between">
                        <Label>View Schedule</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Update Availability</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Request Swaps</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>View Students</Label>
                        <Switch />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Settings;