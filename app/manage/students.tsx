import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Modal } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { Header } from '@/components/layout/Header';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useData } from '@/hooks/useData';
import { theme } from '@/constants/theme';
import { useAlert } from '@/template';
import { router } from 'expo-router';

export default function ManageStudentsScreen() {
  const { students, classes, refreshData, addStudent, updateStudent, deleteStudent } = useData();
  const { showAlert } = useAlert();
  
  const [modalVisible, setModalVisible] = useState(false);
  const [editingStudent, setEditingStudent] = useState<any>(null);
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [classId, setClassId] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleOpenModal = (student: any = null) => {
    if (student) {
      setEditingStudent(student);
      setName(student.name);
      setStudentId(student.studentId);
      setClassId(student.classId);
    } else {
      setEditingStudent(null);
      setName('');
      setStudentId('');
      setClassId(classes[0]?.id || '');
    }
    setModalVisible(true);
  };

  const handleSave = async () => {
    if (!name || !studentId || !classId) {
      showAlert('Error', 'Please fill in all required fields');
      return;
    }

    try {
      if (editingStudent) {
        await updateStudent({
          ...editingStudent,
          name,
          studentId,
          classId,
        });
      } else {
        await addStudent({
          id: Date.now().toString(),
          name,
          studentId,
          classId,
          avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`,
        });
      }
      setModalVisible(false);
      refreshData();
    } catch (error) {
      showAlert('Error', 'Failed to save student');
    }
  };

  const handleDelete = (id: string) => {
    showAlert('Delete Student', 'Are you sure you want to remove this student?', [
      { text: 'Cancel', style: 'cancel' },
      { 
        text: 'Delete', 
        style: 'destructive',
        onPress: async () => {
          await deleteStudent(id);
          refreshData();
        }
      },
    ]);
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.studentId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ScreenWrapper scroll={false} padding={false}>
      <Header 
        title="Manage Students" 
        subtitle="Roster management"
        leftAction={{
          icon: 'arrow-back',
          onPress: () => router.back()
        }}
      />
      
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <MaterialIcons name="search" size={20} color={theme.colors.text.secondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name or ID..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity 
          style={styles.fab}
          onPress={() => handleOpenModal()}
        >
          <MaterialIcons name="person-add" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.container}>
          {filteredStudents.length === 0 ? (
            <View style={styles.emptyState}>
              <MaterialIcons name="search-off" size={64} color={theme.colors.background.secondary} />
              <Text style={styles.emptyText}>No students found</Text>
            </View>
          ) : (
            filteredStudents.map(student => (
              <Card key={student.id} style={styles.studentCard}>
                <View style={styles.studentInfo}>
                  <Text style={styles.studentName}>{student.name}</Text>
                  <Text style={styles.studentSubtitle}>
                    ID: {student.studentId} • {classes.find(c => c.id === student.classId)?.name}
                  </Text>
                </View>
                <View style={styles.actions}>
                  <TouchableOpacity onPress={() => handleOpenModal(student)} style={styles.actionButton}>
                    <MaterialIcons name="edit" size={20} color={theme.colors.primary.main} />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => handleDelete(student.id)} style={styles.actionButton}>
                    <MaterialIcons name="delete" size={20} color={theme.colors.attendance.absent} />
                  </TouchableOpacity>
                </View>
              </Card>
            ))
          )}
        </View>
      </ScrollView>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{editingStudent ? 'Edit Student' : 'Add Student'}</Text>
            
            <Text style={styles.label}>Full Name*</Text>
            <TextInput 
              style={styles.input} 
              value={name} 
              onChangeText={setName} 
              placeholder="John Doe"
            />

            <Text style={styles.label}>Student ID*</Text>
            <TextInput 
              style={styles.input} 
              value={studentId} 
              onChangeText={setStudentId} 
              placeholder="e.g. CS2024001"
            />

            <Text style={styles.label}>Assign to Class*</Text>
            <View style={styles.selector}>
              {classes.map(cls => (
                <TouchableOpacity 
                  key={cls.id} 
                  onPress={() => setClassId(cls.id)}
                  style={[
                    styles.selectorItem,
                    classId === cls.id && styles.selectorItemSelected
                  ]}
                >
                  <Text style={[
                    styles.selectorText,
                    classId === cls.id && styles.selectorTextSelected
                  ]}>{cls.name}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.modalButtons}>
              <Button title="Cancel" variant="outline" onPress={() => setModalVisible(false)} style={styles.modalButton} />
              <Button title="Save" onPress={handleSave} style={styles.modalButton} />
            </View>
          </View>
        </View>
      </Modal>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  container: {
    padding: theme.spacing.md,
  },
  searchContainer: {
    padding: theme.spacing.md,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.background.secondary,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.background.secondary,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: 12,
    height: 44,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: theme.colors.text.primary,
  },
  fab: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.primary.main,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: theme.spacing.md,
    ...theme.shadows.sm,
  },
  studentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.sm,
    padding: theme.spacing.md,
  },
  studentInfo: {
    flex: 1,
  },
  studentName: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  studentSubtitle: {
    fontSize: 14,
    color: theme.colors.text.secondary,
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
  },
  actionButton: {
    padding: 8,
    marginLeft: 8,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.md,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: theme.spacing.lg,
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.xl,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.lg,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text.secondary,
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    backgroundColor: theme.colors.background.secondary,
    borderRadius: theme.borderRadius.md,
    padding: 12,
    fontSize: 16,
    color: theme.colors.text.primary,
  },
  selector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  selectorItem: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: theme.colors.background.secondary,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  selectorItemSelected: {
    backgroundColor: theme.colors.primary.light,
    borderColor: theme.colors.primary.main,
  },
  selectorText: {
    fontSize: 13,
    color: theme.colors.text.secondary,
  },
  selectorTextSelected: {
    color: theme.colors.primary.main,
    fontWeight: '600',
  },
  modalButtons: {
    flexDirection: 'row',
    marginTop: theme.spacing.xl,
  },
  modalButton: {
    flex: 1,
    marginHorizontal: 4,
  },
});
