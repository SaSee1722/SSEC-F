import React from 'react';
import { StyleSheet, ViewProps, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { theme } from '../../constants/theme';

interface GlassViewProps extends ViewProps {
  intensity?: number;
  tint?: 'light' | 'dark' | 'default';
  borderRadius?: keyof typeof theme.borderRadius;
}

export const GlassView: React.FC<GlassViewProps> = ({
  children,
  style,
  intensity = 60,
  tint = 'light',
  borderRadius = 'lg',
  ...props
}) => {
  return (
    <BlurView
      intensity={intensity}
      tint={tint}
      style={[
        styles.glass,
        { borderRadius: theme.borderRadius[borderRadius] },
        style as ViewStyle,
      ]}
      {...props}
    >
      {children}
    </BlurView>
  );
};

const styles = StyleSheet.create({
  glass: {
    backgroundColor: theme.colors.glass.background,
    borderWidth: 1,
    borderColor: theme.colors.glass.border,
    overflow: 'hidden',
    shadowColor: theme.colors.glass.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
  },
});
