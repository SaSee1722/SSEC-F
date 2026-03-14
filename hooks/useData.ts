import { useState, useEffect } from 'react';
import { Department, Class, Student, AttendanceRecord, User } from '@/types';
import { storage } from '@/services/storage';

export const useData = () => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [classes, setClasses] = useState<Class[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [staff, setStaff] = useState<User[]>([]);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      await storage.initializeData();
      
      const [depts, cls, stds, stf, att] = await Promise.all([
        storage.getDepartments(),
        storage.getClasses(),
        storage.getStudents(),
        storage.getStaff(),
        storage.getAttendanceRecords(),
      ]);

      setDepartments(depts);
      setClasses(cls);
      setStudents(stds);
      setStaff(stf);
      setAttendanceRecords(att);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const refreshData = async () => {
    await loadData();
  };

  const saveAttendance = async (records: AttendanceRecord[]) => {
    try {
      await storage.saveAttendance(records);
      await refreshData();
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to save attendance' };
    }
  };

  const addStudent = async (student: Student) => {
    try {
      await storage.addStudent(student);
      await refreshData();
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to add student' };
    }
  };

  const updateStudent = async (student: Student) => {
    try {
      await storage.updateStudent(student);
      await refreshData();
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to update student' };
    }
  };

  const deleteStudent = async (id: string) => {
    try {
      await storage.deleteStudent(id);
      await refreshData();
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to delete student' };
    }
  };

  const addClass = async (cls: Class) => {
    try {
      await storage.addClass(cls);
      await refreshData();
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to add class' };
    }
  };

  const updateClass = async (cls: Class) => {
    try {
      await storage.updateClass(cls);
      await refreshData();
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to update class' };
    }
  };

  const deleteClass = async (id: string) => {
    try {
      await storage.deleteClass(id);
      await refreshData();
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to delete class' };
    }
  };

  const addDepartment = async (dept: Department) => {
    try {
      await storage.addDepartment(dept);
      await refreshData();
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to add department' };
    }
  };

  const addStaff = async (member: User) => {
    try {
      await storage.addStaff(member);
      await refreshData();
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to add staff' };
    }
  };

  const updateStaff = async (member: User) => {
    try {
      await storage.updateStaff(member);
      await refreshData();
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to update staff' };
    }
  };

  const deleteStaff = async (id: string) => {
    try {
      await storage.deleteStaff(id);
      await refreshData();
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Failed to delete staff' };
    }
  };

  return {
    departments,
    classes,
    students,
    staff,
    attendanceRecords,
    loading,
    refreshData,
    saveAttendance,
    addStudent,
    updateStudent,
    deleteStudent,
    addClass,
    updateClass,
    deleteClass,
    addDepartment,
    addStaff,
    updateStaff,
    deleteStaff,
  };
};
