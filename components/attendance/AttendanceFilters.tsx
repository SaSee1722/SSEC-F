import React from 'react';
import { ScrollView, Text, StyleSheet, Pressable, View } from 'react-native';
import { theme } from '@/constants/theme';
import { MaterialIcons } from '@expo/vector-icons';

interface AttendanceFiltersProps {
  classes: Array<{ id: string; name: string }>;
  selectedClassId: string | null;
  onClassSelect: (id: string | null) => void;
  departments: Array<{ id: string; name: string }>;
  selectedDeptId: string | null;
  onDeptSelect: (id: string | null) => void;
}

export const AttendanceFilters: React.FC<AttendanceFiltersProps> = ({
  classes,
  selectedClassId,
  onClassSelect,
  departments,
  selectedDeptId,
  onDeptSelect,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <MaterialIcons name="business" size={16} color={theme.colors.primary.main} />
          <Text style={styles.sectionTitle}>Departments</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          <Pressable
            onPress={() => onDeptSelect(null)}
            style={[styles.filterChip, !selectedDeptId && styles.activeChip]}
          >
            <Text style={[styles.chipText, !selectedDeptId && styles.activeChipText]}>All Depts</Text>
          </Pressable>
          {departments.map((dept) => (
            <Pressable
              key={dept.id}
              onPress={() => onDeptSelect(dept.id)}
              style={[styles.filterChip, selectedDeptId === dept.id && styles.activeChip]}
            >
              <Text style={[styles.chipText, selectedDeptId === dept.id && styles.activeChipText]}>
                {dept.name}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <MaterialIcons name="school" size={16} color={theme.colors.secondary.main} />
          <Text style={styles.sectionTitle}>Classes</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          <Pressable
            onPress={() => onClassSelect(null)}
            style={[styles.filterChip, !selectedClassId && styles.activeChipClass]}
          >
            <Text style={[styles.chipText, !selectedClassId && styles.activeChipText]}>All Classes</Text>
          </Pressable>
          {classes.map((cls) => (
            <Pressable
              key={cls.id}
              onPress={() => onClassSelect(cls.id)}
              style={[styles.filterChip, selectedClassId === cls.id && styles.activeChipClass]}
            >
              <Text style={[styles.chipText, selectedClassId === cls.id && styles.activeChipText]}>
                {cls.name}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
  },
  section: {
    marginBottom: theme.spacing.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.text.secondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginLeft: 6,
  },
  filterScroll: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: 4,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.slate[100],
    marginRight: 10,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  activeChip: {
    backgroundColor: theme.colors.primary.main,
    ...theme.shadows.sm,
  },
  activeChipClass: {
    backgroundColor: theme.colors.secondary.main,
    ...theme.shadows.sm,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.text.secondary,
  },
  activeChipText: {
    color: '#FFFFFF',
  },
});
