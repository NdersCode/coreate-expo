# Technical Architecture & Dependencies

## Core Architecture Decisions

### State Management Strategy

**React Query + MMKV + Context API**

- **React Query**: Server state (Firebase), automatic caching, optimistic updates
- **MMKV**: Local storage for audio file paths, user preferences, offline drafts
- **Context API**: Global UI state (theme, user session, current Box)

### Offline-First Audio Strategy

```
Audio Flow:
Record → Save to Documents/{userId}/audio/{boxId}/{timestamp}.m4a
      → Transcribe with iOS SFSpeechRecognizer
      → Save transcript to Firebase
      → Store local file path in Firestore
```

### AI Integration Architecture

```
Gemini API Integration:
User Action → Check quota → Call Gemini → Update Firebase → Update local cache
           ↓
    Show upgrade prompt if quota exceeded
```

## Essential Dependencies

### Performance & Core

```json
{
  "@shopify/flash-list": "^1.6.3",
  "react-native-mmkv": "^2.10.1",
  "@react-navigation/native": "^6.1.9",
  "@react-navigation/stack": "^6.3.20",
  "@react-navigation/bottom-tabs": "^6.5.11",
  "react-native-reanimated": "^3.6.0",
  "react-native-gesture-handler": "^2.14.0",
  "@tanstack/react-query": "^5.8.4",
  "react-native-fast-image": "^8.6.3"
}
```

### UI & Design System

```json
{
  "@tamagui/core": "^1.132.23",
  "@tamagui/config": "^1.132.23",
  "@tamagui/animations-react-native": "^1.132.23",
  "@tamagui/font-inter": "^1.132.23",
  "@tamagui/theme-base": "^1.132.23",
  "react-native-svg": "^13.14.0",
  "@shopify/react-native-skia": "^2.2.13",
  "@gorhom/bottom-sheet": "^4.5.1",
  "react-native-skeleton-placeholder": "^5.2.4",
  "react-native-vector-icons": "^10.0.2",
  "react-native-haptic-feedback": "^2.2.0",
  "react-native-toast-message": "^2.1.6"
}
```

### Forms & Input

```json
{
  "react-hook-form": "^7.47.0",
  "@hookform/resolvers": "^3.3.2",
  "zod": "^3.22.4",
  "react-native-keyboard-aware-scroll-view": "^0.9.5"
}
```

### Audio & Permissions

```json
{
  "react-native-audio-recorder-player": "^3.6.2",
  "react-native-permissions": "^4.1.1",
  "react-native-fs": "^2.20.0"
}
```

### Firebase & Authentication

```json
{
  "@react-native-firebase/app": "^18.6.1",
  "@react-native-firebase/auth": "^18.6.1",
  "@react-native-firebase/firestore": "^18.6.1",
  "@react-native-google-signin/google-signin": "^10.1.0"
}
```

### Development & Monitoring

```json
{
  "@sentry/react-native": "^5.15.0",
  "react-native-flipper": "^0.212.0",
  "dayjs": "^1.11.10"
}
```

## Project Structure

```
src/
├── components/
│   ├── ui/              # Tamagui-based design system
│   ├── forms/           # react-hook-form components
│   ├── audio/           # Recording/playback components
│   └── shared/          # Reusable business components
├── screens/
│   ├── auth/            # Login/signup flows
│   ├── home/            # Home tab
│   ├── boxes/           # Boxes tab + modals
│   ├── progress/        # Progress tracking
│   └── profile/         # Profile + Library
├── services/
│   ├── firebase/        # Auth, Firestore, queries
│   ├── gemini/          # AI API integration
│   ├── audio/           # Recording, transcription
│   └── storage/         # MMKV local storage
├── hooks/
│   ├── useAuth.ts       # Authentication state
│   ├── useAudio.ts      # Recording/playback
│   ├── useGemini.ts     # AI conversions with quota
│   └── useQuota.ts      # Premium limits tracking
├── navigation/
│   ├── AppNavigator.tsx # Main navigation
│   ├── AuthNavigator.tsx
│   └── TabNavigator.tsx # Bottom tabs + center button
├── theme/
│   ├── index.ts         # Tamagui theme setup
│   ├── colors.ts        # 60:30:10 purple system
│   └── typography.ts    # SF Pro / Inter
├── types/
│   ├── api.ts           # Firebase/Gemini types
│   ├── navigation.ts    # Navigation types
│   └── domain.ts        # Box, Idea, Script types
└── utils/
    ├── quota.ts         # Premium limit calculations
    ├── audio.ts         # File management helpers
    └── validation.ts    # Zod schemas
```

## Key Technical Decisions

### 1. Bottom Navigation with Center Button

```typescript
// Custom tab bar with center floating button
const TabBar = ({ state, descriptors, navigation }) => {
  return (
    <View style={styles.tabBar}>
      {/* Regular tabs */}
      <TabButton icon="home" />
      <TabButton icon="box" />

      {/* Center floating button */}
      <FloatingAddButton onPress={openBottomSheet} />

      <TabButton icon="chart" />
      <TabButton icon="profile" />
    </View>
  );
};
```

### 2. Quota Management System

```typescript
interface UserQuota {
  boxCount: number;
  maxBoxes: number;
  aiConversions: number;
  maxAiConversions: number;
  hashtagQueries: number;
  maxHashtagQueries: number;
  resetDate: Date;
  isPremium: boolean;
}

const useQuota = () => {
  const checkQuota = (action: "ai_conversion" | "hashtag_query") => {
    // Check limits, show upgrade prompt if needed
  };
};
```

### 3. Audio File Organization

```
Documents/
└── Coreate/
    └── {userId}/
        └── audio/
            ├── boxes/
            │   └── {boxId}/
            │       ├── ideas/
            │       │   └── {ideaId}_clip1.m4a
            │       └── rough_scripts/
            │           └── {scriptId}_take1.m4a
            └── idea_pool/
                └── {ideaId}_recording.m4a
```

### 4. Gemini AI Integration

```typescript
interface GeminiService {
  refineScript(roughText: string): Promise<string>;
  generateHashtags(topic: string): Promise<string[]>;
  createBulletPoints(scriptText: string): Promise<string[]>;
  generateCaptions(script: string, platform: Platform): Promise<Caption>;
}
```

### 5. Firebase Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own data
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // Anyone can create feedback
    match /feedback/{document} {
      allow create: if request.auth != null;
    }
  }
}
```

## Performance Optimizations

### 1. List Rendering

- Use FlashList for Boxes, Idea Pool, and any scrollable content
- Implement getItemType for mixed content types
- Add skeleton placeholders during loading

### 2. Image & Asset Caching

- FastImage for user avatars and any remote images
- Preload status icons and common UI assets
- Use Skia for custom graphics and progress indicators

### 3. State Management

- React Query for automatic background refetching
- MMKV for instant local reads (no async/await needed)
- Optimistic updates for immediate UI feedback

## Development Workflow

### 1. Environment Setup

```bash
# Configure Firebase with app.json plugins
# Set up Gemini API keys in .env with EXPO_PUBLIC_ prefix
# Configure Sentry DSN in .env
```

### 2. Testing Strategy

```bash
npm run test          # Jest unit tests
npm run test:e2e      # Detox integration tests
npm run lint          # ESLint + TypeScript
npm run type-check    # Standalone TypeScript check
```

### 3. Development Commands

```bash
npx expo start        # Expo dev server
npx expo start --ios  # iOS simulator (iOS-focused development)
eas build --platform ios  # Production iOS build via EAS
npx expo start --dev-client  # Custom dev client
```

This architecture ensures scalable, maintainable code with excellent performance and user experience.
