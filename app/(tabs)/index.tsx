import React, { useMemo } from 'react';
import { StyleSheet, View, Text, ScrollView, SafeAreaView, TouchableOpacity, Image, Platform } from 'react-native';
import { theme } from '../../constants/theme';
import { MeshBackground } from '../../components/premium/MeshBackground';
import { GlassView } from '../../components/premium/GlassView';
import { GradientButton } from '../../components/premium/GradientButton';
import { 
  Bell, 
  Calendar, 
  UserCheck, 
  Users, 
  ArrowUpRight, 
  Clock, 
  Plus, 
  Search, 
  Shield, 
  BarChart3, 
  Database,
  QrCode,
  MapPin,
  CheckCircle2,
  AlertCircle
} from 'lucide-react-native';
import Animated, { FadeInUp, FadeInRight, FadeIn, FadeOut } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { useAuth } from '../../hooks/useAuth';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { students, classes, attendance, loading: dataLoading } = useData();
  const role = user?.role || 'dean';

  // Calculate Stats
  const stats = React.useMemo(() => {
    const totalStudents = students.length;
    const totalClasses = classes.length;
    
    // Average Attendance
    const totalPresent = attendance.filter(a => a.status === 'present').length;
    const totalRecords = attendance.length;
    const avgAttendance = totalRecords > 0 ? (totalPresent / totalRecords * 100).toFixed(1) : '0';

    // Role specific
    const staffClassId = (user as any)?.class_id;
    const myClassStudents = students.filter(s => s.class_id === staffClassId).length;
    
    return {
      totalStudents,
      totalClasses,
      avgAttendance,
      myClassStudents,
      activeToday: Math.floor(totalClasses * 0.8) // Mock active classes for today
    };
  }, [students, classes, attendance, user]);

  if (dataLoading) {
    return (
      <View style={styles.container}>
        <MeshBackground />
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: theme.colors.textPrimary }}>Loading data...</Text>
        </View>
      </View>
    );
  }

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const renderTeacherDashboard = () => (
    <>
      {/* Quick Stats Grid */}
      <View style={styles.statsGrid}>
        <Animated.View entering={FadeInUp.delay(300)} style={styles.statCardWrapper}>
          <GlassView style={styles.statCard}>
            <View style={[styles.statIconContainer, { backgroundColor: '#EEF2FF' }]}>
              <UserCheck size={20} color={theme.colors.indigo600} />
            </View>
            <View>
              <Text style={styles.statValue}>{stats.avgAttendance}%</Text>
              <Text style={styles.statLabel}>Avg Attendance</Text>
            </View>
            <View style={styles.trendContainer}>
              <ArrowUpRight size={14} color={theme.colors.success} />
              <Text style={[styles.trendText, { color: theme.colors.success }]}>+2.4%</Text>
            </View>
          </GlassView>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(400)} style={styles.statCardWrapper}>
          <GlassView style={styles.statCard}>
            <View style={[styles.statIconContainer, { backgroundColor: '#FDF2F8' }]}>
              <Users size={20} color={theme.colors.rose600} />
            </View>
            <View>
              <Text style={styles.statValue}>{stats.myClassStudents}</Text>
              <Text style={styles.statLabel}>My Students</Text>
            </View>
            <View style={styles.trendContainer}>
              <Text style={[styles.trendText, { color: theme.colors.textSecondary }]}>Active Now</Text>
            </View>
          </GlassView>
        </Animated.View>
      </View>

      {/* Main Action Banner */}
      <Animated.View entering={FadeInUp.delay(500)} style={styles.mainActionWrapper}>
        <GlassView style={styles.mainActionBanner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>Take Attendance</Text>
            <Text style={styles.bannerSubtitle}>Start check-in for your next class</Text>
            <TouchableOpacity 
              style={styles.bannerMainBtn}
              onPress={() => router.push('/scan')}
            >
              <Text style={styles.bannerMainBtnText}>Begin Now</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.bannerIconBg}>
            <UserCheck size={80} color="rgba(255,255,255,0.2)" />
          </View>
        </GlassView>
      </Animated.View>

      {/* Section: Today's Schedule */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Today&apos;s Schedule</Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)/manage')}>
          <Text style={styles.seeAllText}>View All</Text>
        </TouchableOpacity>
      </View>

      <Animated.View entering={FadeInRight.delay(600)}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalScroll}
        >
          {[
            { time: '09:00', duration: '1h 30m', subject: 'Advanced Math', room: 'L3-A', theme: '#818CF8' },
            { time: '11:30', duration: '1h 00m', subject: 'Architecture', room: 'Lab 2', theme: '#C084FC' },
            { time: '02:00', duration: '2h 00m', subject: 'Data Science', room: 'Online', theme: '#60A5FA' },
          ].map((item, index) => (
            <GlassView key={index} style={styles.smallScheduleCard}>
              <View style={[styles.scheduleThemeLine, { backgroundColor: item.theme }]} />
              <View style={styles.scheduleCardContent}>
                <View style={styles.scheduleHeader}>
                  <Text style={styles.scheduleTime}>{item.time}</Text>
                  <Text style={styles.scheduleDuration}>{item.duration}</Text>
                </View>
                <Text style={styles.scheduleSubject}>{item.subject}</Text>
                <View style={styles.scheduleDetailBadge}>
                  <Text style={[styles.scheduleDetailText, { color: item.theme }]}>{item.room}</Text>
                </View>
              </View>
            </GlassView>
          ))}
        </ScrollView>
      </Animated.View>

      {/* Section: Critical Alerts */}
      <View style={[styles.sectionHeader, { marginTop: 32 }]}>
        <Text style={styles.sectionTitle}>Critical Alerts</Text>
        <View style={styles.alertBadge}>
          <Text style={styles.alertBadgeText}>2 Priority</Text>
        </View>
      </View>

      <Animated.View entering={FadeInUp.delay(700)}>
        {[
          { type: 'warning', title: 'Low Attendance Alert', desc: '5 students dropped below 75%', date: 'Just now' },
          { type: 'info', title: 'Schedule Update', desc: 'Room L3-A is now online', date: '1h ago' },
        ].map((alert, i) => (
          <GlassView key={i} style={styles.alertCard}>
            <View style={[styles.alertIcon, { backgroundColor: alert.type === 'warning' ? '#FEF3C7' : '#E0F2FE' }]}>
              <Clock size={18} color={alert.type === 'warning' ? '#D97706' : '#0284C7'} />
            </View>
            <View style={styles.alertTextContent}>
              <Text style={styles.alertTitle}>{alert.title}</Text>
              <Text style={styles.alertDesc}>{alert.desc}</Text>
            </View>
            <Text style={styles.alertDate}>{alert.date}</Text>
          </GlassView>
        ))}
      </Animated.View>
    </>
  );

  const renderAdminDashboard = () => (
    <>
      {/* Admin Overview Cards */}
      <View style={styles.statsGrid}>
        <Animated.View entering={FadeInUp.delay(300)} style={styles.statCardWrapper}>
          <GlassView style={styles.statCard}>
            <View style={[styles.statIconContainer, { backgroundColor: '#F0FDF4' }]}>
              <Shield size={20} color={theme.colors.success} />
            </View>
            <View>
              <Text style={styles.statValue}>{stats.totalClasses}</Text>
              <Text style={styles.statLabel}>Total Classes</Text>
            </View>
            <View style={styles.trendContainer}>
              <ArrowUpRight size={14} color={theme.colors.success} />
              <Text style={[styles.trendText, { color: theme.colors.success }]}>Active</Text>
            </View>
          </GlassView>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(400)} style={styles.statCardWrapper}>
          <GlassView style={styles.statCard}>
            <View style={[styles.statIconContainer, { backgroundColor: '#FEF2F2' }]}>
              <BarChart3 size={20} color={theme.colors.rose600} />
            </View>
            <View>
              <Text style={stats.totalStudents > 999 ? { fontSize: 20 } : styles.statValue}>{stats.totalStudents}</Text>
              <Text style={styles.statLabel}>Total Students</Text>
            </View>
            <View style={styles.trendContainer}>
              <Text style={[styles.trendText, { color: theme.colors.textSecondary }]}>{stats.avgAttendance}% Avg</Text>
            </View>
          </GlassView>
        </Animated.View>
      </View>

      {/* Admin Quick Actions */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>System Management</Text>
      </View>
      <View style={styles.quickActionsGrid}>
        {[
          { label: 'System Logs', icon: Database, color: '#818CF8', path: '/(tabs)/reports' },
          { label: 'User Roles', icon: Users, color: '#C084FC', path: '/(tabs)/manage' },
          { label: 'API Status', icon: BarChart3, color: '#34D399', path: '/(tabs)/reports' },
          { label: 'Settings', icon: Shield, color: '#F472B6', path: '/profile' },
        ].map((item, i) => (
          <Animated.View key={i} entering={FadeInUp.delay(500 + i * 100)} style={styles.quickActionItem}>
            <TouchableOpacity onPress={() => router.push(item.path as any)}>
              <GlassView style={styles.quickActionGlass}>
                <View style={[styles.quickActionIcon, { backgroundColor: `${item.color}20` }]}>
                  <item.icon size={24} color={item.color} />
                </View>
                <Text style={styles.quickActionLabel}>{item.label}</Text>
              </GlassView>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </View>

      {/* Recent System Activity */}
      <View style={[styles.sectionHeader, { marginTop: 32 }]}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>Logs</Text>
        </TouchableOpacity>
      </View>
      <Animated.View entering={FadeInUp.delay(800)}>
        {[
          { icon: Shield, title: 'Security Audit', desc: 'System scan completed successfully', time: '10m ago' },
          { icon: Plus, title: 'New Teacher', desc: 'Sarah Jenkins registered for Science Dept', time: '2h ago' },
          { icon: Database, title: 'Backup Success', desc: 'Daily database backup complete', time: '5h ago' },
        ].map((log, i) => (
          <GlassView key={i} style={styles.activityCard}>
            <View style={styles.activityIconContainer}>
              <log.icon size={18} color={theme.colors.indigo600} />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>{log.title}</Text>
              <Text style={styles.activityDesc}>{log.desc}</Text>
            </View>
            <Text style={styles.activityTime}>{log.time}</Text>
          </GlassView>
        ))}
      </Animated.View>
    </>
  );

  const renderUserDashboard = () => (
    <>
      {/* Student Stats */}
      <View style={styles.statsGrid}>
        <Animated.View entering={FadeInUp.delay(300)} style={styles.statCardWrapper}>
          <GlassView style={styles.statCard}>
            <View style={[styles.statIconContainer, { backgroundColor: '#F0F9FF' }]}>
              <BarChart3 size={20} color={theme.colors.indigo600} />
            </View>
            <View>
              <Text style={styles.statValue}>88%</Text>
              <Text style={styles.statLabel}>My Attendance</Text>
            </View>
            <View style={styles.trendContainer}>
              <Text style={[styles.trendText, { color: theme.colors.success }]}>Good Standing</Text>
            </View>
          </GlassView>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(400)} style={styles.statCardWrapper}>
          <GlassView style={styles.statCard}>
            <View style={[styles.statIconContainer, { backgroundColor: '#FDF2F8' }]}>
              <CheckCircle2 size={20} color={theme.colors.rose600} />
            </View>
            <View>
              <Text style={styles.statValue}>42/48</Text>
              <Text style={styles.statLabel}>Classes Attended</Text>
            </View>
            <View style={styles.trendContainer}>
              <Text style={[styles.trendText, { color: theme.colors.textSecondary }]}>This Month</Text>
            </View>
          </GlassView>
        </Animated.View>
      </View>

      {/* Student QR Action */}
      <Animated.View entering={FadeInUp.delay(500)} style={styles.mainActionWrapper}>
        <GlassView style={[styles.mainActionBanner, { backgroundColor: theme.colors.rose600 }]}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>Check-in Now</Text>
            <Text style={styles.bannerSubtitle}>Next: Advanced Math at 09:00 AM</Text>
            <TouchableOpacity 
              style={styles.bannerMainBtn}
              onPress={() => router.push('/scan')}
            >
              <View style={styles.btnContentWithIcon}>
                <QrCode size={18} color={theme.colors.rose600} style={{ marginRight: 8 }} />
                <Text style={[styles.bannerMainBtnText, { color: theme.colors.rose600 }]}>Show QR Code</Text>
              </View>
            </TouchableOpacity>
          </View>
          <View style={styles.bannerIconBg}>
            <QrCode size={80} color="rgba(255,255,255,0.2)" />
          </View>
        </GlassView>
      </Animated.View>

      {/* My Schedule Preview */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>My Classes</Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)/manage')}>
          <Text style={styles.seeAllText}>Schedule</Text>
        </TouchableOpacity>
      </View>

      <Animated.View entering={FadeInUp.delay(600)}>
        {[
          { time: '09:00', subject: 'Advanced Math', prof: 'Dr. Smith', room: 'L3-A', status: 'current' },
          { time: '11:00', subject: 'Physics I', prof: 'Prof. Garcia', room: 'Room 102', status: 'upcoming' },
          { time: '02:00', subject: 'History 101', prof: 'Dr. Lee', room: 'Library', status: 'upcoming' },
        ].map((item, i) => (
          <GlassView key={i} style={styles.studentClassCard}>
            <View style={styles.classTimeContainer}>
              <Text style={styles.classTimeText}>{item.time}</Text>
              <View style={[styles.statusDot, { backgroundColor: item.status === 'current' ? theme.colors.success : '#CBD5E1' }]} />
            </View>
            <View style={styles.classInfoContainer}>
              <Text style={styles.classSubjectText}>{item.subject}</Text>
              <Text style={styles.classProfText}>{item.prof} • {item.room}</Text>
            </View>
            {item.status === 'current' && (
              <View style={styles.liveBadge}>
                <Text style={styles.liveBadgeText}>LIVE</Text>
              </View>
            )}
          </GlassView>
        ))}
      </Animated.View>
    </>
  );

  return (
    <View style={styles.container}>
      <MeshBackground />
      
      <SafeAreaView style={styles.safeArea}>
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Top Bar */}
          <Animated.View entering={FadeIn.delay(100)} style={styles.topBar}>
            <View style={styles.searchContainer}>
              <GlassView style={styles.searchGlass} borderRadius="full">
                <Search size={18} color={theme.colors.textSecondary} style={{ marginRight: 8 }} />
                <Text style={styles.searchPlaceholder}>Search anything...</Text>
              </GlassView>
            </View>
            <TouchableOpacity 
              style={styles.profileCircle}
              onPress={() => router.push('/profile')}
            >
              <Image 
                source={{ uri: user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop' }} 
                style={styles.avatar} 
              />
              <View style={styles.onlineBadge} />
            </TouchableOpacity>
          </Animated.View>

          {/* Header */}
          <Animated.View entering={FadeInUp.delay(200)} style={styles.header}>
            <View>
              <Text style={styles.dateText}>{currentDate}</Text>
              <Text style={styles.welcomeText}>
                Hello, <Text style={[styles.userName, { color: role === 'office_admin' ? theme.colors.rose600 : theme.colors.indigo600 }]}>{user?.name?.split(' ')[0] || 'Member'}</Text> 👋
              </Text>
              <View style={styles.roleBadge}>
                <Text style={styles.roleBadgeText}>{role.replace('_', ' ').toUpperCase()}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.notificationButton}>
              <GlassView style={styles.iconBadge} borderRadius="full">
                <Bell size={22} color={role === 'admin' ? theme.colors.rose600 : theme.colors.indigo600} />
                <View style={styles.notifDot} />
              </GlassView>
            </TouchableOpacity>
          </Animated.View>

          {/* Role-Based Content */}
          {role === 'admin' && renderAdminDashboard()}
          {role === 'teacher' && renderTeacherDashboard()}
          {role === 'user' && renderUserDashboard()}

          <View style={{ height: 100 }} />
        </ScrollView>
      </SafeAreaView>

      {/* Floating Action Button (Only for Teacher/Admin) */}
      {(role === 'teacher' || role === 'admin') && (
        <Animated.View entering={FadeInUp.delay(1000)} style={styles.fab}>
          <TouchableOpacity 
            style={[styles.fabButton, { backgroundColor: role === 'admin' ? theme.colors.rose600 : theme.colors.indigo600 }]}
            onPress={() => router.push('/(tabs)/manage')}
          >
            <Plus size={32} color="#FFF" />
          </TouchableOpacity>
        </Animated.View>
      )}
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
    paddingTop: Platform.OS === 'android' ? 40 : theme.spacing.lg,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  searchContainer: {
    flex: 1,
    marginRight: 16,
  },
  searchGlass: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 44,
  },
  searchPlaceholder: {
    ...theme.typography.body2,
    color: theme.colors.textSecondary,
    opacity: 0.7,
  },
  profileCircle: {
    position: 'relative',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#FFF',
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.xl,
  },
  dateText: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  welcomeText: {
    ...theme.typography.h1,
    fontSize: 28,
    color: theme.colors.textPrimary,
  },
  userName: {
    color: theme.colors.indigo600,
  },
  roleBadge: {
    backgroundColor: 'rgba(0,0,0,0.05)',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginTop: 4,
  },
  roleBadgeText: {
    ...theme.typography.tiny,
    fontWeight: '700',
    color: theme.colors.textSecondary,
    fontSize: 10,
  },
  notificationButton: {
    width: 48,
    height: 48,
  },
  iconBadge: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notifDot: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.colors.rose500,
    borderWidth: 2,
    borderColor: '#FFF',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.xl,
  },
  statCardWrapper: {
    width: '48%',
  },
  statCard: {
    padding: theme.spacing.md,
    minHeight: 140,
    justifyContent: 'space-between',
  },
  statIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statValue: {
    ...theme.typography.h2,
    fontSize: 22,
    color: theme.colors.textPrimary,
  },
  statLabel: {
    ...theme.typography.tiny,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendText: {
    ...theme.typography.tiny,
    fontWeight: '700',
    marginLeft: 4,
  },
  mainActionWrapper: {
    marginBottom: 32,
  },
  mainActionBanner: {
    backgroundColor: theme.colors.indigo600,
    padding: theme.spacing.xl,
    overflow: 'hidden',
  },
  bannerContent: {
    zIndex: 1,
  },
  bannerTitle: {
    ...theme.typography.h2,
    color: '#FFF',
  },
  bannerSubtitle: {
    ...theme.typography.body2,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
    marginBottom: 20,
  },
  bannerMainBtn: {
    backgroundColor: '#FFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  bannerMainBtnText: {
    ...theme.typography.body2,
    fontWeight: '700',
    color: theme.colors.indigo600,
  },
  btnContentWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bannerIconBg: {
    position: 'absolute',
    right: -20,
    bottom: -20,
    opacity: 0.5,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    ...theme.typography.h2,
    fontSize: 20,
    color: theme.colors.textPrimary,
  },
  seeAllText: {
    ...theme.typography.body2,
    color: theme.colors.indigo600,
    fontWeight: '600',
  },
  horizontalScroll: {
    paddingRight: theme.spacing.lg,
  },
  smallScheduleCard: {
    width: 220,
    marginRight: theme.spacing.md,
    flexDirection: 'row',
    overflow: 'hidden',
    padding: 0,
  },
  scheduleThemeLine: {
    width: 4,
    height: '100%',
  },
  scheduleCardContent: {
    flex: 1,
    padding: theme.spacing.md,
  },
  scheduleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scheduleTime: {
    ...theme.typography.h3,
    fontSize: 16,
    color: theme.colors.textPrimary,
  },
  scheduleDuration: {
    ...theme.typography.tiny,
    color: theme.colors.textSecondary,
    backgroundColor: 'rgba(0,0,0,0.03)',
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 4,
  },
  scheduleSubject: {
    ...theme.typography.body2,
    fontWeight: '600',
    color: theme.colors.textPrimary,
    marginTop: 6,
    marginBottom: 8,
  },
  scheduleDetailBadge: {
    backgroundColor: 'rgba(255,255,255,0.5)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  scheduleDetailText: {
    ...theme.typography.tiny,
    fontWeight: '700',
  },
  alertBadge: {
    backgroundColor: theme.colors.rose100,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  alertBadgeText: {
    ...theme.typography.tiny,
    color: theme.colors.rose600,
    fontWeight: '700',
  },
  alertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  alertIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  alertTextContent: {
    flex: 1,
  },
  alertTitle: {
    ...theme.typography.body1,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  alertDesc: {
    ...theme.typography.tiny,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  alertDate: {
    ...theme.typography.tiny,
    opacity: 0.5,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionItem: {
    width: '48%',
    marginBottom: 16,
  },
  quickActionGlass: {
    padding: theme.spacing.lg,
    alignItems: 'center',
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  quickActionLabel: {
    ...theme.typography.body2,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  activityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  activityIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    ...theme.typography.body2,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  activityDesc: {
    ...theme.typography.tiny,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  activityTime: {
    ...theme.typography.tiny,
    opacity: 0.4,
  },
  studentClassCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  classTimeContainer: {
    alignItems: 'center',
    marginRight: 16,
    width: 50,
  },
  classTimeText: {
    ...theme.typography.h3,
    fontSize: 14,
    color: theme.colors.textPrimary,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 4,
  },
  classInfoContainer: {
    flex: 1,
  },
  classSubjectText: {
    ...theme.typography.body1,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  classProfText: {
    ...theme.typography.tiny,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  liveBadge: {
    backgroundColor: theme.colors.rose500,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  liveBadgeText: {
    ...theme.typography.tiny,
    color: '#FFF',
    fontWeight: '800',
    fontSize: 9,
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 24,
    shadowColor: theme.colors.indigo600,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  fabButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: theme.colors.indigo600,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
