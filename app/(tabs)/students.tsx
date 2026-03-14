import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, Pressable, Animated } from 'react-native';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { Header } from '@/components/layout/Header';
import { Card } from '@/components/ui/Card';
import { useData } from '@/hooks/useData';
import { theme } from '@/constants/theme';
import { MaterialIcons } from '@expo/vector-icons';

export default function StudentsScreen() {
  const { students, classes } = useData();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.registerNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderStudentItem = ({ item }: { item: typeof students[0] }) => {
    const cls = classes.find(c => c.id === item.classId);
    
    return (
      <Card style={styles.studentCard}>
        <View style={styles.cardHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
          </View>
          <View style={styles.headerInfo}>
            <Text style={styles.studentName}>{item.name}</Text>
            <Text style={styles.studentId}>{item.registerNumber}</Text>
          </View>
          <Pressable style={styles.actionButton}>
            <MaterialIcons name="chevron-right" size={24} color={theme.colors.slate[400]} />
          </Pressable>
        </View>
        
        <View style={styles.cardFooter}>
          <View style={styles.tag}>
            <MaterialIcons name="class" size={14} color={theme.colors.primary.main} />
            <Text style={styles.tagText}>{cls?.name || 'No Class'}</Text>
          </View>
          <View style={[styles.tag, { backgroundColor: theme.colors.slate[100] }]}>
            <Text style={[styles.tagText, { color: theme.colors.slate[600] }]}>Active</Text>
          </View>
        </View>
      </Card>
    );
  };

  return (
    <ScreenWrapper scroll={false} padding={false}>
      <Header 
        title="Students" 
        subtitle="Manage student directory" 
      />
      
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <MaterialIcons name="search" size={20} color={theme.colors.slate[400]} />
          <TextInput
            placeholder="Search by name or ID..."
            style={styles.input}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={theme.colors.slate[400]}
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery('')}>
              <MaterialIcons name="cancel" size={20} color={theme.colors.slate[400]} />
            </Pressable>
          )}
        </View>
      </View>

      <FlatList
        data={filteredStudents}
        keyExtractor={item => item.id}
        renderItem={renderStudentItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialIcons name="person-off" size={64} color={theme.colors.slate[200]} />
            <Text style={styles.emptyText}>No students found</Text>
            <Text style={styles.emptySubtext}>Try searching with a different term</Text>
          </View>
        }
      />

      <Pressable style={styles.fab}>
        <MaterialIcons name="add" size={28} color="white" />
      </Pressable>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.slate[100],
    paddingHorizontal: theme.spacing.md,
    height: 48,
    borderRadius: theme.radius.lg,
  },
  input: {
    flex: 1,
    marginLeft: 8,
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  listContent: {
    padding: theme.spacing.md,
    paddingBottom: 100,
  },
  studentCard: {
    marginBottom: theme.spacing.md,
    padding: theme.spacing.md,
    borderRadius: theme.radius.xl,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: theme.colors.primary.subtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.colors.primary.main,
  },
  headerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  studentName: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.colors.text.primary,
  },
  studentId: {
    fontSize: 13,
    color: theme.colors.text.secondary,
    fontWeight: '600',
    marginTop: 2,
  },
  actionButton: {
    padding: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 8,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primary.subtle,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: theme.radius.md,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.primary.main,
    marginLeft: 4,
  },
  fab: {
    position: 'absolute',
    bottom: theme.spacing.xl,
    right: theme.spacing.xl,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.primary.main,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.md,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.colors.text.primary,
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: theme.colors.text.secondary,
    marginTop: 8,
  },
});
