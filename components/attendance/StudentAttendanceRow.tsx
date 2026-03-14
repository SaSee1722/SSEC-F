import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Student } from '@/types';
import { AttendanceStatusButton } from './AttendanceStatusButton';
import { theme } from '@/constants/theme';

interface StudentAttendanceRowProps {
  student: Student;
  status: 'present' | 'absent' | 'onDuty';
  onStatusChange: (status: 'present' | 'absent' | 'onDuty') => void;
}

export const StudentAttendanceRow: React.FC<StudentAttendanceRowProps> = ({
  student,
  status,
  onStatusChange,
}) => {
  return (
    <View style={[styles.container, status === 'absent' && styles.absentContainer]}>
      <View style={styles.studentInfo}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{student.name.charAt(0)}</Text>
        </View>
        <View style={styles.textInfo}>
          <Text style={styles.name}>{student.name}</Text>
          <Text style={styles.registerNumber}>{student.registerNumber}</Text>
        </View>
      </View>
      
      <View style={styles.statusButtons}>
        <AttendanceStatusButton
          status="present"
          selected={status === 'present'}
          onPress={() => onStatusChange('present')}
        />
        <AttendanceStatusButton
          status="absent"
          selected={status === 'absent'}
          onPress={() => onStatusChange('absent')}
        />
        <AttendanceStatusButton
          status="onDuty"
          selected={status === 'onDuty'}
          onPress={() => onStatusChange('onDuty')}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...theme.shadows.sm,
    borderWidth: 1,
    borderColor: theme.colors.slate[100],
  },
  absentContainer: {
    borderColor: theme.colors.attendance.absent + '20',
    backgroundColor: theme.colors.attendance.absent + '05',
  },
  studentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary.subtle,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: theme.colors.primary.main,
    fontWeight: '800',
    fontSize: 16,
  },
  textInfo: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.colors.text.primary,
  },
  registerNumber: {
    fontSize: 12,
    color: theme.colors.text.secondary,
    fontWeight: '600',
    marginTop: 1,
  },
  statusButtons: {
    flexDirection: 'row',
    gap: 8,
  },
});
