import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, MapPin, Users, Edit, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

const timeSlots = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', 
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
];

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const sampleSchedule = {
  admin: {
    Monday: {
      '9:00 AM': { subject: 'Data Structures', faculty: 'Dr. Smith', room: 'CS-101', students: 45 },
      '11:00 AM': { subject: 'Database Systems', faculty: 'Prof. Johnson', room: 'CS-201', students: 38 },
      '2:00 PM': { subject: 'Web Development', faculty: 'Dr. Brown', room: 'CS-301', students: 32 }
    },
    Tuesday: {
      '10:00 AM': { subject: 'Machine Learning', faculty: 'Dr. Wilson', room: 'CS-401', students: 28 },
      '1:00 PM': { subject: 'Software Engineering', faculty: 'Prof. Davis', room: 'CS-201', students: 42 }
    },
    Wednesday: {
      '9:00 AM': { subject: 'Operating Systems', faculty: 'Dr. Taylor', room: 'CS-101', students: 40 },
      '3:00 PM': { subject: 'Computer Networks', faculty: 'Prof. Anderson', room: 'CS-301', students: 35 }
    }
  },
  student: {
    Monday: {
      '9:00 AM': { subject: 'Data Structures', faculty: 'Dr. Smith', room: 'CS-101' },
      '11:00 AM': { subject: 'Mathematics', faculty: 'Prof. Wilson', room: 'MATH-201' },
      '2:00 PM': { subject: 'Physics', faculty: 'Dr. Johnson', room: 'PHY-101' }
    },
    Tuesday: {
      '10:00 AM': { subject: 'Database Systems', faculty: 'Prof. Brown', room: 'CS-201' },
      '1:00 PM': { subject: 'English', faculty: 'Dr. Davis', room: 'ENG-101' }
    },
    Wednesday: {
      '9:00 AM': { subject: 'Operating Systems', faculty: 'Dr. Taylor', room: 'CS-101' },
      '3:00 PM': { subject: 'Statistics', faculty: 'Prof. Anderson', room: 'MATH-301' }
    }
  }
};

interface TimetableGridProps {
  role: 'admin' | 'hod' | 'tutor' | 'student';
}

export function TimetableGrid({ role }: TimetableGridProps) {
  const schedule = sampleSchedule[role as keyof typeof sampleSchedule] || sampleSchedule.student;
  const isAdmin = role === 'admin' || role === 'hod';

  return (
    <Card className="glass-card">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          <CardTitle>
            {isAdmin ? 'Schedule Overview' : 'My Timetable'}
          </CardTitle>
        </div>
        {isAdmin && (
          <Button size="sm" className="gap-2">
            <Plus className="h-4 w-4" />
            Add Class
          </Button>
        )}
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <div className="grid grid-cols-[100px_repeat(5,1fr)] gap-2 min-w-[800px]">
            {/* Header */}
            <div className="p-2"></div>
            {days.map(day => (
              <div key={day} className="p-2 text-center font-medium text-sm bg-muted rounded-lg">
                {day}
              </div>
            ))}

            {/* Time slots and schedule */}
            {timeSlots.map(time => (
              <>
                <div key={time} className="p-2 text-xs text-muted-foreground font-medium flex items-center">
                  {time}
                </div>
                {days.map(day => {
                  const classData = schedule[day as keyof typeof schedule]?.[time];
                  return (
                    <div key={`${day}-${time}`} className="p-1">
                      {classData ? (
                        <div className={cn(
                          "p-3 rounded-lg border transition-all duration-200 hover:shadow-md cursor-pointer",
                          "bg-gradient-to-br from-primary/10 to-accent/10",
                          "border-primary/20 hover:border-primary/40"
                        )}>
                          <div className="font-medium text-sm text-foreground mb-1">
                            {classData.subject}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                            <Users className="h-3 w-3" />
                            {classData.faculty}
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <MapPin className="h-3 w-3" />
                              {classData.room}
                            </div>
                            {isAdmin && classData.students && (
                              <Badge variant="secondary" className="text-xs">
                                {classData.students}
                              </Badge>
                            )}
                          </div>
                          {isAdmin && (
                            <div className="flex justify-end mt-2">
                              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                <Edit className="h-3 w-3" />
                              </Button>
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className={cn(
                          "h-20 rounded-lg border-2 border-dashed border-muted/50",
                          "flex items-center justify-center",
                          isAdmin && "hover:border-primary/50 hover:bg-primary/5 cursor-pointer transition-colors"
                        )}>
                          {isAdmin && (
                            <Plus className="h-4 w-4 text-muted-foreground" />
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}