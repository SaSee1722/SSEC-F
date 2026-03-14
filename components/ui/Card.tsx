import React, { ReactNode } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { theme } from '@/constants/theme';

interface CardProps {
  children: ReactNode;
  onPress?: () => void;
  style?: any;
}

export const Card: React.FC<CardProps> = ({ children, onPress, style }) => {
  const Container = onPress ? Pressable : View;
  
  return (
    <Container
      onPress={onPress}
      style={({ pressed }: any) => [
        styles.card,
        style,
        onPress && pressed && styles.pressed,
      ]}
    >
      {children}
    </Container>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    ...theme.shadows.md,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
});
