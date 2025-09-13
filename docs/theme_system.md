# Theme System - Dark & Light Mode

## Overview

Coreate supports both light and dark themes to provide users with a comfortable viewing experience across different lighting conditions and personal preferences. The theme system is built on Tamagui with responsive design considerations for both iPhone and iPad.

## Theme Architecture

### Core Theme Structure

```typescript
interface ThemeMode {
  colors: ColorPalette;
  spacing: SpacingScale;
  typography: TypographyScale;
  borderRadius: BorderRadiusScale;
  elevation: ElevationScale;
}

interface AppTheme {
  light: ThemeMode;
  dark: ThemeMode;
  currentMode: 'light' | 'dark' | 'system';
}
```

### Color System (60:30:10 Rule)

#### Light Mode Colors

**60% - Backgrounds**
- `background`: #F9FAFB (Gray 50)
- `backgroundSecondary`: #FFFFFF

**30% - Surfaces & Cards**
- `surface`: #F3F4F6 (Gray 100)
- `surfaceSecondary`: #E5E7EB (Gray 200)
- `surfaceElevated`: #FFFFFF

**10% - Purple Accent System**
- `primary`: #6B46C1 (Purple 700)
- `primaryLight`: #8B5CF6 (Purple 500)
- `primaryDark`: #553C9A (Purple 800)

#### Dark Mode Colors

**60% - Backgrounds**
- `background`: #111827 (Gray 900)
- `backgroundSecondary`: #1F2937 (Gray 800)

**30% - Surfaces & Cards**
- `surface`: #374151 (Gray 700)
- `surfaceSecondary`: #4B5563 (Gray 600)
- `surfaceElevated`: #1F2937 (Gray 800)

**10% - Purple Accent System**
- `primary`: #8B5CF6 (Purple 500) - Lighter for better contrast
- `primaryLight`: #A78BFA (Purple 400)
- `primaryDark`: #6B46C1 (Purple 700)

### Text Colors

#### Light Mode Text
- `textPrimary`: #111827 (Gray 900)
- `textSecondary`: #6B7280 (Gray 500)
- `textTertiary`: #9CA3AF (Gray 400)
- `textInverse`: #FFFFFF
- `textAccent`: #6B46C1 (Purple 700)

#### Dark Mode Text
- `textPrimary`: #F9FAFB (Gray 50)
- `textSecondary`: #D1D5DB (Gray 300)
- `textTertiary`: #9CA3AF (Gray 400)
- `textInverse`: #111827 (Gray 900)
- `textAccent`: #8B5CF6 (Purple 500)

### Status Colors (Both Modes)

Box workflow status colors remain consistent but with adjusted opacity for dark mode:

- **Idea** 💡: Light `#6B7280` / Dark `#9CA3AF`
- **Scripted** 📝: Light `#3B82F6` / Dark `#60A5FA`
- **Video Shot** 🎥: Light `#F59E0B` / Dark `#FBBF24`
- **Video Edited** ✂️: Light `#6B46C1` / Dark `#8B5CF6` (primary)
- **Posted** 📢: Light `#10B981` / Dark `#34D399`
- **Archived** 🗂: Light `#9CA3AF` / Dark `#6B7280`

## Theme Switching

### User Preferences

Users can choose from three theme modes:
1. **Light Mode**: Always light theme
2. **Dark Mode**: Always dark theme  
3. **System**: Follows device system preference

### Implementation Strategy

```typescript
// Theme context provider
const ThemeProvider = ({ children }) => {
  const [themeMode, setThemeMode] = useState<'light' | 'dark' | 'system'>('system');
  const [currentTheme, setCurrentTheme] = useState<'light' | 'dark'>('light');
  
  // Listen to system theme changes
  useEffect(() => {
    if (themeMode === 'system') {
      const systemTheme = Appearance.getColorScheme() || 'light';
      setCurrentTheme(systemTheme);
    }
  }, [themeMode]);
  
  return (
    <TamaguiProvider config={config} themeInverse={currentTheme === 'dark'}>
      {children}
    </TamaguiProvider>
  );
};
```

### Persistence

Theme preference is stored in:
1. **Local Storage**: MMKV for instant loading
2. **Firebase**: User preferences sync across devices

```typescript
// MMKV Storage Keys
const STORAGE_KEYS = {
  THEME_MODE: 'theme_mode', // 'light' | 'dark' | 'system'
};

// Firebase User Document
interface UserPreferences {
  themeMode: 'light' | 'dark' | 'system';
  reducedMotion: boolean;
  textSize: 'small' | 'medium' | 'large';
}
```

## Responsive Theme Considerations

### iPad Specific Adjustments

Dark mode on iPad requires additional considerations:
- **Larger surfaces**: More prominent elevation shadows
- **Grid layouts**: Better contrast for card boundaries
- **Typography**: Increased line heights for readability

### iPhone Adaptations

- **Bottom navigation**: Dark mode tab bar styling
- **Status bar**: Automatic light/dark status bar content
- **Modal overlays**: Adjusted opacity for better readability

## Implementation Components

### Theme Toggle Component

```typescript
// src/components/ui/ThemeToggle.tsx
export const ThemeToggle = () => {
  const { themeMode, setThemeMode } = useTheme();
  
  return (
    <SegmentedControl
      values={['Light', 'Dark', 'System']}
      selectedIndex={themeMode}
      onChange={setThemeMode}
    />
  );
};
```

### Usage in Profile Screen

Theme toggle will be available in the Profile Screen as the main theme selector.

## Accessibility

### WCAG Compliance

Both themes maintain WCAG AA contrast ratios:
- **Normal text**: 4.5:1 minimum
- **Large text**: 3:1 minimum
- **UI components**: 3:1 minimum

### Platform Integration

- **iOS**: Respects system Dark Mode preference
- **Accessibility settings**: Honors reduce motion and high contrast
- **Dynamic Type**: Full support for iOS text scaling

## Animation Considerations

Theme transitions include:
- **Smooth color interpolation**: 300ms duration
- **No jarring flashes**: Staged component updates
- **Reduced motion respect**: Instant switching when preferred

## Component-Specific Theming

### Authentication Screens
- **Welcome Screen**: Gradient backgrounds with theme-appropriate overlays
- **Sign Up/In Forms**: Input field styling with proper contrast
- **Social Login Buttons**: Platform-appropriate styling (Google/Apple)
- **Email Verification**: Status indicators and call-to-action buttons

### Bottom Navigation
- **Tab Bar Background**: Surface color with elevation
- **Active Tab**: Primary accent color with proper contrast
- **Inactive Tabs**: Secondary text color
- **Center Add Button**: Primary purple with consistent elevation

### Box System Components
- **Box Cards**: Surface colors with status-specific accents
- **Progress Bars**: Status color progression with theme-appropriate backgrounds
- **Collapsible Sections**: Distinct surface treatments per content type
- **Content Cards**: Consistent surface hierarchy

### Audio Recording Interface
- **Recording Controls**: Primary accent for record button
- **Waveform Visualization**: Theme-appropriate contrast
- **Playback Controls**: Secondary action styling
- **Timer Display**: High contrast text

### Modal System
- **Bottom Sheets**: Surface colors with proper elevation shadows
- **Overlay Backgrounds**: Theme-appropriate transparency
- **Modal Headers**: Consistent with screen headers
- **Action Buttons**: Primary/secondary button hierarchy

### Progress Tracking
- **Charts & Graphs**: Data visualization with theme colors
- **Heatmap Calendar**: Gradient using primary color scale
- **Achievement Badges**: Accent colors with proper backgrounds
- **Streak Counters**: Emphasis styling

### Form Components
- **Text Inputs**: Border and background theming
- **Dropdowns/Selectors**: Surface styling with focus states
- **Toggle Switches**: Primary accent integration
- **Validation States**: Error/success color application

This comprehensive theme system ensures Coreate provides an excellent user experience in both light and dark environments while maintaining the signature purple accent across all interfaces.