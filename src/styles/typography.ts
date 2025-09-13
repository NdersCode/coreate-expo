// Typography system for the app
export const typography = {
  // Font families
  fonts: {
    heading: 'SF Pro Display',
    body: 'SF Pro Text',
    mono: 'SF Mono',
    system: 'System', // Fallback to system font
  },
  
  // Font sizes following iOS Human Interface Guidelines
  sizes: {
    // Display sizes (largest)
    display: {
      large: 96,
      medium: 80,
      small: 72,
    },
    
    // Headline sizes
    headline: {
      large: 64,
      medium: 56,
      small: 48,
    },
    
    // Title sizes
    title: {
      large: 40,
      medium: 32,
      small: 28,
    },
    
    // Label sizes (most commonly used)
    label: {
      large: 24,
      medium: 20,
      small: 18,
    },
    
    // Body text sizes
    body: {
      large: 16,
      medium: 14,
      small: 12,
    },
    
    // Caption sizes (smallest)
    caption: {
      large: 11,
      medium: 10,
      small: 9,
    },
  },
  
  // Line heights for optimal readability
  lineHeights: {
    tight: 1.1,
    normal: 1.4,
    relaxed: 1.6,
    loose: 1.8,
  },
  
  // Font weights
  weights: {
    thin: '100',
    ultraLight: '200',
    light: '300',
    regular: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
    heavy: '800',
    black: '900',
  },
  
  // Letter spacing for better typography
  letterSpacing: {
    tightest: -2,
    tighter: -1,
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
    widest: 2,
  },
}

// Predefined text styles for common use cases
export const textStyles = {
  // Display styles
  displayLarge: {
    fontFamily: typography.fonts.heading,
    fontSize: typography.sizes.display.large,
    fontWeight: typography.weights.bold,
    lineHeight: typography.sizes.display.large * typography.lineHeights.tight,
    letterSpacing: typography.letterSpacing.tighter,
  },
  
  displayMedium: {
    fontFamily: typography.fonts.heading,
    fontSize: typography.sizes.display.medium,
    fontWeight: typography.weights.bold,
    lineHeight: typography.sizes.display.medium * typography.lineHeights.tight,
    letterSpacing: typography.letterSpacing.tighter,
  },
  
  displaySmall: {
    fontFamily: typography.fonts.heading,
    fontSize: typography.sizes.display.small,
    fontWeight: typography.weights.bold,
    lineHeight: typography.sizes.display.small * typography.lineHeights.tight,
    letterSpacing: typography.letterSpacing.tight,
  },
  
  // Headline styles
  headlineLarge: {
    fontFamily: typography.fonts.heading,
    fontSize: typography.sizes.headline.large,
    fontWeight: typography.weights.semiBold,
    lineHeight: typography.sizes.headline.large * typography.lineHeights.tight,
    letterSpacing: typography.letterSpacing.tight,
  },
  
  headlineMedium: {
    fontFamily: typography.fonts.heading,
    fontSize: typography.sizes.headline.medium,
    fontWeight: typography.weights.semiBold,
    lineHeight: typography.sizes.headline.medium * typography.lineHeights.normal,
    letterSpacing: typography.letterSpacing.normal,
  },
  
  headlineSmall: {
    fontFamily: typography.fonts.heading,
    fontSize: typography.sizes.headline.small,
    fontWeight: typography.weights.medium,
    lineHeight: typography.sizes.headline.small * typography.lineHeights.normal,
    letterSpacing: typography.letterSpacing.normal,
  },
  
  // Title styles
  titleLarge: {
    fontFamily: typography.fonts.heading,
    fontSize: typography.sizes.title.large,
    fontWeight: typography.weights.medium,
    lineHeight: typography.sizes.title.large * typography.lineHeights.normal,
    letterSpacing: typography.letterSpacing.normal,
  },
  
  titleMedium: {
    fontFamily: typography.fonts.heading,
    fontSize: typography.sizes.title.medium,
    fontWeight: typography.weights.medium,
    lineHeight: typography.sizes.title.medium * typography.lineHeights.normal,
    letterSpacing: typography.letterSpacing.normal,
  },
  
  titleSmall: {
    fontFamily: typography.fonts.heading,
    fontSize: typography.sizes.title.small,
    fontWeight: typography.weights.medium,
    lineHeight: typography.sizes.title.small * typography.lineHeights.normal,
    letterSpacing: typography.letterSpacing.normal,
  },
  
  // Label styles (commonly used for UI elements)
  labelLarge: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.label.large,
    fontWeight: typography.weights.medium,
    lineHeight: typography.sizes.label.large * typography.lineHeights.normal,
    letterSpacing: typography.letterSpacing.normal,
  },
  
  labelMedium: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.label.medium,
    fontWeight: typography.weights.medium,
    lineHeight: typography.sizes.label.medium * typography.lineHeights.normal,
    letterSpacing: typography.letterSpacing.normal,
  },
  
  labelSmall: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.label.small,
    fontWeight: typography.weights.medium,
    lineHeight: typography.sizes.label.small * typography.lineHeights.normal,
    letterSpacing: typography.letterSpacing.normal,
  },
  
  // Body text styles
  bodyLarge: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.body.large,
    fontWeight: typography.weights.regular,
    lineHeight: typography.sizes.body.large * typography.lineHeights.relaxed,
    letterSpacing: typography.letterSpacing.normal,
  },
  
  bodyMedium: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.body.medium,
    fontWeight: typography.weights.regular,
    lineHeight: typography.sizes.body.medium * typography.lineHeights.relaxed,
    letterSpacing: typography.letterSpacing.normal,
  },
  
  bodySmall: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.body.small,
    fontWeight: typography.weights.regular,
    lineHeight: typography.sizes.body.small * typography.lineHeights.relaxed,
    letterSpacing: typography.letterSpacing.normal,
  },
  
  // Caption styles
  captionLarge: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.caption.large,
    fontWeight: typography.weights.regular,
    lineHeight: typography.sizes.caption.large * typography.lineHeights.normal,
    letterSpacing: typography.letterSpacing.normal,
  },
  
  captionMedium: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.caption.medium,
    fontWeight: typography.weights.regular,
    lineHeight: typography.sizes.caption.medium * typography.lineHeights.normal,
    letterSpacing: typography.letterSpacing.normal,
  },
  
  captionSmall: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.caption.small,
    fontWeight: typography.weights.regular,
    lineHeight: typography.sizes.caption.small * typography.lineHeights.normal,
    letterSpacing: typography.letterSpacing.normal,
  },
  
  // Special purpose styles
  button: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.body.medium,
    fontWeight: typography.weights.semiBold,
    lineHeight: typography.sizes.body.medium * typography.lineHeights.tight,
    letterSpacing: typography.letterSpacing.wide,
  },
  
  buttonLarge: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.body.large,
    fontWeight: typography.weights.semiBold,
    lineHeight: typography.sizes.body.large * typography.lineHeights.tight,
    letterSpacing: typography.letterSpacing.wide,
  },
  
  buttonSmall: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.body.small,
    fontWeight: typography.weights.semiBold,
    lineHeight: typography.sizes.body.small * typography.lineHeights.tight,
    letterSpacing: typography.letterSpacing.wide,
  },
  
  input: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.body.medium,
    fontWeight: typography.weights.regular,
    lineHeight: typography.sizes.body.medium * typography.lineHeights.normal,
    letterSpacing: typography.letterSpacing.normal,
  },
  
  code: {
    fontFamily: typography.fonts.mono,
    fontSize: typography.sizes.body.small,
    fontWeight: typography.weights.regular,
    lineHeight: typography.sizes.body.small * typography.lineHeights.relaxed,
    letterSpacing: typography.letterSpacing.normal,
  },
  
  navigation: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.caption.large,
    fontWeight: typography.weights.medium,
    lineHeight: typography.sizes.caption.large * typography.lineHeights.tight,
    letterSpacing: typography.letterSpacing.normal,
  },
  
  badge: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.caption.medium,
    fontWeight: typography.weights.semiBold,
    lineHeight: typography.sizes.caption.medium * typography.lineHeights.tight,
    letterSpacing: typography.letterSpacing.wider,
  },
}

// Utility functions for dynamic typography
export const getTypographyStyle = (
  size: keyof typeof typography.sizes.body,
  weight: keyof typeof typography.weights = 'regular',
  family: keyof typeof typography.fonts = 'body'
) => ({
  fontFamily: typography.fonts[family],
  fontSize: typography.sizes.body[size],
  fontWeight: typography.weights[weight],
  lineHeight: typography.sizes.body[size] * typography.lineHeights.normal,
  letterSpacing: typography.letterSpacing.normal,
})

// Responsive typography helper
export const getResponsiveTextSize = (baseSize: number, screenWidth: number) => {
  // Scale text size based on screen width
  const scaleFactor = Math.min(screenWidth / 375, 1.2) // 375 is iPhone base width
  return Math.round(baseSize * scaleFactor)
}

// Text truncation styles
export const truncationStyles = {
  singleLine: {
    numberOfLines: 1,
    ellipsizeMode: 'tail' as const,
  },
  
  multiLine: (lines: number) => ({
    numberOfLines: lines,
    ellipsizeMode: 'tail' as const,
  }),
  
  middle: {
    numberOfLines: 1,
    ellipsizeMode: 'middle' as const,
  },
  
  head: {
    numberOfLines: 1,
    ellipsizeMode: 'head' as const,
  },
}

export default {
  typography,
  textStyles,
  getTypographyStyle,
  getResponsiveTextSize,
  truncationStyles,
}