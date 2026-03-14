export type UserRole = 'staff' | 'dean' | 'office_admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  departmentId?: string;
  assignedClassId?: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
}

export interface Class {
  id: string;
  name: string;
  departmentId: string;
  year: number;
  advisorId?: string;
  semester: number;
}

export interface Student {
  id: string;
  name: string;
  registerNumber: string;
  email: string;
  classId: string;
  departmentId: string;
  year: number;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: 'present' | 'absent' | 'onDuty';
  markedBy: string;
  classId: string;
}

export interface AttendanceStats {
  totalClasses: number;
  presentCount: number;
  absentCount: number;
  onDutyCount: number;
  percentage: number;
}

export interface DashboardStats {
  totalStudents: number;
  totalClasses: number;
  averageAttendance: number;
  defaultersCount: number;
}
