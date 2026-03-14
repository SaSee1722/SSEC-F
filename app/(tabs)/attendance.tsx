import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { Header } from '@/components/layout/Header';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { theme } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { router } from 'expo-router';

export default function AttendanceScreen() {
  const { user } = useAuth();
  const [filter, setFilter] = useState<'all' | 'present' | 'absent'>('all');

  const history = [
    { id: '1', subject: 'Computer Networks', date: '2023-11-20', time: '10:00 AM', status: 'present' },
    { id: '2', subject: 'Software Engineering', date: '2023-11-20', time: '02:00 PM', status: 'present' },
    { id: '3', subject: 'Database Management', date: '2023-11-19', time: '11:30 AM', status: 'absent' },
    { id: '4', subject: 'Cloud Computing', date: '2023-11-18', time: '09:00 AM', status: 'present' },
    { id: '5', subject: 'Machine Learning', date: '2023-11-17', time: '01:00 PM', status: 'present' },
    { id: '6', subject: 'System Design', date: '2023-11-16', time: '03:30 PM', status: 'present' },
  ];

  const filteredHistory = history.filter(item => {
    if (filter === 'all') return true;
    return item.status === filter;
  });

  const renderItem = ({ item }: { item: any }) => (
    <Card style={styles.historyCard}>
      <View style={styles.cardContent}>
        <View style={styles.leftInfo}>
          <Text style={styles.subjectText}>{item.subject}</Text>
          <View style={styles.dateTimeContainer}>
            <MaterialIcons name="event" size={12} color={theme.colors.text.tertiary} />
            <Text style={styles.dateText}>{item.date}</Text>
            <View style={styles.dot} />
            <MaterialIcons name="schedule" size={12} color={theme.colors.text.tertiary} />
            <Text style={styles.dateText}>{item.time}</Text>
          </View>
        </View>
        <Badge 
          label={item.status.toUpperCase()} 
          type={item.status === 'present' ? 'success' : 'error'} 
        />
      </View>
    </Card>
  );

  return (
    <ScreenWrapper scroll={false} padding={false}>
      <Header 
        title="Attendance History" 
        subtitle="Track your participation"
        rightAction={{
          icon: 'person-outline',
          onPress: () => router.push('/profile')
        }}
      />
      
      <View style={styles.filterContainer}>
        {(['all', 'present', 'absent'] as const).map((f) => (
          <TouchableOpacity 
            key={f}
            style={[
              styles.filterChip, 
              filter === f && styles.activeFilterChip
            ]}
            onPress={() => setFilter(f)}
          >
            <Text style={[
              styles.filterLabel,
              filter === f && styles.activeFilterLabel
            ]}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredHistory}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialIcons name="history" size={64} color={theme.colors.background.secondary} />
            <Text style={styles.emptyText}>No attendance records found.</Text>
          </View>
        }
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  filterContainer: {
    flexDirection: 'row',
    padding: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: theme.colors.background.secondary,
    borderWidth: 1,
    borderColor: theme.colors.slate[200],
  },
  activeFilterChip: {
    backgroundColor: theme.colors.primary.main,
    borderColor: theme.colors.primary.main,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text.secondary,
  },
  activeFilterLabel: {
    color: '#FFF',
  },
  listContent: {
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
  historyCard: {
    marginBottom: theme.spacing.md,
    padding: theme.spacing.md,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftInfo: {
    flex: 1,
  },
  subjectText: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text.primary,
    marginBottom: 4,
  },
  dateTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 12,
    color: theme.colors.text.tertiary,
    marginLeft: 4,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: theme.colors.slate[300],
    marginHorizontal: 8,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 16,
    color: theme.colors.text.tertiary,
    fontWeight: '500',
  },
});
