import React from 'react';
import { StyleSheet, View, Text, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { theme } from '../../constants/theme';
import { MeshBackground } from '../../components/premium/MeshBackground';
import { GlassView } from '../../components/premium/GlassView';
import { Settings, Users, BookOpen, Shield, Bell, ArrowRight } from 'lucide-react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

export default function ManageScreen() {
  return (
    <View style={styles.container}>
      <MeshBackground />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <View>
              <Text style={styles.welcomeText}>System Management</Text>
              <Text style={styles.dateText}>Admin Control Panel</Text>
            </View>
            <TouchableOpacity style={styles.iconButton}>
              <Settings size={24} color={theme.colors.textPrimary} />
            </TouchableOpacity>
          </View>

          <Animated.View entering={FadeInUp.delay(200)}>
            <GlassView style={styles.heroCard}>
              <View style={styles.heroContent}>
                <Shield size={40} color={theme.colors.primary.main} />
                <Text style={styles.heroTitle}>Administrative Controls</Text>
                <Text style={styles.heroSubtitle}>Manage users, roles, and system-wide configurations</Text>
              </View>
            </GlassView>
          </Animated.View>

          <View style={styles.grid}>
            {[
              { title: 'User Access', icon: Users, count: '124 Active', color: '#6366F1' },
              { title: 'Academics', icon: BookOpen, count: '42 Programs', color: '#EC4899' },
              { title: 'Notifications', icon: Bell, count: '12 Pending', color: '#F59E0B' },
            ].map((item, i) => (
              <TouchableOpacity key={i} style={styles.gridItem}>
                <GlassView style={styles.card}>
                  <View style={[styles.iconBg, { backgroundColor: item.color + '20' }]}>
                    <item.icon size={22} color={item.color} />
                  </View>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardCount}>{item.count}</Text>
                </GlassView>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <Animated.View entering={FadeInUp.delay(400)}>
            {[
              { label: 'Register New Student', desc: 'Add student to system' },
              { label: 'Create New Class', desc: 'Set up term schedule' },
              { label: 'System Logs', desc: 'View audit trails' },
            ].map((action, i) => (
              <TouchableOpacity key={i}>
                <GlassView style={styles.actionCard}>
                  <View>
                    <Text style={styles.actionLabel}>{action.label}</Text>
                    <Text style={styles.actionDesc}>{action.desc}</Text>
                  </View>
                  <ArrowRight size={20} color={theme.colors.slate[400]} />
                </GlassView>
              </TouchableOpacity>
            ))}
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    padding: theme.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  welcomeText: {
    ...theme.typography.h2,
    color: theme.colors.textPrimary,
  },
  dateText: {
    ...theme.typography.body2,
    color: theme.colors.textSecondary,
  },
  iconButton: {
    backgroundColor: '#FFF',
    padding: 10,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  heroCard: {
    padding: 24,
    marginBottom: 24,
    alignItems: 'center',
    borderRadius: 24,
  },
  heroContent: {
    alignItems: 'center',
  },
  heroTitle: {
    ...theme.typography.h3,
    marginTop: 16,
    color: theme.colors.textPrimary,
  },
  heroSubtitle: {
    ...theme.typography.body2,
    textAlign: 'center',
    color: theme.colors.textSecondary,
    marginTop: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  gridItem: {
    width: '48%',
    marginBottom: 16,
  },
  card: {
    padding: 16,
    borderRadius: 20,
  },
  iconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    ...theme.typography.subtitle2,
    color: theme.colors.textPrimary,
  },
  cardCount: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginTop: 4,
  },
  sectionTitle: {
    ...theme.typography.h4,
    color: theme.colors.textPrimary,
    marginBottom: 16,
  },
  actionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
    borderRadius: 16,
  },
  actionLabel: {
    ...theme.typography.subtitle1,
    color: theme.colors.textPrimary,
  },
  actionDesc: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
});
