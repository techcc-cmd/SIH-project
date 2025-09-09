import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Settings, Bell, Clock, Calendar, Save, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Preferences = () => {
  const [currentRole, setCurrentRole] = useState<'admin' | 'hod' | 'tutor' | 'student'>('student');
  const { toast } = useToast();

  const [preferences, setPreferences] = useState({
    classTimings: 'morning', // 'morning', 'afternoon', 'evening', 'flexible'
    maxDailyClasses: [4],
    breakDuration: [30], // minutes
    notifications: {
      schedule_changes: true,
      new_classes: true,
      reminders: true,
      cancellations: true
    },
    subjects: {
      programming: 'high',
      mathematics: 'medium', 
      theory: 'low',
      labs: 'high'
    },
    constraints: {
      no_back_to_back: false,
      lunch_break: true,
      weekend_classes: false,
      early_morning: false
    }
  });

  const [timetableHistory, setTimetableHistory] = useState([
    { semester: "Fall 2024", satisfaction: 85, issues: ["Too many back-to-back classes"] },
    { semester: "Spring 2024", satisfaction: 92, issues: [] },
    { semester: "Fall 2023", satisfaction: 78, issues: ["Early morning classes", "Weekend sessions"] }
  ]);

  const handleSave = () => {
    toast({
      title: "Preferences Saved",
      description: "Your timetable preferences have been updated successfully.",
    });
  };

  const handleNotificationChange = (key: string, value: boolean) => {
    setPreferences(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: value
      }
    }));
  };

  const handleConstraintChange = (key: string, value: boolean) => {
    setPreferences(prev => ({
      ...prev,
      constraints: {
        ...prev.constraints,
        [key]: value
      }
    }));
  };

  return (
    <DashboardLayout currentRole={currentRole} onRoleChange={setCurrentRole}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Student Preferences
            </h1>
            <p className="text-muted-foreground">Customize your timetable and notification preferences</p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Reset to Default
            </Button>
            <Button onClick={handleSave} className="gap-2">
              <Save className="h-4 w-4" />
              Save Preferences
            </Button>
          </div>
        </div>

        {/* Class Timing Preferences */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Class Timing Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="text-sm font-medium mb-3 block">Preferred Time Slots</label>
              <RadioGroup 
                value={preferences.classTimings} 
                onValueChange={(value) => setPreferences(prev => ({...prev, classTimings: value}))}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="morning" id="morning" />
                  <Label htmlFor="morning">Morning (8:00 AM - 12:00 PM)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="afternoon" id="afternoon" />
                  <Label htmlFor="afternoon">Afternoon (12:00 PM - 5:00 PM)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="evening" id="evening" />
                  <Label htmlFor="evening">Evening (5:00 PM - 8:00 PM)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="flexible" id="flexible" />
                  <Label htmlFor="flexible">Flexible (Any time)</Label>
                </div>
              </RadioGroup>
            </div>

            <div>
              <label className="text-sm font-medium mb-3 block">
                Maximum Classes Per Day: {preferences.maxDailyClasses[0]}
              </label>
              <Slider
                value={preferences.maxDailyClasses}
                onValueChange={(value) => setPreferences(prev => ({...prev, maxDailyClasses: value}))}
                max={8}
                min={2}
                step={1}
                className="w-full"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-3 block">
                Preferred Break Duration: {preferences.breakDuration[0]} minutes
              </label>
              <Slider
                value={preferences.breakDuration}
                onValueChange={(value) => setPreferences(prev => ({...prev, breakDuration: value}))}
                max={90}
                min={15}
                step={15}
                className="w-full"
              />
            </div>
          </CardContent>
        </Card>

        {/* Scheduling Constraints */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Scheduling Constraints
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Avoid Back-to-Back Classes</p>
                <p className="text-sm text-muted-foreground">Ensure break time between consecutive classes</p>
              </div>
              <Switch
                checked={preferences.constraints.no_back_to_back}
                onCheckedChange={(value) => handleConstraintChange('no_back_to_back', value)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Lunch Break Required</p>
                <p className="text-sm text-muted-foreground">Ensure 1-hour lunch break (12-1 PM)</p>
              </div>
              <Switch
                checked={preferences.constraints.lunch_break}
                onCheckedChange={(value) => handleConstraintChange('lunch_break', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Weekend Classes</p>
                <p className="text-sm text-muted-foreground">Allow classes on weekends</p>
              </div>
              <Switch
                checked={preferences.constraints.weekend_classes}
                onCheckedChange={(value) => handleConstraintChange('weekend_classes', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Early Morning Classes</p>
                <p className="text-sm text-muted-foreground">Allow classes before 9:00 AM</p>
              </div>
              <Switch
                checked={preferences.constraints.early_morning}
                onCheckedChange={(value) => handleConstraintChange('early_morning', value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              Notification Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Schedule Changes</p>
                <p className="text-sm text-muted-foreground">Get notified when your schedule changes</p>
              </div>
              <Switch
                checked={preferences.notifications.schedule_changes}
                onCheckedChange={(value) => handleNotificationChange('schedule_changes', value)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">New Classes Added</p>
                <p className="text-sm text-muted-foreground">Notifications for newly added classes</p>
              </div>
              <Switch
                checked={preferences.notifications.new_classes}
                onCheckedChange={(value) => handleNotificationChange('new_classes', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Class Reminders</p>
                <p className="text-sm text-muted-foreground">Reminders 15 minutes before class</p>
              </div>
              <Switch
                checked={preferences.notifications.reminders}
                onCheckedChange={(value) => handleNotificationChange('reminders', value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Cancellations</p>
                <p className="text-sm text-muted-foreground">Immediate alerts for class cancellations</p>
              </div>
              <Switch
                checked={preferences.notifications.cancellations}
                onCheckedChange={(value) => handleNotificationChange('cancellations', value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Satisfaction History */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-primary" />
              Timetable Satisfaction History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {timetableHistory.map((record, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div>
                    <h4 className="font-medium">{record.semester}</h4>
                    <p className="text-sm text-muted-foreground">
                      Satisfaction: {record.satisfaction}%
                    </p>
                    {record.issues.length > 0 && (
                      <div className="mt-2">
                        <p className="text-xs text-muted-foreground">Issues:</p>
                        <div className="flex gap-1 mt-1">
                          {record.issues.map((issue, issueIndex) => (
                            <Badge key={issueIndex} variant="outline">
                              {issue}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${
                      record.satisfaction >= 90 ? 'text-green-500' :
                      record.satisfaction >= 80 ? 'text-blue-500' : 'text-orange-500'
                    }`}>
                      {record.satisfaction}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Preferences;