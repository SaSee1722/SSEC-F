import React, { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import { storage } from '@/services/storage';
import { theme } from '@/constants/theme';

export default function Index() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      // Initialize data if needed
      await storage.initializeData();
      
      // Short delay for splash feel
      setTimeout(() => {
        if (user) {
          router.replace('/(tabs)');
        } else {
          router.replace('/login');
        }
      }, 500);
    };

    checkAuth();
  }, [user]);

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.background.primary }}>
      <ActivityIndicator size="large" color={theme.colors.primary.main} />
    </View>
  );
}
