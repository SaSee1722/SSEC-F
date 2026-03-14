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

export default function ManageStaffScreen() {
  const { staff, departments, refreshData, addStaff, updateStaff, deleteStaff } = useData();
  const { showAlert } = useAlert();
  
  const [modalVisible, setModalVisible] = useState(false);
  const [editingStaff, setEditingStaff] = useState<any>(null);
  const [name, setName] = useState('');
  const [role, setRole] = useState<'LECTURER' | 'HOD' | 'ADMIN' | 'DEAN'>('LECTURER');
  const [deptId, setDeptId] = useState('');
  const [email, setEmail] = useState('');

  const handleOpenModal = (member: any = null) => {
    if (member) {
      setEditingStaff(member);
      setName(member.name);
      setRole(member.role);
      setDeptId(member.departmentId || '');
      setEmail(member.email || '');
    } else {
      setEditingStaff(null);
      setName('');
      setRole('LECTURER');
      setDeptId(departments[0]?.id || '');
      setEmail('');
    }
    setModalVisible(true);
  };

  const handleSave = async () => {
    if (!name || (role !== 'DEAN' && !deptId)) {
      showAlert('Error', 'Please fill in all required fields');
      return;
    }

    try {
      if (editingStaff) {
        await updateStaff({
          ...editingStaff,
          name,
          role,
          departmentId: deptId || undefined,
          email,
        });
      } else {
        await addStaff({
          name,
          role,
          departmentId: deptId || undefined,
          email,
        });
      }
      setModalVisible(false);
    } catch (error) {
      showAlert('Error', 'Failed to save staff member');
    }
  };

  const handleDelete = (id: string) => {
    showAlert('Delete Staff', 'Are you sure you want to remove this staff member?', [
      { text: 'Cancel', style: 'cancel' },
      { 
        text: 'Delete', 
        style: 'destructive',
        onPress: async () => {
          await deleteStaff(id);
        }
      },
    ]);
  };

  return (
    <ScreenWrapper scroll={false} padding={false}>
      <Header 
        title="Manage Staff" 
        subtitle="Faculty & administration"
        leftAction={{
          icon: 'arrow-back',
          onPress: () => router.back()
        }}
      />
      
      <ScrollView style={styles.content}>
        <View style={styles.container}>
          <Button 
            title="Add New Staff" 
            onPress={() => handleOpenModal()} 
            style={styles.addButton}
            leftIcon={<MaterialIcons name="person-add" size={24} color="#FFF" />}
          />

          {staff.map(member => (
            <Card key={member.id} style={styles.staffCard}>
              <View style={styles.staffInfo}>
                <Text style={styles.staffName}>{member.name}</Text>
                <Text style={styles.staffSubtitle}>
                  {member.role} • {departments.find(d => d.id === member.departmentId)?.name || 'Central Admin'}
                </Text>
              </View>
              <View style={styles.actions}>
                <TouchableOpacity onPress={() => handleOpenModal(member)} style={styles.actionButton}>
                  <MaterialIcons name="edit" size={20} color={theme.colors.primary.main} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDelete(member.id)} style={styles.actionButton}>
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
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.modalTitle}>{editingStaff ? 'Edit Staff' : 'Add Staff'}</Text>
              
              <Text style={styles.label}>Full Name*</Text>
              <TextInput 
                style={styles.input} 
                value={name} 
                onChangeText={setName} 
                placeholder="Dr. Smith"
              />

              <Text style={styles.label}>Role*</Text>
              <View style={styles.selector}>
                {['LECTURER', 'HOD', 'ADMIN', 'DEAN'].map(r => (
                  <TouchableOpacity 
                    key={r} 
                    onPress={() => setRole(r as any)}
                    style={[
                      styles.selectorItem,
                      role === r && styles.selectorItemSelected
                    ]}
                  >
                    <Text style={[
                      styles.selectorText,
                      role === r && styles.selectorTextSelected
                    ]}>{r}</Text>
                  </TouchableOpacity>
                ))}
              </View>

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

              <Text style={styles.label}>Email Address</Text>
              <TextInput 
                style={styles.input} 
                value={email} 
                onChangeText={setEmail} 
                placeholder="smith@university.edu"
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <View style={styles.modalButtons}>
                <Button title="Cancel" variant="outline" onPress={() => setModalVisible(false)} style={styles.modalButton} />
                <Button title="Save" onPress={handleSave} style={styles.modalButton} />
              </View>
            </ScrollView>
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
  staffCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.sm,
    padding: theme.spacing.md,
  },
  staffInfo: {
    flex: 1,
  },
  staffName: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  staffSubtitle: {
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
    maxHeight: '80%',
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
