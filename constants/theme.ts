/**
 * Design System - Theme Tokens
 * Premium Slate + Indigo palette with vibrant accents
 */

export const theme = {
  colors: {
    primary: {
      light: '#818CF8', // Indigo 400
      main: '#6366F1',  // Indigo 500
      dark: '#4F46E5',  // Indigo 600
    },
    secondary: {
      light: '#F472B6', // Pink 400
      main: '#EC4899',  // Pink 500
      dark: '#DB2777',  // Pink 600
    },
    slate: {
      50: '#F8FAFC',
      100: '#F1F5F9',
      200: '#E2E8F0',
      300: '#CBD5E1',
      400: '#94A3B8',
      500: '#64748B',
      600: '#475569',
      700: '#334155',
      800: '#1E293B',
      900: '#0F172A',
    },
    accent: {
      emerald: '#10B981',
      rose: '#F43F5E',
      amber: '#F59E0B',
      violet: '#8B5CF6',
    },
    feedback: {
      success: '#10B981',
      error: '#EF4444',
      warning: '#F59E0B',
      info: '#3B82F6',
    },
    branding: {
      indigo: '#6366F1',
      slate: '#64748B',
    },
    
    // Legacy compatibility objects
    text: {
      primary: '#1E293B',
      secondary: '#64748B',
      muted: '#94A3B8',
      hint: '#CBD5E1', // New token for input placeholders
      white: '#FFFFFF',
    },
    background: {
      default: '#F8FAFC',
      alt: '#F1F5F9',
      paper: '#FFFFFF',
    },
    attendance: {
      present: '#10B981',
      absent: '#EF4444',
      onDuty: '#F59E0B',
    },
    
    // Flat aliases
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
    danger: '#EF4444',
    surface: '#FFFFFF',
    border: '#E2E8F0',
    textPrimary: '#1E293B',
    textSecondary: '#64748B',
    backgroundAlt: '#F1F5F9',
    
    // Glassmorphism tokens
    glass: {
      background: 'rgba(255, 255, 255, 0.7)',
      border: 'rgba(255, 255, 255, 0.3)',
      shadow: 'rgba(31, 38, 135, 0.1)',
    }
  },
  
  typography: {
    h1: { fontSize: 34, fontWeight: '800' as const, lineHeight: 42, letterSpacing: -1 },
    h2: { fontSize: 26, fontWeight: '700' as const, lineHeight: 34, letterSpacing: -0.5 },
    h3: { fontSize: 22, fontWeight: '600' as const, lineHeight: 30, letterSpacing: -0.3 },
    h4: { fontSize: 18, fontWeight: '600' as const, lineHeight: 26 },
    body: { fontSize: 16, fontWeight: '400' as const, lineHeight: 24 },
    body1: { fontSize: 16, fontWeight: '600' as const, lineHeight: 24 },
    body2: { fontSize: 14, fontWeight: '400' as const, lineHeight: 20 },
    bodySm: { fontSize: 14, fontWeight: '500' as const, lineHeight: 20 },
    caption: { fontSize: 13, fontWeight: '400' as const, lineHeight: 18 },
    tiny: { fontSize: 11, fontWeight: '600' as const, lineHeight: 14 },
  },
  
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  
  borderRadius: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 20, // Increased for more premium feel
    xl: 28,
    xxl: 40,
    full: 9999,
  },
  radius: { // Alias for borderRadius
    xs: 4,
    sm: 8,
    md: 12,
    lg: 20,
    xl: 28,
    xxl: 40,
    full: 9999,
  },
  
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 4,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.08,
      shadowRadius: 16,
      elevation: 8,
    },
    lg: {
      shadowColor: '#6366F1',
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.12,
      shadowRadius: 24,
      elevation: 12,
    },
    premium: {
      shadowColor: '#6366F1',
      shadowOffset: { width: 0, height: 15 },
      shadowOpacity: 0.2,
      shadowRadius: 30,
      elevation: 15,
    }
  },
  
  gradients: {
    primary: ['#6366F1', '#8B5CF6'] as const, // Indigo to Violet
    secondary: ['#EC4899', '#F43F5E'] as const, // Pink to Rose
    accent: ['#10B981', '#3B82F6'] as const, // Emerald to Blue
    surface: ['#FFFFFF', '#F8FAFC'] as const,
    success: ['#34D399', '#10B981'] as const,
    danger: ['#FB7185', '#F43F5E'] as const,
    glass: ['rgba(255,255,255,0.8)', 'rgba(255,255,255,0.4)'] as const,
  },
};
