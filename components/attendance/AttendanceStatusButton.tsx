import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { theme } from '@/constants/theme';

interface AttendanceStatusButtonProps {
  status: 'present' | 'absent' | 'onDuty';
  selected: boolean;
  onPress: () => void;
}

const statusConfig = {
  present: {
    label: 'P',
    fullLabel: 'Present',
    icon: 'check' as keyof typeof MaterialIcons.glyphMap,
    color: theme.colors.attendance.present,
  },
  absent: {
    label: 'A',
    fullLabel: 'Absent',
    icon: 'close' as keyof typeof MaterialIcons.glyphMap,
    color: theme.colors.attendance.absent,
  },
  onDuty: {
    label: 'O',
    fullLabel: 'O.D',
    icon: 'star' as keyof typeof MaterialIcons.glyphMap,
    color: theme.colors.attendance.onDuty,
  },
};

export const AttendanceStatusButton: React.FC<AttendanceStatusButtonProps> = ({
  status,
  selected,
  onPress,
}) => {
  const config = statusConfig[status];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { borderColor: selected ? config.color : theme.colors.slate[200] },
        selected && { backgroundColor: config.color },
        pressed && styles.pressed,
      ]}
    >
      <MaterialIcons
        name={config.icon}
        size={16}
        color={selected ? '#FFFFFF' : config.color}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    backgroundColor: theme.colors.surface,
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.9 }],
  },
});
