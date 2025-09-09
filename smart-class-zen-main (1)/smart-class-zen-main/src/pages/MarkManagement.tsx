import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GraduationCap, Plus, Eye, TrendingUp, Award, BookOpen, Users, PenTool } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useForm } from 'react-hook-form';

interface StudentMark {
  id: string;
  studentId: string;
  studentName: string;
  course: string;
  subject: string;
  testType: string;
  maxMarks: number;
  obtainedMarks: number;
  percentage: number;
  grade: string;
  conductedBy: string;
  conductedDate: string;
  remarks?: string;
}

interface Student {
  id: string;
  name: string;
  rollNumber: string;
  course: string;
  semester: string;
}

export default function MarkManagement() {
  const [currentRole, setCurrentRole] = useState<'admin' | 'hod' | 'tutor' | 'student'>('student');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedTest, setSelectedTest] = useState<string>('');
  const { toast } = useToast();
  const form = useForm();

  // Mock data
  const [studentMarks, setStudentMarks] = useState<StudentMark[]>([
    {
      id: '1',
      studentId: 'STU001',
      studentName: 'Alice Johnson',
      course: 'B.Tech CSE',
      subject: 'Data Structures',
      testType: 'Mid Semester',
      maxMarks: 100,
      obtainedMarks: 85,
      percentage: 85,
      grade: 'A',
      conductedBy: 'Dr. John Smith',
      conductedDate: '2024-01-15',
      remarks: 'Good performance'
    },
    {
      id: '2',
      studentId: 'STU002',
      studentName: 'Bob Wilson',
      course: 'B.Tech CSE',
      subject: 'Database Systems',
      testType: 'Assignment',
      maxMarks: 50,
      obtainedMarks: 42,
      percentage: 84,
      grade: 'A',
      conductedBy: 'Prof. Sarah Wilson',
      conductedDate: '2024-01-10',
    }
  ]);

  const [students] = useState<Student[]>([
    { id: 'STU001', name: 'Alice Johnson', rollNumber: '20CS001', course: 'B.Tech CSE', semester: '6th' },
    { id: 'STU002', name: 'Bob Wilson', rollNumber: '20CS002', course: 'B.Tech CSE', semester: '6th' },
    { id: 'STU003', name: 'Charlie Brown', rollNumber: '20CS003', course: 'B.Tech CSE', semester: '6th' },
    { id: 'STU004', name: 'Diana Prince', rollNumber: '20CS004', course: 'B.Tech CSE', semester: '6th' },
  ]);

  const getGrade = (percentage: number) => {
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B';
    if (percentage >= 60) return 'C';
    if (percentage >= 50) return 'D';
    return 'F';
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A+':
      case 'A': return 'success';
      case 'B': return 'primary';
      case 'C': return 'warning';
      case 'D': return 'secondary';
      default: return 'destructive';
    }
  };

  const onSubmit = (data: any) => {
    const selectedStudent = students.find(s => s.id === data.studentId);
    if (!selectedStudent) return;

    const percentage = (data.obtainedMarks / data.maxMarks) * 100;
    const grade = getGrade(percentage);

    const newMark: StudentMark = {
      id: Date.now().toString(),
      studentId: data.studentId,
      studentName: selectedStudent.name,
      course: selectedStudent.course,
      subject: data.subject,
      testType: data.testType,
      maxMarks: Number(data.maxMarks),
      obtainedMarks: Number(data.obtainedMarks),
      percentage: Math.round(percentage * 100) / 100,
      grade,
      conductedBy: 'Current Tutor',
      conductedDate: new Date().toISOString(),
      remarks: data.remarks,
    };

    setStudentMarks(prev => [newMark, ...prev]);
    setIsDialogOpen(false);
    form.reset();
    toast({
      title: "Marks Added",
      description: `Marks for ${selectedStudent.name} have been added successfully.`,
    });
  };

  const canAddMarks = currentRole === 'tutor' || currentRole === 'admin';
  const canViewAll = currentRole === 'admin' || currentRole === 'hod';

  // Student-specific data
  const studentData = currentRole === 'student' 
    ? studentMarks.filter(mark => mark.studentId === 'CURRENT_STUDENT') 
    : studentMarks;

  return (
    <DashboardLayout currentRole={currentRole} onRoleChange={setCurrentRole}>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Mark Management</h1>
            <p className="text-muted-foreground mt-1">
              {currentRole === 'student' 
                ? 'View your test marks and academic performance' 
                : canAddMarks 
                  ? 'Add and manage student marks' 
                  : 'View student marks and performance analytics'}
            </p>
          </div>
          
          {canAddMarks && (
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-primary hover:opacity-90 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Marks
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px] glass-card">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <PenTool className="h-5 w-5 text-primary" />
                    Add Student Marks
                  </DialogTitle>
                  <DialogDescription>
                    Enter marks for a student's test or assignment
                  </DialogDescription>
                </DialogHeader>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="studentId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Student</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="focus-premium">
                                <SelectValue placeholder="Select student" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {students.map(student => (
                                <SelectItem key={student.id} value={student.id}>
                                  {student.name} ({student.rollNumber})
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="subject"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Subject</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="focus-premium">
                                <SelectValue placeholder="Select subject" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="data-structures">Data Structures</SelectItem>
                              <SelectItem value="algorithms">Algorithms</SelectItem>
                              <SelectItem value="database-systems">Database Systems</SelectItem>
                              <SelectItem value="operating-systems">Operating Systems</SelectItem>
                              <SelectItem value="computer-networks">Computer Networks</SelectItem>
                              <SelectItem value="software-engineering">Software Engineering</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="testType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Test Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="focus-premium">
                                <SelectValue placeholder="Select test type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="quiz">Quiz</SelectItem>
                              <SelectItem value="assignment">Assignment</SelectItem>
                              <SelectItem value="mid-semester">Mid Semester</SelectItem>
                              <SelectItem value="end-semester">End Semester</SelectItem>
                              <SelectItem value="practical">Practical</SelectItem>
                              <SelectItem value="project">Project</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="maxMarks"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Max Marks</FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                placeholder="100"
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
                        name="obtainedMarks"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Obtained Marks</FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                placeholder="85"
                                className="focus-premium" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="remarks"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Remarks (Optional)</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Any additional comments..."
                              className="focus-premium"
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
                        Add Marks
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
                  <p className="text-sm text-muted-foreground">Total Tests</p>
                  <p className="text-2xl font-bold text-foreground">
                    {currentRole === 'student' ? '12' : '48'}
                  </p>
                </div>
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card hover-lift">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Average Score</p>
                  <p className="text-2xl font-bold text-success">84.5%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card hover-lift">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Top Grade</p>
                  <p className="text-2xl font-bold text-warning">A+</p>
                </div>
                <Award className="h-8 w-8 text-warning" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card hover-lift">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    {currentRole === 'student' ? 'Class Rank' : 'Students'}
                  </p>
                  <p className="text-2xl font-bold text-foreground">
                    {currentRole === 'student' ? '#3' : '128'}
                  </p>
                </div>
                <Users className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Marks Display */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-primary" />
              {currentRole === 'student' ? 'My Marks' : 'Student Marks'}
            </CardTitle>
            <CardDescription>
              {currentRole === 'student' 
                ? 'View your test scores and academic performance' 
                : 'Manage and view student marks across all subjects'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {studentData.map((mark, index) => (
                <div 
                  key={mark.id}
                  className="p-6 border border-border rounded-lg bg-card hover-lift"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start justify-between">
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center gap-4">
                        <div>
                          <h3 className="font-semibold text-foreground">{mark.subject}</h3>
                          <p className="text-sm text-muted-foreground">
                            {mark.studentName} • {mark.course}
                          </p>
                        </div>
                        <Badge variant="outline" className="bg-accent-light text-accent">
                          {mark.testType}
                        </Badge>
                        <Badge 
                          variant="outline"
                          className={`${getGradeColor(mark.grade) === 'success' ? 'bg-success-light text-success' : 
                            getGradeColor(mark.grade) === 'primary' ? 'bg-primary-light text-primary' :
                            getGradeColor(mark.grade) === 'warning' ? 'bg-warning-light text-warning' :
                            getGradeColor(mark.grade) === 'destructive' ? 'bg-destructive-light text-destructive' :
                            'bg-secondary text-secondary-foreground'}`}
                        >
                          Grade {mark.grade}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Marks:</span>
                          <p className="font-medium text-lg">
                            {mark.obtainedMarks}/{mark.maxMarks}
                          </p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Percentage:</span>
                          <p className="font-medium text-lg">{mark.percentage}%</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Conducted By:</span>
                          <p className="font-medium">{mark.conductedBy}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Date:</span>
                          <p className="font-medium">{new Date(mark.conductedDate).toLocaleDateString()}</p>
                        </div>
                      </div>

                      {mark.remarks && (
                        <div>
                          <span className="text-muted-foreground text-sm">Remarks:</span>
                          <p className="text-sm mt-1">{mark.remarks}</p>
                        </div>
                      )}
                    </div>

                    <Button size="sm" variant="outline">
                      <Eye className="h-4 w-4 mr-1" />
                      View Details
                    </Button>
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