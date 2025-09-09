import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Users, Plus, Search, Filter, Mail, Phone, Edit, Trash2 } from "lucide-react";

const Faculty = () => {
  const [currentRole, setCurrentRole] = useState<'admin' | 'hod' | 'tutor' | 'student'>('admin');
  const [searchTerm, setSearchTerm] = useState('');

  const facultyMembers = [
    {
      id: 1,
      name: 'Dr. John Smith',
      email: 'j.smith@university.edu',
      phone: '+1 234-567-8901',
      department: 'Computer Science',
      specialization: 'Data Structures, Algorithms',
      workload: 18,
      status: 'active',
      avatar: '/placeholder.svg'
    },
    {
      id: 2,
      name: 'Prof. Sarah Johnson',
      email: 's.johnson@university.edu',
      phone: '+1 234-567-8902',
      department: 'Computer Science',
      specialization: 'Database Systems, SQL',
      workload: 24,
      status: 'active',
      avatar: '/placeholder.svg'
    },
    {
      id: 3,
      name: 'Dr. Michael Brown',
      email: 'm.brown@university.edu',
      phone: '+1 234-567-8903',
      department: 'Computer Science',
      specialization: 'Web Development, React',
      workload: 12,
      status: 'leave',
      avatar: '/placeholder.svg'
    },
    {
      id: 4,
      name: 'Dr. Emily Wilson',
      email: 'e.wilson@university.edu',
      phone: '+1 234-567-8904',
      department: 'Mathematics',
      specialization: 'Statistics, Machine Learning',
      workload: 20,
      status: 'active',
      avatar: '/placeholder.svg'
    }
  ];

  const filteredMembers = facultyMembers.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getWorkloadColor = (workload: number) => {
    if (workload < 15) return 'text-blue-500';
    if (workload <= 20) return 'text-green-500';
    return 'text-red-500';
  };

  const getWorkloadStatus = (workload: number) => {
    if (workload < 15) return 'Low';
    if (workload <= 20) return 'Optimal';
    return 'High';
  };

  return (
    <DashboardLayout currentRole={currentRole} onRoleChange={setCurrentRole}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Faculty Management
            </h1>
            <p className="text-muted-foreground">Manage faculty members and their workloads</p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Faculty
            </Button>
          </div>
        </div>

        {/* Search */}
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search faculty..." 
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="glass-card">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{facultyMembers.length}</p>
                  <p className="text-sm text-muted-foreground">Total Faculty</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-green-500/10">
                  <Users className="h-5 w-5 text-green-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{facultyMembers.filter(f => f.status === 'active').length}</p>
                  <p className="text-sm text-muted-foreground">Active</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-orange-500/10">
                  <Users className="h-5 w-5 text-orange-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{facultyMembers.filter(f => f.status === 'leave').length}</p>
                  <p className="text-sm text-muted-foreground">On Leave</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Users className="h-5 w-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">
                    {Math.round(facultyMembers.reduce((acc, f) => acc + f.workload, 0) / facultyMembers.length)}
                  </p>
                  <p className="text-sm text-muted-foreground">Avg Workload</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Faculty List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredMembers.map((member) => (
            <Card key={member.id} className="glass-card">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={member.avatar} alt={member.name} />
                      <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{member.name}</h3>
                      <p className="text-sm text-muted-foreground">{member.department}</p>
                      <Badge variant={member.status === 'active' ? 'default' : 'secondary'} className="mt-1">
                        {member.status}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{member.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{member.phone}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-1">Specialization:</p>
                    <p className="text-sm text-muted-foreground">{member.specialization}</p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t">
                    <span className="text-sm font-medium">Workload:</span>
                    <div className="flex items-center gap-2">
                      <span className={`font-bold ${getWorkloadColor(member.workload)}`}>
                        {member.workload} hrs/week
                      </span>
                      <Badge variant="outline" className="text-xs">
                        {getWorkloadStatus(member.workload)}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Faculty;