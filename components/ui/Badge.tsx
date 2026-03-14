import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { theme } from '@/constants/theme';

interface BadgeProps {
  label: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({ label, type = 'info', style }) => {
  const getBadgeColors = () => {
    switch (type) {
      case 'success':
        return { bg: '#ECFDF5', text: '#059669' };
      case 'error':
        return { bg: '#FEF2F2', text: '#DC2626' };
      case 'warning':
        return { bg: '#FFFBEB', text: '#D97706' };
      case 'info':
      default:
        return { bg: theme.colors.primary.main + '10', text: theme.colors.primary.main };
    }
  };

  const colors = getBadgeColors();

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }, style]}>
      <Text style={[styles.text, { color: colors.text }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 99,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
});
