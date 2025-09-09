import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Users, MapPin, Calendar, MessageSquare } from "lucide-react";

const MyClasses = () => {
  const [currentRole, setCurrentRole] = useState<'admin' | 'hod' | 'tutor' | 'student'>('tutor');

  const myClasses = [
    {
      id: 1,
      subject: "Data Structures",
      batch: "CS-3A",
      time: "9:00 AM - 10:30 AM",
      room: "CS-201",
      students: 45,
      day: "Monday",
      status: "scheduled"
    },
    {
      id: 2,
      subject: "Algorithms",
      batch: "CS-3B",
      time: "2:00 PM - 3:30 PM", 
      room: "CS-301",
      students: 42,
      day: "Tuesday",
      status: "scheduled"
    },
    {
      id: 3,
      subject: "Database Systems",
      batch: "CS-2A",
      time: "11:00 AM - 12:30 PM",
      room: "CS-101",
      students: 38,
      day: "Wednesday",
      status: "completed"
    },
    {
      id: 4,
      subject: "Web Development",
      batch: "CS-2B",
      time: "3:30 PM - 5:00 PM",
      room: "CS-202",
      students: 40,
      day: "Thursday",
      status: "upcoming"
    }
  ];

  const upcomingClasses = myClasses.filter(cls => cls.status === 'upcoming' || cls.status === 'scheduled');
  const todayClasses = myClasses.slice(0, 2);

  return (
    <DashboardLayout currentRole={currentRole} onRoleChange={setCurrentRole}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              My Classes
            </h1>
            <p className="text-muted-foreground">Manage your assigned classes and schedules</p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              Request Swap
            </Button>
            <Button className="gap-2">
              <Calendar className="h-4 w-4" />
              Update Availability
            </Button>
          </div>
        </div>

        {/* Today's Classes */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Today's Classes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {todayClasses.map((cls) => (
                <div key={cls.id} className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-lg">{cls.subject}</h3>
                      <p className="text-sm text-muted-foreground">{cls.batch}</p>
                    </div>
                    <Badge variant="default" className="bg-green-500">
                      {cls.status}
                    </Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{cls.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{cls.room}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{cls.students} students</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* All Classes */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              All My Classes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {myClasses.map((cls) => (
                <div key={cls.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted/70 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <BookOpen className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{cls.subject}</h3>
                      <p className="text-sm text-muted-foreground">{cls.batch} • {cls.day}</p>
                      <p className="text-sm text-muted-foreground">{cls.time} • {cls.room}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-sm font-medium">{cls.students} students</p>
                    </div>
                    <Badge variant={
                      cls.status === 'completed' ? 'secondary' :
                      cls.status === 'upcoming' ? 'default' : 'outline'
                    }>
                      {cls.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">8</p>
                <p className="text-sm text-muted-foreground">Total Classes</p>
              </div>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-500">165</p>
                <p className="text-sm text-muted-foreground">Total Students</p>
              </div>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-500">18</p>
                <p className="text-sm text-muted-foreground">Hours/Week</p>
              </div>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-orange-500">95%</p>
                <p className="text-sm text-muted-foreground">Attendance</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default MyClasses;