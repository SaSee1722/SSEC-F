import { AttendanceRecord, Student, AttendanceStats, DashboardStats } from '@/types';

export const calculateAttendanceStats = (
  studentId: string,
  records: AttendanceRecord[]
): AttendanceStats => {
  const studentRecords = records.filter(r => r.studentId === studentId);
  
  const totalClasses = studentRecords.length;
  const presentCount = studentRecords.filter(r => r.status === 'present').length;
  const absentCount = studentRecords.filter(r => r.status === 'absent').length;
  const onDutyCount = studentRecords.filter(r => r.status === 'onDuty').length;
  
  const percentage = totalClasses > 0 
    ? Math.round(((presentCount + onDutyCount) / totalClasses) * 100) 
    : 0;
  
  return {
    totalClasses,
    presentCount,
    absentCount,
    onDutyCount,
    percentage,
  };
};

export const calculateClassAttendance = (
  classId: string,
  date: string,
  records: AttendanceRecord[]
): { present: number; absent: number; onDuty: number; total: number; percentage: number } => {
  const classRecords = records.filter(r => r.classId === classId && r.date === date);
  
  const present = classRecords.filter(r => r.status === 'present').length;
  const absent = classRecords.filter(r => r.status === 'absent').length;
  const onDuty = classRecords.filter(r => r.status === 'onDuty').length;
  const total = classRecords.length;
  
  const percentage = total > 0 ? Math.round(((present + onDuty) / total) * 100) : 0;
  
  return { present, absent, onDuty, total, percentage };
};

export const getDefaulters = (
  students: Student[],
  records: AttendanceRecord[],
  threshold: number = 75
): Array<Student & { percentage: number }> => {
  return students
    .map(student => {
      const stats = calculateAttendanceStats(student.id, records);
      return {
        ...student,
        percentage: stats.percentage,
      };
    })
    .filter(s => s.percentage < threshold)
    .sort((a, b) => a.percentage - b.percentage);
};

export const calculateDashboardStats = (
  students: Student[],
  classes: any[],
  records: AttendanceRecord[]
): DashboardStats => {
  const totalStudents = students.length;
  const totalClasses = classes.length;
  
  const allStats = students.map(s => calculateAttendanceStats(s.id, records));
  const averageAttendance = allStats.length > 0
    ? Math.round(allStats.reduce((sum, stat) => sum + stat.percentage, 0) / allStats.length)
    : 0;
  
  const defaultersCount = allStats.filter(stat => stat.percentage < 75).length;
  
  return {
    totalStudents,
    totalClasses,
    averageAttendance,
    defaultersCount,
  };
};

export const getMonthlyAttendanceData = (
  classId: string,
  records: AttendanceRecord[]
): Array<{ date: string; percentage: number }> => {
  const classRecords = records.filter(r => r.classId === classId);
  
  // Group by date
  const dateMap = new Map<string, AttendanceRecord[]>();
  classRecords.forEach(record => {
    const existing = dateMap.get(record.date) || [];
    existing.push(record);
    dateMap.set(record.date, existing);
  });
  
  // Calculate percentage for each date
  const data = Array.from(dateMap.entries())
    .map(([date, dayRecords]) => {
      const present = dayRecords.filter(r => r.status === 'present' || r.status === 'onDuty').length;
      const total = dayRecords.length;
      const percentage = total > 0 ? Math.round((present / total) * 100) : 0;
      return { date, percentage };
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(-30); // Last 30 days
  
  return data;
};
