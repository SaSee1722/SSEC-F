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

export default function ManageClassesScreen() {
  const { classes, departments, staff, refreshData, addClass, updateClass, deleteClass } = useData();
  const { showAlert } = useAlert();
  
  const [modalVisible, setModalVisible] = useState(false);
  const [editingClass, setEditingClass] = useState<any>(null);
  const [name, setName] = useState('');
  const [year, setYear] = useState('');
  const [deptId, setDeptId] = useState('');
  const [advisorId, setAdvisorId] = useState('');

  const handleOpenModal = (cls: any = null) => {
    if (cls) {
      setEditingClass(cls);
      setName(cls.name);
      setYear(cls.year.toString());
      setDeptId(cls.departmentId);
      setAdvisorId(cls.advisorId || '');
    } else {
      setEditingClass(null);
      setName('');
      setYear('1');
      setDeptId(departments[0]?.id || '');
      setAdvisorId('');
    }
    setModalVisible(true);
  };

  const handleSave = async () => {
    if (!name || !deptId) {
      showAlert('Error', 'Please fill in all required fields');
      return;
    }

    try {
      if (editingClass) {
        await updateClass({
          ...editingClass,
          name,
          year: parseInt(year),
          departmentId: deptId,
          advisorId: advisorId || undefined,
        });
      } else {
        await addClass({
          id: Date.now().toString(),
          name,
          year: parseInt(year),
          departmentId: deptId,
          advisorId: advisorId || undefined,
        });
      }
      setModalVisible(false);
      refreshData();
    } catch (error) {
      showAlert('Error', 'Failed to save class');
    }
  };

  const handleDelete = (id: string) => {
    showAlert('Delete Class', 'Are you sure you want to delete this class?', [
      { text: 'Cancel', style: 'cancel' },
      { 
        text: 'Delete', 
        style: 'destructive',
        onPress: async () => {
          await deleteClass(id);
          refreshData();
        }
      },
    ]);
  };

  return (
    <ScreenWrapper scroll={false} padding={false}>
      <Header 
        title="Manage Classes" 
        subtitle="Edit or add new classes"
        leftAction={{
          icon: 'arrow-back',
          onPress: () => router.back()
        }}
      />
      
      <ScrollView style={styles.content}>
        <View style={styles.container}>
          <Button 
            title="Add New Class" 
            onPress={() => handleOpenModal()} 
            style={styles.addButton}
            leftIcon={<MaterialIcons name="add" size={24} color="#FFF" />}
          />

          {classes.map(cls => (
            <Card key={cls.id} style={styles.classCard}>
              <View style={styles.classInfo}>
                <Text style={styles.className}>{cls.name}</Text>
                <Text style={styles.classSubtitle}>
                  Year {cls.year} • {departments.find(d => d.id === cls.departmentId)?.name}
                </Text>
              </View>
              <View style={styles.actions}>
                <TouchableOpacity onPress={() => handleOpenModal(cls)} style={styles.actionButton}>
                  <MaterialIcons name="edit" size={20} color={theme.colors.primary.main} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDelete(cls.id)} style={styles.actionButton}>
                  <MaterialIcons name="delete" size={20} color={theme.colors.attendance.absent} />
                </TouchableOpacity>
              </View>
            </Card>
          ))}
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
            <Text style={styles.modalTitle}>{editingClass ? 'Edit Class' : 'Add Class'}</Text>
            
            <Text style={styles.label}>Class Name*</Text>
            <TextInput 
              style={styles.input} 
              value={name} 
              onChangeText={setName} 
              placeholder="e.g. Computer Science A"
            />

            <Text style={styles.label}>Year*</Text>
            <TextInput 
              style={styles.input} 
              value={year} 
              onChangeText={setYear} 
              keyboardType="numeric"
              placeholder="1"
            />

            <Text style={styles.label}>Department*</Text>
            <View style={styles.selector}>
              {departments.map(dept => (
                <TouchableOpacity 
                  key={dept.id} 
                  onPress={() => setDeptId(dept.id)}
                  style={[
                    styles.selectorItem,
                    deptId === dept.id && styles.selectorItemSelected
                  ]}
                >
                  <Text style={[
                    styles.selectorText,
                    deptId === dept.id && styles.selectorTextSelected
                  ]}>{dept.code}</Text>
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
  addButton: {
    marginBottom: theme.spacing.lg,
  },
  classCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.sm,
    padding: theme.spacing.md,
  },
  classInfo: {
    flex: 1,
  },
  className: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  classSubtitle: {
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
