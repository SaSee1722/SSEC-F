import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Card } from './Card';
import { theme } from '@/constants/theme';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: keyof typeof MaterialIcons.glyphMap;
  color: string;
  subtitle?: string;
  onPress?: () => void;
  trend?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  color,
  subtitle,
  onPress,
  trend,
}) => {
  return (
    <Card onPress={onPress} style={styles.card}>
      <View style={[styles.iconContainer, { backgroundColor: `${color}15` }]}>
        <MaterialIcons name={icon} size={24} color={color} />
      </View>
      
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {trend && (
          <View style={styles.trendRow}>
             <MaterialIcons name="trending-up" size={12} color={theme.colors.feedback.success} /> 
             <Text style={styles.trendText}>{trend}</Text>
          </View>
        )}
      </View>

      <Text style={styles.value}>{value}</Text>
      
      {subtitle && (
        <View style={styles.subtitleRow}>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: theme.spacing.lg,
    borderRadius: theme.radius.xl,
    minHeight: 140,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.md,
  },
  title: {
    ...theme.typography.caption,
    color: theme.colors.text.secondary,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  value: {
    ...theme.typography.h2,
    color: theme.colors.text.primary,
    fontWeight: '800',
  },
  subtitleRow: {
    marginTop: theme.spacing.xs,
    paddingTop: theme.spacing.xs,
    borderTopWidth: 1,
    borderTopColor: theme.colors.slate[100],
  },
  subtitle: {
    ...theme.typography.tiny,
    color: theme.colors.text.muted,
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${theme.colors.feedback.success}10`,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  trendText: {
    ...theme.typography.tiny,
    color: theme.colors.feedback.success,
    marginLeft: 2,
    fontWeight: '700',
  },
});
