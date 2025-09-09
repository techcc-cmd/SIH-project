import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, CalendarOff, CheckCircle, Clock, X, Plus, Eye } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useForm } from 'react-hook-form';

interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  appliedDate: string;
  approvedBy?: string;
  approvedDate?: string;
  comments?: string;
}

export default function LeaveManagement() {
  const [currentRole, setCurrentRole] = useState<'admin' | 'hod' | 'tutor' | 'student'>('student');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();
  const form = useForm();

  // Mock data
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([
    {
      id: '1',
      employeeId: 'EMP001',
      employeeName: 'Dr. John Smith',
      department: 'Computer Science',
      leaveType: 'Medical Leave',
      startDate: '2024-01-15',
      endDate: '2024-01-17',
      days: 3,
      reason: 'Medical checkup and treatment',
      status: 'pending',
      appliedDate: '2024-01-10',
    },
    {
      id: '2',
      employeeId: 'EMP002', 
      employeeName: 'Prof. Sarah Wilson',
      department: 'Mathematics',
      leaveType: 'Casual Leave',
      startDate: '2024-01-20',
      endDate: '2024-01-22',
      days: 3,
      reason: 'Personal work',
      status: 'approved',
      appliedDate: '2024-01-08',
      approvedBy: 'HOD - Computer Science',
      approvedDate: '2024-01-09',
    }
  ]);

  const handleApprove = (id: string) => {
    setLeaveRequests(prev => prev.map(req => 
      req.id === id 
        ? { ...req, status: 'approved', approvedBy: `${currentRole.toUpperCase()}`, approvedDate: new Date().toISOString() }
        : req
    ));
    toast({
      title: "Leave Approved",
      description: "The leave request has been approved successfully.",
    });
  };

  const handleReject = (id: string) => {
    setLeaveRequests(prev => prev.map(req => 
      req.id === id 
        ? { ...req, status: 'rejected', approvedBy: `${currentRole.toUpperCase()}`, approvedDate: new Date().toISOString() }
        : req
    ));
    toast({
      title: "Leave Rejected", 
      description: "The leave request has been rejected.",
      variant: "destructive",
    });
  };

  const onSubmit = (data: any) => {
    const newLeave: LeaveRequest = {
      id: Date.now().toString(),
      employeeId: 'CURRENT_USER',
      employeeName: currentRole === 'student' ? 'Current Student' : 'Current Faculty',
      department: 'Computer Science',
      leaveType: data.leaveType,
      startDate: data.startDate,
      endDate: data.endDate,
      days: Math.ceil((new Date(data.endDate).getTime() - new Date(data.startDate).getTime()) / (1000 * 60 * 60 * 24)) + 1,
      reason: data.reason,
      status: 'pending',
      appliedDate: new Date().toISOString(),
    };

    setLeaveRequests(prev => [newLeave, ...prev]);
    setIsDialogOpen(false);
    form.reset();
    toast({
      title: "Leave Applied",
      description: "Your leave request has been submitted successfully.",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'success';
      case 'rejected': return 'destructive';
      default: return 'warning';
    }
  };

  const canApprove = currentRole === 'admin' || currentRole === 'hod';
  const canApply = currentRole === 'student' || currentRole === 'tutor';

  return (
    <DashboardLayout currentRole={currentRole} onRoleChange={setCurrentRole}>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Leave Management</h1>
            <p className="text-muted-foreground mt-1">
              {canApply ? 'Apply for leaves and track your requests' : 'Review and approve leave requests'}
            </p>
          </div>
          
          {canApply && (
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-primary hover:opacity-90 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Apply Leave
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px] glass-card">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <CalendarOff className="h-5 w-5 text-primary" />
                    Apply for Leave
                  </DialogTitle>
                  <DialogDescription>
                    Fill in the details for your leave request
                  </DialogDescription>
                </DialogHeader>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="leaveType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Leave Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="focus-premium">
                                <SelectValue placeholder="Select leave type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="sick">Sick Leave</SelectItem>
                              <SelectItem value="casual">Casual Leave</SelectItem>
                              <SelectItem value="medical">Medical Leave</SelectItem>
                              <SelectItem value="emergency">Emergency Leave</SelectItem>
                              <SelectItem value="maternity">Maternity/Paternity Leave</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="startDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Start Date</FormLabel>
                            <FormControl>
                              <Input type="date" className="focus-premium" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="endDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>End Date</FormLabel>
                            <FormControl>
                              <Input type="date" className="focus-premium" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="reason"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Reason</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Please provide a detailed reason for your leave..."
                              className="focus-premium min-h-[100px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="flex gap-3 pt-4">
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => setIsDialogOpen(false)}
                        className="flex-1"
                      >
                        Cancel
                      </Button>
                      <Button 
                        type="submit" 
                        className="flex-1 bg-gradient-primary hover:opacity-90 text-white"
                      >
                        Submit Request
                      </Button>
                    </div>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="glass-card hover-lift">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Requests</p>
                  <p className="text-2xl font-bold text-foreground">24</p>
                </div>
                <Calendar className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card hover-lift">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-2xl font-bold text-warning">5</p>
                </div>
                <Clock className="h-8 w-8 text-warning" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card hover-lift">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Approved</p>
                  <p className="text-2xl font-bold text-success">18</p>
                </div>
                <CheckCircle className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card hover-lift">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Rejected</p>
                  <p className="text-2xl font-bold text-destructive">1</p>
                </div>
                <X className="h-8 w-8 text-destructive" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Leave Requests */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarOff className="h-5 w-5 text-primary" />
              Leave Requests
            </CardTitle>
            <CardDescription>
              {canApprove ? 'Review and manage leave requests' : 'Track your leave request history'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {leaveRequests.map((request, index) => (
                <div 
                  key={request.id}
                  className="p-6 border border-border rounded-lg bg-card hover-lift"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start justify-between">
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center gap-4">
                        <div>
                          <h3 className="font-semibold text-foreground">{request.employeeName}</h3>
                          <p className="text-sm text-muted-foreground">
                            {request.department} • {request.employeeId}
                          </p>
                        </div>
                        <Badge variant="outline" className="bg-accent-light text-accent">
                          {request.leaveType}
                        </Badge>
                        <Badge 
                          variant="outline"
                          className={`${getStatusColor(request.status) === 'success' ? 'bg-success-light text-success' : 
                            getStatusColor(request.status) === 'destructive' ? 'bg-destructive-light text-destructive' : 
                            'bg-warning-light text-warning'}`}
                        >
                          {request.status.toUpperCase()}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Duration:</span>
                          <p className="font-medium">{request.days} day(s)</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Start Date:</span>
                          <p className="font-medium">{new Date(request.startDate).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">End Date:</span>
                          <p className="font-medium">{new Date(request.endDate).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Applied:</span>
                          <p className="font-medium">{new Date(request.appliedDate).toLocaleDateString()}</p>
                        </div>
                      </div>

                      <div>
                        <span className="text-muted-foreground text-sm">Reason:</span>
                        <p className="text-sm mt-1">{request.reason}</p>
                      </div>

                      {request.approvedBy && (
                        <div className="text-sm text-muted-foreground">
                          {request.status === 'approved' ? 'Approved' : 'Rejected'} by {request.approvedBy} on {new Date(request.approvedDate!).toLocaleDateString()}
                        </div>
                      )}
                    </div>

                    {canApprove && request.status === 'pending' && (
                      <div className="flex gap-2 ml-4">
                        <Button
                          size="sm"
                          onClick={() => handleApprove(request.id)}
                          className="bg-success hover:bg-success/90 text-success-foreground"
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleReject(request.id)}
                        >
                          <X className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                      </div>
                    )}

                    {!canApprove && (
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}