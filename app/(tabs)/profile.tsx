import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { Header } from '@/components/layout/Header';
import { Card } from '@/components/ui/Card';
import { useAuth } from '@/hooks/useAuth';
import { theme } from '@/constants/theme';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { 
        text: 'Logout', 
        style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace('/');
        }
      }
    ]);
  };

  const getRoleGradient = (role: string) => {
    switch (role) {
      case 'admin':
        return theme.gradients.primary;
      case 'advisor':
        return theme.gradients.secondary;
      case 'dean':
        return theme.gradients.accent;
      default:
        return theme.gradients.primary;
    }
  };
  
  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return theme.colors.primary.main;
      case 'advisor':
        return theme.colors.secondary.main;
      case 'dean':
        return theme.colors.accent.amber;
      default:
        return theme.colors.primary.main;
    }
  };

  const getInitials = (name: string) => {
    if (!name) return '?';
    const cleanName = name.replace(/^(Dr\.|Mr\.|Ms\.|Mrs\.|Prof\.)\s*/i, '');
    const parts = cleanName.split(' ').filter(p => p.length > 0);
    if (parts.length >= 2) {
      return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
    }
    return cleanName.substring(0, 2).toUpperCase();
  };

  if (!user) return null;

  return (
    <ScreenWrapper>
      <Header title="Profile" />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <LinearGradient
            colors={getRoleGradient(user.role)}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.avatarGradient}
          >
            <Text style={styles.avatarText}>{getInitials(user.name)}</Text>
          </LinearGradient>
          
          <Text style={styles.name}>{user.name}</Text>
          <View style={[styles.roleBadge, { backgroundColor: getRoleColor(user.role) + '15' }]}>
            <Text style={[styles.roleText, { color: getRoleColor(user.role) }]}>
              {user.role.toUpperCase()}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Information</Text>
          
          <Card style={styles.listCard}>
            <View style={styles.listItem}>
              <View style={[styles.iconContainer, { backgroundColor: theme.colors.primary.light + '20' }]}>
                <MaterialIcons name="email" size={22} color={theme.colors.primary.main} />
              </View>
              <View style={styles.listItemContent}>
                <Text style={styles.listItemLabel}>Email Address</Text>
                <Text style={styles.listItemValue}>{user.email}</Text>
              </View>
            </View>
            
            <View style={styles.divider} />
            
            <View style={styles.listItem}>
              <View style={[styles.iconContainer, { backgroundColor: theme.colors.secondary.light + '20' }]}>
                <MaterialIcons name="badge" size={22} color={theme.colors.secondary.main} />
              </View>
              <View style={styles.listItemContent}>
                <Text style={styles.listItemLabel}>Role</Text>
                <Text style={styles.listItemValue}>{user.role.charAt(0).toUpperCase() + user.role.slice(1)}</Text>
              </View>
            </View>
            
            <View style={styles.divider} />
            
            <View style={styles.listItem}>
              <View style={[styles.iconContainer, { backgroundColor: theme.colors.accent.amber + '20' }]}>
                <MaterialIcons name="fingerprint" size={22} color={theme.colors.accent.amber} />
              </View>
              <View style={styles.listItemContent}>
                <Text style={styles.listItemLabel}>User ID</Text>
                <Text style={styles.listItemValue}>{user.id}</Text>
              </View>
            </View>
          </Card>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <Card style={styles.listCard}>
            <TouchableOpacity style={styles.listItemButton}>
              <View style={[styles.iconContainer, { backgroundColor: theme.colors.slate[200] }]}>
                <MaterialIcons name="lock-outline" size={22} color={theme.colors.slate[600]} />
              </View>
              <Text style={styles.listItemButtonText}>Change Password</Text>
              <MaterialIcons name="chevron-right" size={24} color={theme.colors.slate[400]} />
            </TouchableOpacity>
            
            <View style={styles.divider} />
            
            <TouchableOpacity style={styles.listItemButton}>
              <View style={[styles.iconContainer, { backgroundColor: theme.colors.slate[200] }]}>
                <MaterialIcons name="notifications-none" size={22} color={theme.colors.slate[600]} />
              </View>
              <Text style={styles.listItemButtonText}>Notifications</Text>
              <MaterialIcons name="chevron-right" size={24} color={theme.colors.slate[400]} />
            </TouchableOpacity>
          </Card>
        </View>

        <TouchableOpacity 
          style={styles.logoutButton} 
          onPress={handleLogout}
          activeOpacity={0.8}
        >
          <Feather name="log-out" size={20} color={theme.colors.danger} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
        
        <Text style={styles.versionText}>Version 1.0.0</Text>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.xxl * 2,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
    paddingTop: theme.spacing.md,
  },
  avatarGradient: {
    width: 110,
    height: 110,
    borderRadius: 55,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.lg,
    ...theme.shadows.lg,
    borderWidth: 4,
    borderColor: theme.colors.surface,
  },
  avatarText: {
    fontSize: 42,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  name: {
    ...theme.typography.h2,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
  },
  roleBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: theme.radius.full,
  },
  roleText: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    ...theme.typography.bodySm,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 1,
    paddingLeft: theme.spacing.xs,
  },
  listCard: {
    padding: 0,
    overflow: 'hidden',
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
  },
  listItemButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  listItemContent: {
    flex: 1,
    justifyContent: 'center',
  },
  listItemLabel: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginBottom: 2,
  },
  listItemValue: {
    ...theme.typography.body1,
    color: theme.colors.textPrimary,
  },
  listItemButtonText: {
    ...theme.typography.body1,
    color: theme.colors.textPrimary,
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginLeft: 44 + theme.spacing.md * 2,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.danger + '10',
    padding: theme.spacing.md,
    borderRadius: theme.radius.lg,
    marginTop: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.danger + '30',
  },
  logoutText: {
    ...theme.typography.body1,
    color: theme.colors.danger,
    marginLeft: theme.spacing.sm,
    fontWeight: '700',
  },
  versionText: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: theme.spacing.xl,
    opacity: 0.6,
  },
});
