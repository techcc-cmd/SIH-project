import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Calendar, TrendingUp, AlertTriangle, Plus, Download } from "lucide-react";

const Department = () => {
  const [currentRole, setCurrentRole] = useState<'admin' | 'hod' | 'tutor' | 'student'>('hod');

  const departmentStats = [
    { title: "Faculty Members", value: "24", change: "+2", icon: Users, color: "text-blue-500" },
    { title: "Active Classes", value: "156", change: "+8", icon: Calendar, color: "text-green-500" },
    { title: "Room Utilization", value: "87%", change: "+5%", icon: TrendingUp, color: "text-purple-500" },
    { title: "Pending Approvals", value: "3", change: "0", icon: AlertTriangle, color: "text-orange-500" }
  ];

  const facultyList = [
    { name: "Dr. Sarah Johnson", specialization: "Machine Learning", classes: 6, workload: "18 hrs", status: "optimal" },
    { name: "Prof. Michael Brown", specialization: "Database Systems", classes: 8, workload: "24 hrs", status: "high" },
    { name: "Dr. Emily Davis", specialization: "Web Development", classes: 5, workload: "15 hrs", status: "low" },
    { name: "Dr. James Wilson", specialization: "Data Structures", classes: 7, workload: "21 hrs", status: "optimal" },
    { name: "Prof. Lisa Anderson", specialization: "Algorithms", classes: 9, workload: "27 hrs", status: "high" }
  ];

  const pendingRequests = [
    { type: "Schedule Change", faculty: "Dr. Johnson", details: "Requesting to swap Monday 10 AM class", priority: "medium" },
    { type: "Leave Request", faculty: "Prof. Brown", details: "Medical leave for 2 days next week", priority: "high" },
    { type: "Room Change", faculty: "Dr. Davis", details: "Lab room needed for practical session", priority: "low" }
  ];

  return (
    <DashboardLayout currentRole={currentRole} onRoleChange={setCurrentRole}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Department Management
            </h1>
            <p className="text-muted-foreground">Oversee faculty, schedules, and department operations</p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export Report
            </Button>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Faculty
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {departmentStats.map((stat, index) => (
            <Card key={index} className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-green-500 flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      {stat.change}
                    </p>
                  </div>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Faculty Management */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Faculty Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {facultyList.map((faculty, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{faculty.name}</h3>
                      <p className="text-sm text-muted-foreground">{faculty.specialization}</p>
                      <p className="text-sm text-muted-foreground">{faculty.classes} classes • {faculty.workload}</p>
                    </div>
                  </div>
                  <Badge variant={
                    faculty.status === 'high' ? 'destructive' :
                    faculty.status === 'optimal' ? 'default' : 'secondary'
                  }>
                    {faculty.status} workload
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Requests */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-500" />
              Pending Approvals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingRequests.map((request, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{request.type}</h3>
                      <Badge variant={
                        request.priority === 'high' ? 'destructive' :
                        request.priority === 'medium' ? 'default' : 'secondary'
                      }>
                        {request.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{request.faculty}</p>
                    <p className="text-sm">{request.details}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">Decline</Button>
                    <Button size="sm">Approve</Button>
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

export default Department;