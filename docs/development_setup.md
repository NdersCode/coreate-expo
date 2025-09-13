# Development Environment & Project Setup

## Prerequisites

### macOS Development Requirements

```bash
# Xcode (latest version from App Store)
xcode-select --install

# Homebrew
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Node.js (using fnm for version management)
brew install fnm
fnm install 18.17.0
fnm use 18.17.0

# Watchman (for file watching)
brew install watchman

# Expo CLI
npm install -g @expo/cli

# EAS CLI for builds and updates
npm install -g eas-cli
```

### Development Tools

```bash
# Expo Dev Tools
# Built into Expo CLI - no separate installation needed

# iOS Simulator management
xcrun simctl list devices
```

## Project Initialization

### 1. Create Expo Project

```bash
# Navigate to project directory
cd /Users/goodnessnder/Downloads/App

# Create Expo project
npx create-expo-app CoreateExpo --template

# Navigate to project
cd CoreateExpo

# Test initial setup
npx expo start --ios
```

### 2. Project Structure Setup

```bash
# Create source directory structure
mkdir -p src/{components,screens,services,hooks,navigation,theme,types,utils}
mkdir -p src/components/{ui,forms,audio,shared}
mkdir -p src/screens/{auth,home,boxes,progress,profile}
mkdir -p src/screens/auth/{signin,signup,onboarding}
mkdir -p src/services/{firebase,gemini,audio,storage}

# Create assets directory
mkdir -p src/assets/{images,icons,audio}
```

## Core Dependencies Installation

### 1. Navigation & UI Framework

```bash
npx expo install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
npx expo install react-native-screens react-native-safe-area-context
```

### 2. State Management & Performance

```bash
npx expo install @tanstack/react-query react-native-mmkv @shopify/flash-list
npx expo install react-native-reanimated react-native-gesture-handler
```

### 3. Design System & UI Components

```bash
npx expo install @tamagui/core @tamagui/config @tamagui/animations-react-native react-native-svg @shopify/react-native-skia
npx expo install @gorhom/bottom-sheet react-native-skeleton-placeholder
npx expo install react-native-vector-icons react-native-haptic-feedback
npx expo install react-native-toast-message react-native-fast-image
```

### 4. Forms & Input Handling

```bash
npx expo install react-hook-form @hookform/resolvers zod
npx expo install react-native-keyboard-aware-scroll-view
```

### 5. Audio & Permissions

```bash
npx expo install react-native-audio-recorder-player react-native-permissions
npx expo install react-native-fs
```

### 6. Firebase Integration

```bash
npx expo install @react-native-firebase/app @react-native-firebase/auth
npx expo install @react-native-firebase/firestore @react-native-firebase/analytics
npx expo install @react-native-google-signin/google-signin
```

### 7. Development & Monitoring

```bash
npm install @sentry/react-native react-native-flipper dayjs
npm install -D @types/react @types/react-native
```

## iOS Configuration

### 1. Permissions Setup (ios/Coreate/Info.plist)

```xml
<key>NSMicrophoneUsageDescription</key>
<string>This app needs microphone access to record voice memos for your content ideas.</string>

<key>NSSpeechRecognitionUsageDescription</key>
<string>This app uses speech recognition to transcribe your voice recordings.</string>

<key>NSCameraUsageDescription</key>
<string>This app needs camera access for profile photos and content creation.</string>

<key>NSPhotoLibraryUsageDescription</key>
<string>This app needs photo library access to save and share your content.</string>
```

### 2. Firebase iOS Setup

```bash
# Download GoogleService-Info.plist from Firebase Console
# Place in ios/Coreate/ directory

# Add to ios/Coreate.xcodeproj in Xcode
# Build Phases > Copy Bundle Resources
```

### 3. Apple Sign-In Capability

```bash
# In Xcode:
# Project Target > Signing & Capabilities
# + Capability > Sign In with Apple
```

### 4. In-App Purchase Capability

```bash
# In Xcode:
# Project Target > Signing & Capabilities
# + Capability > In-App Purchase
```

## Environment Configuration

### 1. Environment Variables (.env)

```bash
# Create .env files
touch .env.development .env.staging .env.production

# Development environment
cat > .env.development << 'EOF'
API_URL=https://api-dev.coreate.com
GEMINI_API_KEY=your_gemini_dev_key
SENTRY_DSN=your_sentry_dsn
RESEND_API_KEY=your_resend_key
EOF

# Add to .gitignore
echo ".env*" >> .gitignore
```

### 2. Firebase Configuration

```typescript
// src/services/firebase/config.ts
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "coreate.firebaseapp.com",
  projectId: "coreate",
  storageBucket: "coreate.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id",
  measurementId: "your-measurement-id",
};

const app =
  getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const auth = getAuth(app);
export const firestore = getFirestore(app);
export const analytics = getAnalytics(app);
```

## Code Quality Setup

### 1. ESLint & Prettier Configuration

```bash
npm install -D eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin
npm install -D prettier eslint-config-prettier eslint-plugin-prettier

# Create .eslintrc.js
cat > .eslintrc.js << 'EOF'
module.exports = {
  root: true,
  extends: [
    '@react-native-community',
    '@typescript-eslint/recommended',
    'prettier',
  ],
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  rules: {
    '@typescript-eslint/no-unused-vars': 'error',
    'react-hooks/exhaustive-deps': 'warn',
  },
};
EOF

# Create .prettierrc
cat > .prettierrc << 'EOF'
{
  "singleQuote": true,
  "trailingComma": "es5",
  "tabWidth": 2,
  "semi": true
}
EOF
```

### 2. Package.json Scripts

```json
{
  "scripts": {
    "start": "npx expo start",
    "ios": "npx expo start --ios",
    "android": "npx expo start --android",
    "web": "npx expo start --web",
    "test": "jest",
    "lint": "eslint . --ext .js,.jsx,.ts,.tsx",
    "lint:fix": "eslint . --ext .js,.jsx,.ts,.tsx --fix",
    "format": "prettier --write \"src/**/*.{js,jsx,ts,tsx}\"",
    "type-check": "tsc --noEmit"
  }
}
```

## Debugging Setup

### 1. Expo Dev Tools Configuration

```typescript
// src/utils/logger.ts
import { logger } from "react-native-logs";

const defaultConfig = {
  severity: __DEV__ ? "debug" : "error",
  transport: __DEV__ ? logger.consoleTransport : logger.fileAsyncTransport,
  transportOptions: {
    colors: {
      info: "blueBright",
      warn: "yellowBright",
      error: "redBright",
    },
  },
};

const log = logger.createLogger(defaultConfig);
export default log;
```

### 2. Sentry Error Tracking

```typescript
// src/services/monitoring/sentry.ts
import * as Sentry from "@sentry/react-native";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: __DEV__ ? "development" : "production",
});

export default Sentry;
```

## Theme Setup (Tamagui)

### 1. Theme Configuration

```typescript
// src/theme/index.ts
import { createTamagui } from '@tamagui/core';

const palette = {
  // Purple theme (60:30:10 rule)
  primary: "#6B46C1", // Main purple
  primaryLight: "#8B5CF6", // Light purple
  primaryDark: "#553C9A", // Dark purple

  // Neutral backgrounds (60%)
  background: "#F9FAFB",
  surface: "#FFFFFF",

  // Surface colors (30%)
  surfaceSecondary: "#F3F4F6",
  surfaceCard: "#E5E7EB",

  // Status colors
  success: "#10B981", // Posted - green
  warning: "#F59E0B", // Video Shot - amber
  info: "#3B82F6", // Scripted - blue
  error: "#EF4444",

  // Text colors
  textPrimary: "#111827",
  textSecondary: "#6B7280",
  textTertiary: "#9CA3AF",

  // Status chip colors
  ideaGrey: "#6B7280",
  scriptedBlue: "#3B82F6",
  shotAmber: "#F59E0B",
  editedPurple: "#6B46C1",
  postedGreen: "#10B981",
  archivedGrey: "#9CA3AF",
};

const config = createTamagui({
  themes: {
    light: palette,
    dark: {
      ...palette,
      background: "#111827",
      surface: "#1F2937",
      textPrimary: "#F9FAFB",
      textSecondary: "#D1D5DB",
    },
  },
  tokens: {
    space: {
      xs: 4,
      s: 8,
      m: 16,
      l: 24,
      xl: 40,
    },
    size: {
      xs: 4,
      s: 8,
      m: 16,
      l: 24,
      xl: 40,
    },
    radius: {
      xs: 2,
      s: 4,
      m: 8,
      l: 12,
      xl: 16,
    },
  },
  fonts: {
    body: {
      family: 'SF Pro Text',
      size: {
        1: 12,
        2: 14,
        3: 16,
        4: 18,
        5: 20,
        6: 24,
      },
    },
  },
});

export type AppConfig = typeof config;
export default config;
```

## Initial File Structure

### 1. Navigation Setup

```typescript
// src/navigation/AppNavigator.tsx
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import AuthNavigator from "./AuthNavigator";
import MainTabNavigator from "./TabNavigator";
import { useAuth } from "../hooks/useAuth";

const Stack = createStackNavigator();

const AppNavigator = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return null; // Splash screen component
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <Stack.Screen name="Main" component={MainTabNavigator} />
        ) : (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
```

### 2. Main App Component

```typescript
// App.tsx
import React from "react";
import { TamaguiProvider } from '@tamagui/core';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

import config from "./src/theme";
import AppNavigator from "./src/navigation/AppNavigator";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

const App = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <TamaguiProvider config={config}>
          <QueryClientProvider client={queryClient}>
            <AppNavigator />
            <Toast />
          </QueryClientProvider>
        </TamaguiProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;
```

## Build & Deployment Setup

### 1. Development Build

```bash
# iOS Development
npx expo start --ios

# Clear cache and restart
npx expo start --clear --ios
```

### 2. Release Build

```bash
# EAS Build for App Store
eas build --platform ios

# Local development build
npx expo run:ios --configuration Release
```

### 3. Build Scripts

```json
{
  "scripts": {
    "start": "npx expo start",
    "ios": "npx expo start --ios",
    "build": "eas build",
    "build:ios": "eas build --platform ios"
  }
}
```

## Testing Setup

### 1. Jest Configuration

```bash
npm install -D @testing-library/react-native @testing-library/jest-native
npm install -D jest-environment-jsdom
```

### 2. Test Structure

```bash
mkdir -p __tests__/{components,screens,services,utils}
mkdir -p src/__mocks__
```

## Git Setup

### 1. .gitignore Additions

```gitignore
# Environment variables
.env*

# iOS build files
ios/build/
ios/Pods/
ios/Podfile.lock

# Firebase
GoogleService-Info.plist
google-services.json

# Flipper
ios/Flipper-Folly

# Sentry
ios/sentry.properties
android/sentry.properties
```

### 2. Git Hooks (Optional)

```bash
# Pre-commit hook for linting
npm install -D husky lint-staged

# package.json
{
  "husky": {
    "hooks": {
      "pre-commit": "lint-staged"
    }
  },
  "lint-staged": {
    "src/**/*.{js,jsx,ts,tsx}": [
      "eslint --fix",
      "prettier --write"
    ]
  }
}
```

This setup provides a complete, production-ready React Native development environment with all the dependencies and configurations needed to start building the Content Creator App.
