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
import { ClipboardList, CheckCircle, Clock, X, Plus, Eye, MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useForm } from 'react-hook-form';

interface ODRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  odType: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  location: string;
  purpose: string;
  status: 'pending' | 'approved' | 'rejected';
  appliedDate: string;
  approvedBy?: string;
  approvedDate?: string;
  comments?: string;
}

export default function ODManagement() {
  const [currentRole, setCurrentRole] = useState<'admin' | 'hod' | 'tutor' | 'student'>('student');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();
  const form = useForm();

  // Mock data
  const [odRequests, setOdRequests] = useState<ODRequest[]>([
    {
      id: '1',
      employeeId: 'EMP001',
      employeeName: 'Dr. John Smith',
      department: 'Computer Science',
      odType: 'Conference',
      startDate: '2024-01-15',
      endDate: '2024-01-17',
      startTime: '09:00',
      endTime: '17:00',
      location: 'Chennai Convention Center',
      purpose: 'Attending IEEE Computer Science Conference',
      status: 'pending',
      appliedDate: '2024-01-10',
    },
    {
      id: '2',
      employeeId: 'STU001', 
      employeeName: 'Alice Johnson',
      department: 'Computer Science',
      odType: 'Project Work',
      startDate: '2024-01-20',
      endDate: '2024-01-20',
      startTime: '10:00',
      endTime: '16:00',
      location: 'Industry Partner Office',
      purpose: 'Industry project collaboration and data collection',
      status: 'approved',
      appliedDate: '2024-01-08',
      approvedBy: 'HOD - Computer Science',
      approvedDate: '2024-01-09',
    }
  ]);

  const handleApprove = (id: string) => {
    setOdRequests(prev => prev.map(req => 
      req.id === id 
        ? { ...req, status: 'approved', approvedBy: `${currentRole.toUpperCase()}`, approvedDate: new Date().toISOString() }
        : req
    ));
    toast({
      title: "OD Request Approved",
      description: "The OD request has been approved successfully.",
    });
  };

  const handleReject = (id: string) => {
    setOdRequests(prev => prev.map(req => 
      req.id === id 
        ? { ...req, status: 'rejected', approvedBy: `${currentRole.toUpperCase()}`, approvedDate: new Date().toISOString() }
        : req
    ));
    toast({
      title: "OD Request Rejected", 
      description: "The OD request has been rejected.",
      variant: "destructive",
    });
  };

  const onSubmit = (data: any) => {
    const newOD: ODRequest = {
      id: Date.now().toString(),
      employeeId: 'CURRENT_USER',
      employeeName: currentRole === 'student' ? 'Current Student' : 'Current Faculty',
      department: 'Computer Science',
      odType: data.odType,
      startDate: data.startDate,
      endDate: data.endDate || data.startDate,
      startTime: data.startTime,
      endTime: data.endTime,
      location: data.location,
      purpose: data.purpose,
      status: 'pending',
      appliedDate: new Date().toISOString(),
    };

    setOdRequests(prev => [newOD, ...prev]);
    setIsDialogOpen(false);
    form.reset();
    toast({
      title: "OD Request Submitted",
      description: "Your OD request has been submitted successfully.",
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
            <h1 className="text-3xl font-bold text-foreground">OD Management</h1>
            <p className="text-muted-foreground mt-1">
              {canApply ? 'Apply for On Duty requests and track status' : 'Review and approve OD requests'}
            </p>
          </div>
          
          {canApply && (
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-primary hover:opacity-90 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Apply OD
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px] glass-card">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <ClipboardList className="h-5 w-5 text-primary" />
                    Apply for On Duty
                  </DialogTitle>
                  <DialogDescription>
                    Fill in the details for your OD request
                  </DialogDescription>
                </DialogHeader>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="odType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>OD Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="focus-premium">
                                <SelectValue placeholder="Select OD type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="conference">Conference</SelectItem>
                              <SelectItem value="workshop">Workshop</SelectItem>
                              <SelectItem value="seminar">Seminar</SelectItem>
                              <SelectItem value="project">Project Work</SelectItem>
                              <SelectItem value="internship">Internship</SelectItem>
                              <SelectItem value="industrial-visit">Industrial Visit</SelectItem>
                              <SelectItem value="competition">Competition</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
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
                            <FormLabel>End Date (Optional)</FormLabel>
                            <FormControl>
                              <Input type="date" className="focus-premium" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="startTime"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Start Time</FormLabel>
                            <FormControl>
                              <Input type="time" className="focus-premium" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="endTime"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>End Time</FormLabel>
                            <FormControl>
                              <Input type="time" className="focus-premium" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Location</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter the location where you'll be on duty"
                              className="focus-premium"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="purpose"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Purpose</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Please provide detailed purpose of your OD request..."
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
                  <p className="text-sm text-muted-foreground">Total OD Requests</p>
                  <p className="text-2xl font-bold text-foreground">18</p>
                </div>
                <ClipboardList className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card hover-lift">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-2xl font-bold text-warning">3</p>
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
                  <p className="text-2xl font-bold text-success">14</p>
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

        {/* OD Requests */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-primary" />
              OD Requests
            </CardTitle>
            <CardDescription>
              {canApprove ? 'Review and manage OD requests' : 'Track your OD request history'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {odRequests.map((request, index) => (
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
                          {request.odType}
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
                          <span className="text-muted-foreground">Date:</span>
                          <p className="font-medium">
                            {new Date(request.startDate).toLocaleDateString()}
                            {request.endDate !== request.startDate && ` - ${new Date(request.endDate).toLocaleDateString()}`}
                          </p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Time:</span>
                          <p className="font-medium">{request.startTime} - {request.endTime}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Location:</span>
                          <p className="font-medium flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {request.location}
                          </p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Applied:</span>
                          <p className="font-medium">{new Date(request.appliedDate).toLocaleDateString()}</p>
                        </div>
                      </div>

                      <div>
                        <span className="text-muted-foreground text-sm">Purpose:</span>
                        <p className="text-sm mt-1">{request.purpose}</p>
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