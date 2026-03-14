import { Department, Class, Student, User, AttendanceRecord } from '@/types';

export const departments: Department[] = [
  { id: 'd1', name: 'Computer Science Engineering', code: 'CSE' },
  { id: 'd2', name: 'Electronics and Communication', code: 'ECE' },
  { id: 'd3', name: 'Mechanical Engineering', code: 'MECH' },
  { id: 'd4', name: 'Civil Engineering', code: 'CIVIL' },
];

export const classes: Class[] = [
  { id: 'c1', name: 'CSE - A', departmentId: 'd1', year: 2, semester: 4, advisorId: 'u2' },
  { id: 'c2', name: 'CSE - B', departmentId: 'd1', year: 2, semester: 4, advisorId: 'u3' },
  { id: 'c3', name: 'ECE - A', departmentId: 'd2', year: 3, semester: 5, advisorId: 'u4' },
  { id: 'c4', name: 'MECH - A', departmentId: 'd3', year: 1, semester: 2, advisorId: 'u5' },
];

export const users: User[] = [
  { id: 'u1', name: 'Dr. Rajesh Kumar', email: 'admin@college.edu', role: 'office_admin' },
  { id: 'u2', name: 'Prof. Sarah Johnson', email: 'sarah@college.edu', role: 'staff', assignedClassId: 'c1' },
  { id: 'u3', name: 'Dr. Michael Chen', email: 'michael@college.edu', role: 'staff', assignedClassId: 'c2' },
  { id: 'u4', name: 'Prof. Priya Sharma', email: 'priya@college.edu', role: 'staff', assignedClassId: 'c3' },
  { id: 'u5', name: 'Dr. Ahmed Ali', email: 'ahmed@college.edu', role: 'staff', assignedClassId: 'c4' },
  { id: 'u6', name: 'Dean Thomas', email: 'dean@college.edu', role: 'dean' },
];

export const students: Student[] = [
  // CSE - A (c1)
  { id: 's1', name: 'Aarav Patel', registerNumber: 'CSE2023001', email: 'aarav@student.edu', classId: 'c1', departmentId: 'd1', year: 2 },
  { id: 's2', name: 'Diya Sharma', registerNumber: 'CSE2023002', email: 'diya@student.edu', classId: 'c1', departmentId: 'd1', year: 2 },
  { id: 's3', name: 'Rohan Kumar', registerNumber: 'CSE2023003', email: 'rohan@student.edu', classId: 'c1', departmentId: 'd1', year: 2 },
  { id: 's4', name: 'Ananya Singh', registerNumber: 'CSE2023004', email: 'ananya@student.edu', classId: 'c1', departmentId: 'd1', year: 2 },
  { id: 's5', name: 'Arjun Reddy', registerNumber: 'CSE2023005', email: 'arjun@student.edu', classId: 'c1', departmentId: 'd1', year: 2 },
  { id: 's6', name: 'Ishita Gupta', registerNumber: 'CSE2023006', email: 'ishita@student.edu', classId: 'c1', departmentId: 'd1', year: 2 },
  { id: 's7', name: 'Vivaan Mehta', registerNumber: 'CSE2023007', email: 'vivaan@student.edu', classId: 'c1', departmentId: 'd1', year: 2 },
  { id: 's8', name: 'Saanvi Desai', registerNumber: 'CSE2023008', email: 'saanvi@student.edu', classId: 'c1', departmentId: 'd1', year: 2 },
  
  // CSE - B (c2)
  { id: 's9', name: 'Aditya Verma', registerNumber: 'CSE2023009', email: 'aditya@student.edu', classId: 'c2', departmentId: 'd1', year: 2 },
  { id: 's10', name: 'Kiara Iyer', registerNumber: 'CSE2023010', email: 'kiara@student.edu', classId: 'c2', departmentId: 'd1', year: 2 },
  { id: 's11', name: 'Vihaan Joshi', registerNumber: 'CSE2023011', email: 'vihaan@student.edu', classId: 'c2', departmentId: 'd1', year: 2 },
  { id: 's12', name: 'Myra Khan', registerNumber: 'CSE2023012', email: 'myra@student.edu', classId: 'c2', departmentId: 'd1', year: 2 },
  
  // ECE - A (c3)
  { id: 's13', name: 'Kabir Malhotra', registerNumber: 'ECE2022001', email: 'kabir@student.edu', classId: 'c3', departmentId: 'd2', year: 3 },
  { id: 's14', name: 'Zara Ahmed', registerNumber: 'ECE2022002', email: 'zara@student.edu', classId: 'c3', departmentId: 'd2', year: 3 },
  { id: 's15', name: 'Arnav Rao', registerNumber: 'ECE2022003', email: 'arnav@student.edu', classId: 'c3', departmentId: 'd2', year: 3 },
  
  // MECH - A (c4)
  { id: 's16', name: 'Riya Nair', registerNumber: 'MECH2024001', email: 'riya@student.edu', classId: 'c4', departmentId: 'd3', year: 1 },
  { id: 's17', name: 'Ayaan Kapoor', registerNumber: 'MECH2024002', email: 'ayaan@student.edu', classId: 'c4', departmentId: 'd3', year: 1 },
  { id: 's18', name: 'Navya Pillai', registerNumber: 'MECH2024003', email: 'navya@student.edu', classId: 'c4', departmentId: 'd3', year: 1 },
];

// Generate attendance records for the last 30 days
const generateAttendanceRecords = (): AttendanceRecord[] => {
  const records: AttendanceRecord[] = [];
  const today = new Date();
  
  // Generate for last 30 days
  for (let i = 0; i < 30; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    // Skip weekends
    if (date.getDay() === 0 || date.getDay() === 6) continue;
    
    const dateStr = date.toISOString().split('T')[0];
    
    students.forEach((student, index) => {
      // Generate realistic attendance patterns
      const random = Math.random();
      let status: 'present' | 'absent' | 'onDuty';
      
      // Most students are present (85%), some absent (10%), few on duty (5%)
      // Create some defaulters by making certain students absent more often
      const isDefaulter = index % 7 === 0; // Every 7th student has lower attendance
      
      if (isDefaulter) {
        if (random < 0.65) status = 'present';
        else if (random < 0.90) status = 'absent';
        else status = 'onDuty';
      } else {
        if (random < 0.90) status = 'present';
        else if (random < 0.95) status = 'absent';
        else status = 'onDuty';
      }
      
      const cls = classes.find(c => c.id === student.classId);
      
      records.push({
        id: `a_${student.id}_${dateStr}`,
        studentId: student.id,
        date: dateStr,
        status,
        markedBy: cls?.advisorId || 'u1',
        classId: student.classId,
      });
    });
  }
  
  return records;
};

export const attendanceRecords: AttendanceRecord[] = generateAttendanceRecords();
