/**
 * Design System Tokens
 * Centralized design tokens following 2025 best practices
 */

export const tokens = {
  // Colors - Purple-focused theme
  colors: {
    // Brand Colors
    primary: {
      50: '#F3F0FF',
      100: '#E9E2FF', 
      200: '#D6CCFF',
      300: '#B8A5FF',
      400: '#9575FF',
      500: '#6B46C1', // Primary purple
      600: '#5B21B6',
      700: '#4C1D95',
      800: '#3C1A78',
      900: '#2D1B69',
    },
    
    // Status Colors
    success: {
      50: '#F0FDF4',
      500: '#10B981',
      600: '#059669',
    },
    warning: {
      50: '#FFFBEB', 
      500: '#F59E0B',
      600: '#D97706',
    },
    error: {
      50: '#FEF2F2',
      500: '#EF4444',
      600: '#DC2626',
    },
    info: {
      50: '#EFF6FF',
      500: '#3B82F6',
      600: '#2563EB',
    },

    // Neutral Colors
    neutral: {
      0: '#FFFFFF',
      50: '#F9FAFB',
      100: '#F3F4F6',
      200: '#E5E7EB',
      300: '#D1D5DB',
      400: '#9CA3AF',
      500: '#6B7280',
      600: '#4B5563',
      700: '#374151',
      800: '#1F2937',
      900: '#111827',
      950: '#030712',
    },
  },

  // Typography
  typography: {
    fontFamily: {
      primary: 'SF Pro Text', // iOS native
      fallback: 'Inter',
      mono: 'SF Mono',
    },
    fontSize: {
      xs: 12,
      sm: 14,
      base: 16,
      lg: 18,
      xl: 20,
      '2xl': 24,
      '3xl': 30,
      '4xl': 36,
    },
    lineHeight: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.75,
    },
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
  },

  // Spacing - 4px base unit
  space: {
    0: 0,
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    7: 28,
    8: 32,
    10: 40,
    12: 48,
    16: 64,
    20: 80,
    24: 96,
  },

  // Border Radius
  radius: {
    none: 0,
    sm: 4,
    base: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 999,
  },

  // Shadows
  shadows: {
    sm: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    base: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    lg: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 4,
    },
  },

  // Component Sizes
  sizes: {
    button: {
      sm: { height: 32, paddingHorizontal: 12 },
      base: { height: 40, paddingHorizontal: 16 },
      lg: { height: 48, paddingHorizontal: 20 },
    },
    input: {
      sm: { height: 32 },
      base: { height: 40 },
      lg: { height: 48 },
    },
  },

  // Animation Durations
  duration: {
    fast: 150,
    normal: 200,
    slow: 300,
  },
} as const;

// Type helpers
export type ColorKeys = keyof typeof tokens.colors;
export type SpaceKeys = keyof typeof tokens.space;
export type RadiusKeys = keyof typeof tokens.radius;