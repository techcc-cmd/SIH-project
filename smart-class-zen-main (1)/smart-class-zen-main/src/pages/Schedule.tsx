import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Users, RefreshCw, MessageSquare } from "lucide-react";

const Schedule = () => {
  const [currentRole, setCurrentRole] = useState<'admin' | 'hod' | 'tutor' | 'student'>('tutor');

  const weeklySchedule = [
    {
      day: "Monday",
      classes: [
        { time: "9:00-10:30", subject: "Data Structures", batch: "CS-3A", room: "CS-201", students: 45 },
        { time: "2:00-3:30", subject: "Lab Session", batch: "CS-3A", room: "Lab-1", students: 22 }
      ]
    },
    {
      day: "Tuesday", 
      classes: [
        { time: "11:00-12:30", subject: "Algorithms", batch: "CS-3B", room: "CS-301", students: 42 },
        { time: "3:00-4:30", subject: "Tutorial", batch: "CS-3B", room: "CS-201", students: 20 }
      ]
    },
    {
      day: "Wednesday",
      classes: [
        { time: "10:00-11:30", subject: "Database Systems", batch: "CS-2A", room: "CS-101", students: 38 },
        { time: "1:00-2:30", subject: "Project Work", batch: "CS-2A", room: "Lab-2", students: 38 }
      ]
    },
    {
      day: "Thursday",
      classes: [
        { time: "9:30-11:00", subject: "Web Development", batch: "CS-2B", room: "CS-202", students: 40 },
        { time: "3:30-5:00", subject: "Lab Session", batch: "CS-2B", room: "Lab-1", students: 20 }
      ]
    },
    {
      day: "Friday",
      classes: [
        { time: "11:00-12:30", subject: "Software Engineering", batch: "CS-4A", room: "CS-301", students: 35 }
      ]
    }
  ];

  const upcomingEvents = [
    { type: "Class", title: "Data Structures", time: "Tomorrow 9:00 AM", location: "CS-201" },
    { type: "Meeting", title: "Department Review", time: "Today 4:00 PM", location: "Conference Room" },
    { type: "Exam", title: "Algorithm Mid-term", time: "Friday 2:00 PM", location: "Exam Hall" }
  ];

  const availabilityStatus = [
    { day: "Monday", status: "Available", slots: "9:00 AM - 5:00 PM" },
    { day: "Tuesday", status: "Partially Available", slots: "9:00 AM - 2:00 PM" },
    { day: "Wednesday", status: "Available", slots: "9:00 AM - 5:00 PM" },
    { day: "Thursday", status: "Busy", slots: "Meeting Day" },
    { day: "Friday", status: "Available", slots: "9:00 AM - 3:00 PM" }
  ];

  return (
    <DashboardLayout currentRole={currentRole} onRoleChange={setCurrentRole}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              My Schedule
            </h1>
            <p className="text-muted-foreground">View and manage your weekly teaching schedule</p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              Request Change
            </Button>
            <Button className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Update Availability
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">18</p>
                <p className="text-sm text-muted-foreground">Hours This Week</p>
              </div>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-500">9</p>
                <p className="text-sm text-muted-foreground">Total Classes</p>
              </div>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-500">4</p>
                <p className="text-sm text-muted-foreground">Different Subjects</p>
              </div>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-500">225</p>
                <p className="text-sm text-muted-foreground">Total Students</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Weekly Schedule Grid */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Weekly Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {weeklySchedule.map((day, index) => (
                <div key={index} className="p-4 rounded-lg bg-muted/50">
                  <h3 className="font-semibold text-lg mb-3 text-primary">{day.day}</h3>
                  {day.classes.length > 0 ? (
                    <div className="space-y-3">
                      {day.classes.map((cls, clsIndex) => (
                        <div key={clsIndex} className="flex items-center justify-between p-3 rounded-lg bg-background/50">
                          <div className="flex items-center gap-4">
                            <div className="p-2 rounded-lg bg-primary/10">
                              <Clock className="h-4 w-4 text-primary" />
                            </div>
                            <div>
                              <h4 className="font-medium">{cls.subject}</h4>
                              <p className="text-sm text-muted-foreground">{cls.batch}</p>
                            </div>
                          </div>
                          <div className="text-right text-sm">
                            <p className="font-medium">{cls.time}</p>
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <MapPin className="h-3 w-3" />
                              <span>{cls.room}</span>
                            </div>
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <Users className="h-3 w-3" />
                              <span>{cls.students}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-4">No classes scheduled</p>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events & Availability */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Upcoming Events
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingEvents.map((event, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <Badge variant={
                      event.type === 'Class' ? 'default' :
                      event.type === 'Meeting' ? 'secondary' : 'outline'
                    }>
                      {event.type}
                    </Badge>
                    <div className="flex-1">
                      <h4 className="font-medium">{event.title}</h4>
                      <p className="text-sm text-muted-foreground">{event.time} • {event.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RefreshCw className="h-5 w-5 text-primary" />
                Availability Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {availabilityStatus.map((availability, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div>
                      <h4 className="font-medium">{availability.day}</h4>
                      <p className="text-sm text-muted-foreground">{availability.slots}</p>
                    </div>
                    <Badge variant={
                      availability.status === 'Available' ? 'default' :
                      availability.status === 'Partially Available' ? 'secondary' : 'outline'
                    }>
                      {availability.status}
                    </Badge>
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

export default Schedule;