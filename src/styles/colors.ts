// Color palette for the app
export const colors = {
  // Purple theme (primary)
  purple: {
    50: '#faf5ff',
    100: '#f3e8ff',
    200: '#e9d5ff',
    300: '#d8b4fe',
    400: '#c084fc',
    500: '#a855f7',
    600: '#9333ea',
    700: '#7c3aed',
    800: '#6b21a8',
    900: '#581c87',
    950: '#3b0764',
  },
  
  // Gray scale
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    750: '#2d3748', // Custom shade for dark mode surfaces
    800: '#1f2937',
    900: '#111827',
    950: '#030712',
  },
  
  // Semantic colors
  red: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
  },
  
  green: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
  },
  
  blue: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
  },
  
  amber: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
  },
  
  orange: {
    50: '#fff7ed',
    100: '#ffedd5',
    200: '#fed7aa',
    300: '#fdba74',
    400: '#fb923c',
    500: '#f97316',
    600: '#ea580c',
    700: '#c2410c',
    800: '#9a3412',
    900: '#7c2d12',
  },
  
  // Pure colors
  white: '#ffffff',
  black: '#000000',
  transparent: 'transparent',
  
  // iOS system colors for consistency
  systemBlue: '#007AFF',
  systemGreen: '#34C759',
  systemIndigo: '#5856D6',
  systemOrange: '#FF9500',
  systemPink: '#FF2D92',
  systemPurple: '#AF52DE',
  systemRed: '#FF3B30',
  systemTeal: '#5AC8FA',
  systemYellow: '#FFCC00',
  
  // iOS label colors
  label: '#000000',
  secondaryLabel: '#3C3C43',
  tertiaryLabel: '#3C3C43',
  quaternaryLabel: '#2C2C2E',
  
  // iOS background colors
  systemBackground: '#FFFFFF',
  secondarySystemBackground: '#F2F2F7',
  tertiarySystemBackground: '#FFFFFF',
  
  // iOS grouped background colors
  systemGroupedBackground: '#F2F2F7',
  secondarySystemGroupedBackground: '#FFFFFF',
  tertiarySystemGroupedBackground: '#F2F2F7',
  
  // iOS fill colors
  systemFill: '#78788033',
  secondarySystemFill: '#78788028',
  tertiarySystemFill: '#7676801E',
  quaternarySystemFill: '#74748014',
  
  // iOS separator colors
  separator: '#3C3C4349',
  opaqueSeparator: '#C6C6C8',
  
  // Status colors for content creation workflow
  status: {
    idea: '#3b82f6',      // Blue - brainstorming phase
    scripted: '#f97316',   // Orange - writing phase
    recorded: '#22c55e',   // Green - recording phase
    completed: '#9333ea',  // Purple - finished phase
  },
  
  // Gradient colors
  gradients: {
    primary: ['#9333ea', '#c084fc'],
    success: ['#22c55e', '#4ade80'],
    warning: ['#f59e0b', '#fbbf24'],
    error: ['#ef4444', '#f87171'],
    sunset: ['#f97316', '#fb923c', '#fbbf24'],
    ocean: ['#0ea5e9', '#3b82f6', '#6366f1'],
    forest: ['#059669', '#22c55e', '#84cc16'],
  },
}

// Helper function to get color with opacity
export const withOpacity = (color: string, opacity: number): string => {
  // If color is already rgba, return as is
  if (color.includes('rgba') || color.includes('hsla')) {
    return color
  }
  
  // If color is hex, convert to rgba
  if (color.startsWith('#')) {
    const hex = color.replace('#', '')
    const r = parseInt(hex.substr(0, 2), 16)
    const g = parseInt(hex.substr(2, 2), 16)
    const b = parseInt(hex.substr(4, 2), 16)
    return `rgba(${r}, ${g}, ${b}, ${opacity})`
  }
  
  // If color is rgb, convert to rgba
  if (color.startsWith('rgb(')) {
    return color.replace('rgb(', 'rgba(').replace(')', `, ${opacity})`)
  }
  
  // Return as is for named colors or other formats
  return color
}

// Helper function to get contrasting text color
export const getContrastColor = (backgroundColor: string): string => {
  // Simple contrast calculation - in a real app you might want a more sophisticated algorithm
  const isLight = backgroundColor === colors.white || 
                  backgroundColor.includes('50') || 
                  backgroundColor.includes('100') ||
                  backgroundColor.includes('200')
  
  return isLight ? colors.gray[900] : colors.white
}

// Color themes for different app contexts
export const colorThemes = {
  light: {
    primary: colors.purple[600],
    background: colors.gray[50],
    surface: colors.white,
    text: colors.gray[900],
    textSecondary: colors.gray[600],
    border: colors.gray[200],
  },
  dark: {
    primary: colors.purple[400],
    background: colors.gray[900],
    surface: colors.gray[800],
    text: colors.gray[50],
    textSecondary: colors.gray[300],
    border: colors.gray[700],
  },
}