import React from 'react';
import { StyleSheet, View, Text, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { theme } from '../../constants/theme';
import { MeshBackground } from '../../components/premium/MeshBackground';
import { GlassView } from '../../components/premium/GlassView';
import { BarChart3, TrendingUp, Download, PieChart, FileText } from 'lucide-react-native';
import Animated, { FadeInUp, FadeInRight } from 'react-native-reanimated';

export default function ReportsScreen() {
  return (
    <View style={styles.container}>
      <MeshBackground />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Analytics</Text>
              <Text style={styles.subtitle}>Department Performance Report</Text>
            </View>
            <TouchableOpacity style={styles.downloadButton}>
              <Download size={22} color={theme.colors.primary.main} />
            </TouchableOpacity>
          </View>

          {/* Stats Bar */}
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            style={styles.statsScroll}
            contentContainerStyle={styles.statsScrollContent}
          >
            {[
              { label: 'Avg Attendance', value: '88.4%', trend: '+2.1%', up: true },
              { label: 'Low Performers', value: '12', trend: '-3', up: false },
              { label: 'Classes Held', value: '156', trend: '+12', up: true },
            ].map((stat, i) => (
              <GlassView key={i} style={styles.statChip}>
                <Text style={styles.statLabel}>{stat.label}</Text>
                <Text style={styles.statValue}>{stat.value}</Text>
                <View style={styles.trendRow}>
                  <TrendingUp size={12} color={stat.up ? '#10B981' : '#EF4444'} />
                  <Text style={[styles.trendText, { color: stat.up ? '#10B981' : '#EF4444' }]}>{stat.trend}</Text>
                </View>
              </GlassView>
            ))}
          </ScrollView>

          <Text style={styles.sectionTitle}>Key Insights</Text>
          
          <Animated.View entering={FadeInUp.delay(300)}>
            <GlassView style={styles.mainReportCard}>
              <View style={styles.reportHeader}>
                <PieChart size={24} color={theme.colors.primary.main} />
                <Text style={styles.reportTitle}>Attendance Distribution</Text>
              </View>
              <View style={styles.dummyChart}>
                <View style={[styles.bar, { height: '30%', backgroundColor: '#E0F2FE' }]} />
                <View style={[styles.bar, { height: '50%', backgroundColor: '#BAE6FD' }]} />
                <View style={[styles.bar, { height: '80%', backgroundColor: theme.colors.primary.main }]} />
                <View style={[styles.bar, { height: '60%', backgroundColor: '#7DD3FC' }]} />
                <View style={[styles.bar, { height: '40%', backgroundColor: '#E0F2FE' }]} />
              </View>
              <Text style={styles.chartDesc}>Attendance has increased by 15% across all STEM departments this month.</Text>
            </GlassView>
          </Animated.View>

          <Text style={styles.sectionTitle}>Available Reports</Text>
          
          {[
            { name: 'Monthly Attendance Summary', date: 'Oct 2023', size: '2.4 MB' },
            { name: 'Faculty Performance Review', date: 'Q3 2023', size: '1.2 MB' },
            { name: 'Student Leave Analytics', date: 'Sep 2023', size: '0.8 MB' },
          ].map((report, i) => (
            <TouchableOpacity key={i}>
              <GlassView style={styles.reportListItem}>
                <View style={styles.reportIcon}>
                  <FileText size={20} color={theme.colors.slate[500]} />
                </View>
                <View style={styles.reportInfo}>
                  <Text style={styles.reportName}>{report.name}</Text>
                  <Text style={styles.reportMeta}>{report.date} • {report.size}</Text>
                </View>
                <Download size={18} color={theme.colors.slate[400]} />
              </GlassView>
            </TouchableOpacity>
          ))}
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
  title: {
    ...theme.typography.h2,
    color: theme.colors.textPrimary,
  },
  subtitle: {
    ...theme.typography.body2,
    color: theme.colors.textSecondary,
  },
  downloadButton: {
    backgroundColor: '#FFF',
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statsScroll: {
    marginBottom: 32,
    marginHorizontal: -theme.spacing.lg,
  },
  statsScrollContent: {
    paddingHorizontal: theme.spacing.lg,
  },
  statChip: {
    width: 140,
    padding: 16,
    borderRadius: 20,
    marginRight: 12,
  },
  statLabel: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginBottom: 4,
  },
  statValue: {
    ...theme.typography.h3,
    color: theme.colors.textPrimary,
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  trendText: {
    ...theme.typography.caption,
    marginLeft: 4,
    fontWeight: '700',
  },
  sectionTitle: {
    ...theme.typography.h4,
    color: theme.colors.textPrimary,
    marginBottom: 16,
  },
  mainReportCard: {
    padding: 20,
    marginBottom: 32,
    borderRadius: 24,
  },
  reportHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  reportTitle: {
    ...theme.typography.subtitle1,
    color: theme.colors.textPrimary,
    marginLeft: 12,
  },
  dummyChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 120,
    marginBottom: 16,
    paddingHorizontal: 10,
  },
  bar: {
    width: '15%',
    borderRadius: 6,
  },
  chartDesc: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    lineHeight: 18,
  },
  reportListItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
    borderRadius: 16,
  },
  reportIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  reportInfo: {
    flex: 1,
    marginLeft: 16,
  },
  reportName: {
    ...theme.typography.subtitle2,
    color: theme.colors.textPrimary,
  },
  reportMeta: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
});
