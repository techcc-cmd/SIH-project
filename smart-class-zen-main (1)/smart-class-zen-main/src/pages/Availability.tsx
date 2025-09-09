import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Clock, Calendar, Save, RefreshCw, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Availability = () => {
  const [currentRole, setCurrentRole] = useState<'admin' | 'hod' | 'tutor' | 'student'>('tutor');
  const { toast } = useToast();

  const [availability, setAvailability] = useState({
    monday: { morning: true, afternoon: true, evening: false },
    tuesday: { morning: true, afternoon: true, evening: false },
    wednesday: { morning: true, afternoon: false, evening: false },
    thursday: { morning: true, afternoon: true, evening: false },
    friday: { morning: true, afternoon: true, evening: false },
    saturday: { morning: false, afternoon: false, evening: false },
    sunday: { morning: false, afternoon: false, evening: false }
  });

  const [preferences, setPreferences] = useState({
    maxHoursPerDay: 8,
    preferredBreakTime: 60,
    backToBackClasses: true,
    weekendWork: false
  });

  const [leaveRequests, setLeaveRequests] = useState([
    { date: "2024-01-15", reason: "Medical appointment", status: "pending", type: "partial" },
    { date: "2024-01-22", reason: "Conference attendance", status: "approved", type: "full" },
    { date: "2024-01-28", reason: "Personal work", status: "pending", type: "full" }
  ]);

  const [notes, setNotes] = useState("Available for extra classes on Tuesday afternoons. Prefer morning sessions for theory classes.");

  const timeSlots = [
    { key: 'morning', label: 'Morning (9:00 AM - 12:00 PM)' },
    { key: 'afternoon', label: 'Afternoon (1:00 PM - 5:00 PM)' },
    { key: 'evening', label: 'Evening (6:00 PM - 8:00 PM)' }
  ];

  const days = [
    { key: 'monday', label: 'Monday' },
    { key: 'tuesday', label: 'Tuesday' },
    { key: 'wednesday', label: 'Wednesday' },
    { key: 'thursday', label: 'Thursday' },
    { key: 'friday', label: 'Friday' },
    { key: 'saturday', label: 'Saturday' },
    { key: 'sunday', label: 'Sunday' }
  ];

  const handleAvailabilityChange = (day: string, slot: string, value: boolean) => {
    setAvailability(prev => ({
      ...prev,
      [day]: {
        ...prev[day as keyof typeof prev],
        [slot]: value
      }
    }));
  };

  const handleSave = () => {
    toast({
      title: "Availability Updated",
      description: "Your availability preferences have been saved successfully.",
    });
  };

  return (
    <DashboardLayout currentRole={currentRole} onRoleChange={setCurrentRole}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Availability Management
            </h1>
            <p className="text-muted-foreground">Set your teaching availability and preferences</p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Reset
            </Button>
            <Button onClick={handleSave} className="gap-2">
              <Save className="h-4 w-4" />
              Save Changes
            </Button>
          </div>
        </div>

        {/* Weekly Availability Grid */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Weekly Availability
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {days.map((day) => (
                <div key={day.key} className="p-4 rounded-lg bg-muted/50">
                  <h3 className="font-semibold mb-3">{day.label}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {timeSlots.map((slot) => (
                      <div key={slot.key} className="flex items-center justify-between p-3 rounded-lg bg-background/50">
                        <span className="text-sm">{slot.label}</span>
                        <Switch
                          checked={availability[day.key as keyof typeof availability][slot.key as keyof typeof availability.monday]}
                          onCheckedChange={(value) => handleAvailabilityChange(day.key, slot.key, value)}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Preferences & Leave Requests */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Preferences */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Teaching Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Back-to-back Classes</p>
                  <p className="text-sm text-muted-foreground">Allow consecutive class scheduling</p>
                </div>
                <Switch
                  checked={preferences.backToBackClasses}
                  onCheckedChange={(value) => setPreferences(prev => ({...prev, backToBackClasses: value}))}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Weekend Work</p>
                  <p className="text-sm text-muted-foreground">Available for weekend classes</p>
                </div>
                <Switch
                  checked={preferences.weekendWork}
                  onCheckedChange={(value) => setPreferences(prev => ({...prev, weekendWork: value}))}
                />
              </div>

              <div>
                <label className="text-sm font-medium">Special Notes</label>
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add any special notes about your availability..."
                  className="mt-2"
                />
              </div>
            </CardContent>
          </Card>

          {/* Leave Requests */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-primary" />
                Leave Requests
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {leaveRequests.map((request, index) => (
                  <div key={index} className="p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{request.date}</h4>
                      <div className="flex gap-2">
                        <Badge variant="outline">
                          {request.type}
                        </Badge>
                        <Badge variant={
                          request.status === 'approved' ? 'default' :
                          request.status === 'pending' ? 'secondary' : 'destructive'
                        }>
                          {request.status}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{request.reason}</p>
                  </div>
                ))}
                
                <Button variant="outline" className="w-full mt-4">
                  Request New Leave
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Current Week Summary */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>This Week's Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4 rounded-lg bg-green-50 dark:bg-green-950/20">
                <p className="text-2xl font-bold text-green-600">32</p>
                <p className="text-sm text-muted-foreground">Available Hours</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-blue-50 dark:bg-blue-950/20">
                <p className="text-2xl font-bold text-blue-600">18</p>
                <p className="text-sm text-muted-foreground">Scheduled Hours</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-orange-50 dark:bg-orange-950/20">
                <p className="text-2xl font-bold text-orange-600">14</p>
                <p className="text-sm text-muted-foreground">Free Hours</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-purple-50 dark:bg-purple-950/20">
                <p className="text-2xl font-bold text-purple-600">8</p>
                <p className="text-sm text-muted-foreground">Preferred Slots</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Availability;