import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, Image, Alert } from 'react-native';
import { theme } from '@/constants/theme';
import { MeshBackground } from '@/components/premium/MeshBackground';
import { GlassView } from '@/components/premium/GlassView';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Mail, Lock, ArrowRight } from 'lucide-react-native';

export default function LoginScreen() {
  const [email, setEmail] = useState('admin@college.edu');
  const [password, setPassword] = useState('password');
  const { login, loading, error } = useAuth();
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }
    
    const success = await login(email, password);
    if (success) {
      router.replace('/(tabs)');
    } else if (error) {
      Alert.alert('Login Failed', error);
    }
  };

  return (
    <View style={styles.container}>
      <MeshBackground />
      
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <View style={styles.content}>
            <Animated.View entering={FadeInDown.delay(200)} style={styles.logoContainer}>
              <GlassView style={styles.logoGlass} borderRadius="full">
                <Image 
                  source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2641/2641409.png' }}
                  style={styles.logoImage}
                />
              </GlassView>
              <Text style={styles.appName}>Smart Attendance</Text>
              <Text style={styles.appTagline}>Admin Portal</Text>
            </Animated.View>

            <Animated.View entering={FadeInUp.delay(400)} style={styles.formContainer}>
              <GlassView style={styles.formGlass}>
                <Text style={styles.loginTitle}>Welcome Back</Text>
                
                <View style={styles.inputWrapper}>
                  <Mail size={20} color={theme.colors.textSecondary} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Email Address"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    placeholderTextColor={theme.colors.textSecondary}
                  />
                </View>

                <View style={styles.inputWrapper}>
                  <Lock size={20} color={theme.colors.textSecondary} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    placeholderTextColor={theme.colors.textSecondary}
                  />
                </View>

                <TouchableOpacity 
                  style={styles.forgotBtn}
                  onPress={() => {}}
                >
                  <Text style={styles.forgotText}>Forgot Password?</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[styles.loginBtn, loading && styles.loginBtnDisabled]}
                  onPress={handleLogin}
                  disabled={loading}
                >
                  <Text style={styles.loginBtnText}>
                    {loading ? 'Entering...' : 'Login'}
                  </Text>
                  {!loading && <ArrowRight size={20} color="#FFF" style={{ marginLeft: 8 }} />}
                </TouchableOpacity>
              </GlassView>
            </Animated.View>

            <Animated.View entering={FadeInUp.delay(600)} style={styles.footer}>
              <Text style={styles.footerText}>Don&apos;t have an account? </Text>
              <TouchableOpacity>
                <Text style={styles.signUpText}>Contact Support</Text>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </KeyboardAvoidingView>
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
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: theme.spacing.xl,
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoGlass: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  logoImage: {
    width: 44,
    height: 44,
  },
  appName: {
    ...theme.typography.h1,
    color: theme.colors.textPrimary,
  },
  appTagline: {
    ...theme.typography.body2,
    color: theme.colors.textSecondary,
    opacity: 0.8,
  },
  formContainer: {
    width: '100%',
  },
  formGlass: {
    padding: theme.spacing.xl,
  },
  loginTitle: {
    ...theme.typography.h2,
    marginBottom: 24,
    color: theme.colors.textPrimary,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    borderRadius: 12,
    marginBottom: 16,
    paddingHorizontal: 16,
    height: 56,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    ...theme.typography.body2,
    color: theme.colors.textPrimary,
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  forgotText: {
    ...theme.typography.tiny,
    color: theme.colors.primary.main,
    fontWeight: '600',
  },
  loginBtn: {
    backgroundColor: theme.colors.primary.main,
    height: 56,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: theme.colors.primary.main,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 5,
  },
  loginBtnDisabled: {
    opacity: 0.7,
  },
  loginBtnText: {
    ...theme.typography.body1,
    color: '#FFF',
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 32,
  },
  footerText: {
    ...theme.typography.body2,
    color: theme.colors.textSecondary,
  },
  signUpText: {
    ...theme.typography.body2,
    color: theme.colors.primary.main,
    fontWeight: '700',
  },
});
