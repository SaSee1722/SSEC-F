import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { Header } from '@/components/layout/Header';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { theme } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { router } from 'expo-router';

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.replace('/login');
  };

  const profileOptions = [
    { icon: 'notifications-none', label: 'Notifications', color: theme.colors.primary.main },
    { icon: 'lock-outline', label: 'Security', color: '#F59E0B' },
    { icon: 'help-outline', label: 'Help & Support', color: '#10B981' },
    { icon: 'info-outline', label: 'About App', color: theme.colors.slate[500] },
  ];

  return (
    <ScreenWrapper scroll={false} padding={false}>
      <Header 
        title="Profile" 
        backAction={() => router.back()}
      />
      
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarText}>{user?.name?.charAt(0) || 'U'}</Text>
            </View>
            <TouchableOpacity style={styles.editBadge}>
              <MaterialIcons name="edit" size={14} color="white" />
            </TouchableOpacity>
          </View>
          
          <Text style={styles.userName}>{user?.name || 'User Name'}</Text>
          <Text style={styles.userRole}>{user?.role === 'student' ? 'Student' : 'Staff'} • CS Dept</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>88%</Text>
            <Text style={styles.statLabel}>Attendance</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>24</Text>
            <Text style={styles.statLabel}>Courses</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>B+</Text>
            <Text style={styles.statLabel}>Grade</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Settings</Text>
          <Card style={styles.optionsCard}>
            {profileOptions.map((option, index) => (
              <TouchableOpacity 
                key={option.label} 
                style={[
                  styles.optionItem,
                  index !== profileOptions.length - 1 && styles.optionBorder
                ]}
              >
                <View style={[styles.iconBox, { backgroundColor: option.color + '10' }]}>
                  <MaterialIcons name={option.icon as any} size={20} color={option.color} />
                </View>
                <Text style={styles.optionLabel}>{option.label}</Text>
                <MaterialIcons name="chevron-right" size={20} color={theme.colors.slate[300]} />
              </TouchableOpacity>
            ))}
          </Card>
        </View>

        <Button 
          title="Sign Out" 
          type="error"
          variant="outline"
          onPress={handleLogout}
          style={styles.logoutButton}
        />
        
        <Text style={styles.versionText}>Antigravity v2.0.0 Premium</Text>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: theme.spacing.lg,
  },
  profileHeader: {
    alignItems: 'center',
    marginVertical: theme.spacing.xl,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: theme.colors.primary.main,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#FFF',
    ...theme.shadows.md,
  },
  avatarText: {
    fontSize: 40,
    fontWeight: '800',
    color: 'white',
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: theme.colors.slate[800],
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFF',
  },
  userName: {
    fontSize: 24,
    fontWeight: '800',
    color: theme.colors.text.primary,
  },
  userRole: {
    fontSize: 14,
    color: theme.colors.text.tertiary,
    fontWeight: '600',
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: theme.colors.slate[800],
    borderRadius: 24,
    padding: 24,
    marginBottom: 32,
    ...theme.shadows.md,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFF',
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
    fontWeight: '600',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: '100%',
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.text.tertiary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
    marginLeft: 4,
  },
  optionsCard: {
    padding: 0,
    overflow: 'hidden',
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  optionBorder: {
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.slate[50],
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  optionLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text.secondary,
  },
  logoutButton: {
    marginTop: 16,
  },
  versionText: {
    textAlign: 'center',
    fontSize: 12,
    color: theme.colors.text.tertiary,
    marginTop: 32,
    marginBottom: 40,
    fontWeight: '500',
  },
});
