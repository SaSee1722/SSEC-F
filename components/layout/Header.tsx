import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { theme } from '@/constants/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LinearGradient } from 'expo-linear-gradient';

interface HeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: {
    icon: keyof typeof MaterialIcons.glyphMap;
    onPress: () => void;
  };
  variant?: 'surface' | 'primary' | 'transparent';
}

export const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  showBack,
  onBack,
  rightAction,
  variant = 'surface',
}) => {
  const insets = useSafeAreaInsets();
  
  const isPrimary = variant === 'primary';
  const isTransparent = variant === 'transparent';

  const iconColor = isPrimary ? theme.colors.surface : theme.colors.text.primary;
  const titleColor = isPrimary ? theme.colors.surface : theme.colors.text.primary;
  const subtitleColor = isPrimary ? 'rgba(255,255,255,0.7)' : theme.colors.text.secondary;

  const renderContent = () => (
    <View style={styles.content}>
      {showBack && (
        <Pressable 
          onPress={onBack} 
          style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
        >
          <MaterialIcons name="arrow-back" size={24} color={iconColor} />
        </Pressable>
      )}
      
      <View style={styles.titleContainer}>
        <Text style={[styles.title, { color: titleColor }]}>{title}</Text>
        {subtitle && <Text style={[styles.subtitle, { color: subtitleColor }]}>{subtitle}</Text>}
      </View>
      
      {rightAction && (
        <Pressable 
          onPress={rightAction.onPress} 
          style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
        >
          <MaterialIcons name={rightAction.icon} size={24} color={iconColor} />
        </Pressable>
      )}
    </View>
  );

  if (isPrimary) {
    return (
      <LinearGradient
        colors={theme.gradients.primary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.container, { paddingTop: insets.top + 8 }]}
      >
        {renderContent()}
      </LinearGradient>
    );
  }

  return (
    <View 
      style={[
        styles.container, 
        { paddingTop: insets.top + 8 },
        !isTransparent && styles.surfaceContainer,
        isTransparent && styles.transparentContainer
      ]}
    >
      {renderContent()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingBottom: theme.spacing.md,
  },
  surfaceContainer: {
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    ...theme.shadows.sm,
  },
  transparentContainer: {
    backgroundColor: 'transparent',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
  },
  backButton: {
    marginRight: theme.spacing.sm,
    padding: 8,
    borderRadius: theme.borderRadius.md,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    ...theme.typography.h3,
    letterSpacing: -0.5,
  },
  subtitle: {
    ...theme.typography.bodySm,
    marginTop: 0,
  },
  actionButton: {
    padding: 8,
    borderRadius: theme.borderRadius.md,
  },
  pressed: {
    opacity: 0.7,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
});
