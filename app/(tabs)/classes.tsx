import React from 'react';
import { StyleSheet, View, Text, ScrollView, SafeAreaView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { theme } from '../../constants/theme';
import { MeshBackground } from '../../components/premium/MeshBackground';
import { GlassView } from '../../components/premium/GlassView';
import { BookOpen, Search, Filter, Plus, ChevronRight } from 'lucide-react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { useData } from '../../hooks/useData';
import { useRouter } from 'expo-router';

export default function ClassesScreen() {
  const { classes, loading } = useData();
  const router = useRouter();

  if (loading) {
    return (
      <View style={styles.container}>
        <MeshBackground />
        <SafeAreaView style={styles.safeArea}>
          <ActivityIndicator size="large" color={theme.colors.primary.main} />
        </SafeAreaView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MeshBackground />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>All Classes</Text>
              <Text style={styles.subtitle}>Manage academic schedules</Text>
            </View>
            <TouchableOpacity style={styles.addButton}>
              <Plus size={24} color="#FFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.searchBar}>
            <GlassView style={styles.searchGlass}>
              <Search size={20} color={theme.colors.slate[400]} />
              <Text style={styles.searchPlaceholder}>Search for a class...</Text>
            </GlassView>
            <TouchableOpacity style={styles.filterBtn}>
              <Filter size={20} color={theme.colors.primary.main} />
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>Global Classes</Text>
          
          <Animated.View entering={FadeInUp.delay(200)}>
            {classes.map((cls, i) => (
              <TouchableOpacity key={cls.id} onPress={() => router.push(`/classes/${cls.id}`)}>
                <GlassView style={styles.classCard}>
                  <View style={styles.classInfo}>
                    <View style={styles.iconContainer}>
                      <BookOpen size={24} color={theme.colors.primary.main} />
                    </View>
                    <View style={styles.textContainer}>
                      <Text style={styles.className}>{cls.name}</Text>
                      <Text style={styles.instructorName}>Year {cls.year}</Text>
                      <View style={styles.statsRow}>
                        <Text style={styles.statText}>Active Session</Text>
                      </View>
                    </View>
                  </View>
                  <ChevronRight size={20} color={theme.colors.slate[300]} />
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
  title: {
    ...theme.typography.h2,
    color: theme.colors.textPrimary,
  },
  subtitle: {
    ...theme.typography.body2,
    color: theme.colors.textSecondary,
  },
  addButton: {
    backgroundColor: theme.colors.primary.main,
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: theme.colors.primary.main,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  searchBar: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  searchGlass: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 50,
    borderRadius: 15,
    marginRight: 12,
  },
  searchPlaceholder: {
    color: theme.colors.slate[400],
    marginLeft: 12,
    ...theme.typography.body2,
  },
  filterBtn: {
    backgroundColor: '#FFF',
    width: 50,
    height: 50,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  sectionTitle: {
    ...theme.typography.h4,
    color: theme.colors.textPrimary,
    marginBottom: 16,
  },
  classCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    marginBottom: 12,
    borderRadius: 20,
  },
  classInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: '#F0F9FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    marginLeft: 16,
  },
  className: {
    ...theme.typography.h4,
    color: theme.colors.slate[900],
  },
  instructorName: {
    ...theme.typography.caption,
    color: theme.colors.slate[500],
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  statText: {
    ...theme.typography.caption,
    color: theme.colors.slate[500],
    fontWeight: '600',
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.slate[300],
    marginHorizontal: 8,
  },
});
