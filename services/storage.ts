import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, Department, Class, Student, AttendanceRecord } from '@/types';
import { departments as initialDepartments, classes as initialClasses, students as initialStudents, users as initialUsers, attendanceRecords as initialAttendance } from './mockData';

const STORAGE_KEYS = {
  CURRENT_USER: 'current_user',
  USERS: 'users',
  DEPARTMENTS: 'departments',
  CLASSES: 'classes',
  STUDENTS: 'students',
  ATTENDANCE: 'attendance',
  INITIALIZED: 'data_initialized',
};

class StorageService {
  async initializeData() {
    try {
      const initialized = await AsyncStorage.getItem(STORAGE_KEYS.INITIALIZED);
      
      if (!initialized) {
        await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(initialUsers));
        await AsyncStorage.setItem(STORAGE_KEYS.DEPARTMENTS, JSON.stringify(initialDepartments));
        await AsyncStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(initialClasses));
        await AsyncStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(initialStudents));
        await AsyncStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(initialAttendance));
        await AsyncStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
      }
    } catch (error) {
      console.error('Failed to initialize data:', error);
    }
  }

  // User methods
  async login(email: string, password: string): Promise<User | null> {
    try {
      const usersData = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
      if (!usersData) return null;
      
      const users: User[] = JSON.parse(usersData);
      const user = users.find(u => u.email === email);
      
      // For demo purposes, accept "password" as the valid password
      if (user && password === 'password') {
        await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
        return user;
      }
      return null;
    } catch (error) {
      console.error('Login failed:', error);
      return null;
    }
  }

  async getCurrentUser(): Promise<User | null> {
    try {
      const userData = await AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER);
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Failed to get current user:', error);
      return null;
    }
  }

  async logout() {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  }

  // Department methods
  async getDepartments(): Promise<Department[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.DEPARTMENTS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to get departments:', error);
      return [];
    }
  }

  async addDepartment(department: Department): Promise<void> {
    try {
      const departments = await this.getDepartments();
      departments.push(department);
      await AsyncStorage.setItem(STORAGE_KEYS.DEPARTMENTS, JSON.stringify(departments));
    } catch (error) {
      console.error('Failed to add department:', error);
    }
  }

  // Class methods
  async getClasses(): Promise<Class[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.CLASSES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to get classes:', error);
      return [];
    }
  }

  async addClass(cls: Class): Promise<void> {
    try {
      const classes = await this.getClasses();
      classes.push(cls);
      await AsyncStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(classes));
    } catch (error) {
      console.error('Failed to add class:', error);
    }
  }

  async updateClass(updatedClass: Class): Promise<void> {
    try {
      const classes = await this.getClasses();
      const index = classes.findIndex(c => c.id === updatedClass.id);
      if (index !== -1) {
        classes[index] = updatedClass;
        await AsyncStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(classes));
      }
    } catch (error) {
      console.error('Failed to update class:', error);
    }
  }

  async deleteClass(classId: string): Promise<void> {
    try {
      const classes = await this.getClasses();
      const filtered = classes.filter(c => c.id !== classId);
      await AsyncStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(filtered));
    } catch (error) {
      console.error('Failed to delete class:', error);
    }
  }

  // Student methods
  async getStudents(): Promise<Student[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.STUDENTS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to get students:', error);
      return [];
    }
  }

  async addStudent(student: Student): Promise<void> {
    try {
      const students = await this.getStudents();
      students.push(student);
      await AsyncStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
    } catch (error) {
      console.error('Failed to add student:', error);
    }
  }

  async updateStudent(updatedStudent: Student): Promise<void> {
    try {
      const students = await this.getStudents();
      const index = students.findIndex(s => s.id === updatedStudent.id);
      if (index !== -1) {
        students[index] = updatedStudent;
        await AsyncStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
      }
    } catch (error) {
      console.error('Failed to update student:', error);
    }
  }

  async deleteStudent(studentId: string): Promise<void> {
    try {
      const students = await this.getStudents();
      const filtered = students.filter(s => s.id !== studentId);
      await AsyncStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(filtered));
    } catch (error) {
      console.error('Failed to delete student:', error);
    }
  }

  // Attendance methods
  async getAttendanceRecords(): Promise<AttendanceRecord[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.ATTENDANCE);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to get attendance:', error);
      return [];
    }
  }

  async saveAttendance(records: AttendanceRecord[]): Promise<void> {
    try {
      const existingRecords = await this.getAttendanceRecords();
      
      // Remove old records for the same date/student
      const filteredRecords = existingRecords.filter(existing => {
        return !records.some(newRecord => 
          newRecord.studentId === existing.studentId && 
          newRecord.date === existing.date
        );
      });
      
      const updatedRecords = [...filteredRecords, ...records];
      await AsyncStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(updatedRecords));
    } catch (error) {
      console.error('Failed to save attendance:', error);
    }
  }

  async getStaff(): Promise<User[]> {
    try {
      const usersData = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
      if (!usersData) return [];
      const users: User[] = JSON.parse(usersData);
      return users.filter(u => u.role === 'staff');
    } catch (error) {
      console.error('Failed to get staff:', error);
      return [];
    }
  }

  async updateStaff(updatedStaff: User): Promise<void> {
    try {
      const usersData = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
      if (!usersData) return;
      const users: User[] = JSON.parse(usersData);
      const index = users.findIndex(u => u.id === updatedStaff.id);
      if (index !== -1) {
        users[index] = updatedStaff;
        await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
      }
    } catch (error) {
      console.error('Failed to update staff:', error);
    }
  }

  async addStaff(staff: User): Promise<void> {
    try {
      const usersData = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
      const users: User[] = usersData ? JSON.parse(usersData) : [];
      users.push(staff);
      await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    } catch (error) {
      console.error('Failed to add staff:', error);
    }
  }

  async deleteStaff(staffId: string): Promise<void> {
    try {
      const usersData = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
      if (!usersData) return;
      const users: User[] = JSON.parse(usersData);
      const filtered = users.filter(u => u.id !== staffId);
      await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(filtered));
    } catch (error) {
      console.error('Failed to delete staff:', error);
    }
  }
}

export const storage = new StorageService();
