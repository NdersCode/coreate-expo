# Complete App Architecture & Structure

## Architecture Overview

This document outlines a scalable, enterprise-ready Expo Router architecture following 2025 best practices. The structure emphasizes modularity, maintainability, and developer experience while supporting both MVP and enterprise-scale applications.

### Core Architectural Principles

1. **File-Based Routing**: Leveraging Expo Router's automatic route generation
2. **Feature-First Organization**: Grouping related functionality together
3. **Separation of Concerns**: Clear boundaries between routing, business logic, and UI components
4. **Universal Compatibility**: Supporting both web and mobile platforms
5. **Scalable State Management**: Structured for growth from MVP to enterprise

## Project Structure

```
app/                              # Expo Router - Routes & Navigation
├── _layout.tsx                   # Root layout (providers, theme, auth check)
├── index.tsx                     # Landing/splash route
├── +not-found.tsx               # 404 fallback page
│
├── (auth)/                      # Auth route group (no URL prefix)
│   ├── _layout.tsx              # Auth layout (stack navigator)
│   ├── signin.tsx               # /signin route
│   ├── signup.tsx               # /signup route
│   └── forgot-password.tsx      # /forgot-password route
│
├── (app)/                       # Main app route group (authenticated)
│   ├── _layout.tsx              # App layout (tab navigator)
│   │
│   ├── home/                    # Home feature
│   │   ├── _layout.tsx          # Home stack layout
│   │   ├── index.tsx            # /home route (main home screen)
│   │   └── notifications.tsx    # /home/notifications route
│   │
│   ├── boxes/                   # Content boxes feature
│   │   ├── _layout.tsx          # Boxes stack layout
│   │   ├── index.tsx            # /boxes route (list view)
│   │   ├── [id].tsx            # /boxes/[id] route (detail view)
│   │   ├── [id]/               # Nested box operations
│   │   │   ├── edit.tsx         # /boxes/[id]/edit route
│   │   │   ├── ideas.tsx        # /boxes/[id]/ideas route
│   │   │   ├── scripts.tsx      # /boxes/[id]/scripts route
│   │   │   └── publish.tsx      # /boxes/[id]/publish route
│   │   └── create.tsx           # /boxes/create route
│   │
│   ├── progress/                # Progress tracking feature
│   │   ├── _layout.tsx          # Progress stack layout
│   │   ├── index.tsx            # /progress route (overview)
│   │   ├── daily.tsx            # /progress/daily route
│   │   ├── weekly.tsx           # /progress/weekly route
│   │   └── analytics.tsx        # /progress/analytics route
│   │
│   └── profile/                 # Profile & settings feature
│       ├── _layout.tsx          # Profile stack layout
│       ├── index.tsx            # /profile route (main profile)
│       ├── settings.tsx         # /profile/settings route
│       ├── subscription.tsx     # /profile/subscription route
│       ├── library.tsx          # /profile/library route
│       ├── help.tsx             # /profile/help route
│       └── about.tsx            # /profile/about route
│
└── (modals)/                    # Modal route group
    ├── add-content.tsx          # Modal: /add-content
    ├── box-detail.tsx           # Modal: /box-detail
    ├── audio-recorder.tsx       # Modal: /audio-recorder
    └── upgrade.tsx              # Modal: /upgrade

src/                              # Non-routing code
├── components/                   # Reusable UI components
│   ├── ui/                      # Base design system components
│   │   ├── Button.tsx           # Primary button component with variants
│   │   ├── Card.tsx             # Container card component with shadow/styling
│   │   ├── Input.tsx            # Text input component with validation states
│   │   ├── Modal.tsx            # Modal dialog component with backdrop
│   │   ├── Text.tsx             # Typography component with size/color variants
│   │   ├── Icon.tsx             # Icon system component (SF Symbols + Vector Icons)
│   │   ├── ProgressBar.tsx      # Progress display component with animations
│   │   ├── FloatingButton.tsx   # Floating action button with positioning
│   │   ├── ThemeToggle.tsx      # Theme switcher component (light/dark)
│   │   ├── CopyButton.tsx       # Copy-to-clipboard button with feedback
│   │   ├── LoadingSpinner.tsx   # Loading state component with text support
│   │   ├── FilterToggle.tsx     # Filter toggle component for lists
│   │   └── index.ts             # Barrel exports for all UI components
│   │
│   ├── forms/                   # Form-specific components
│   │   ├── AuthForm.tsx         # Authentication form (login/signup)
│   │   ├── BoxForm.tsx          # Box creation/editing form
│   │   ├── SettingsForm.tsx     # User settings/preferences form
│   │   └── SocialLoginButton.tsx # Social authentication buttons
│   │
│   ├── media/                   # Media-related components
│   │   ├── AudioPlayer.tsx      # Audio playback component with controls
│   │   ├── AudioRecorder.tsx    # Audio recording component with waveform
│   │   ├── AudioControls.tsx    # Unified audio control interface
│   │   └── Waveform.tsx         # Audio waveform visualization component
│   │
│   └── features/                # Feature-specific business logic components
│       ├── home/                # Home screen specific components
│       │   ├── TodayTargetCard.tsx     # Daily target progress card
│       │   ├── QuickActions.tsx        # Quick action buttons (create box, etc)
│       │   ├── RecentBoxes.tsx         # Recently accessed boxes list
│       │   └── FloatingAddButton.tsx   # Floating add button for new content
│       │
│       ├── boxes/               # Content boxes feature components
│       │   ├── BoxCard.tsx             # Individual box card display
│       │   ├── ContentSection.tsx      # Box content section wrapper
│       │   ├── StatusChip.tsx          # Box status indicator chip
│       │   ├── IdeaCard.tsx            # Idea content card with audio support
│       │   ├── RoughScriptCard.tsx     # Rough script card with takes counter
│       │   ├── RefinedScriptCard.tsx   # AI-refined script card with versioning
│       │   ├── NotesCard.tsx           # Notes content card (plain style)
│       │   ├── BulletPointsCard.tsx    # Bullet points card for structured content
│       │   └── CaptionsCard.tsx        # Captions card for video/audio descriptions
│       │
│       ├── progress/            # Progress tracking feature components
│       │   ├── StreakCounter.tsx       # Daily streak counter with animations
│       │   ├── ChartView.tsx           # Progress charts and analytics
│       │   ├── Heatmap.tsx             # Activity heatmap visualization
│       │   └── AchievementBadge.tsx    # Achievement badges and rewards
│       │
│       └── profile/             # Profile and settings feature components
│           ├── AccountInfo.tsx         # User account information display
│           ├── SubscriptionCard.tsx    # Subscription status and billing
│           ├── LibraryGrid.tsx         # Content library grid layout
│           └── CelebrationModal.tsx    # Achievement celebration modal
│
├── hooks/                        # Custom React hooks for business logic
│   ├── useAuth.ts               # Authentication state management (login/logout/signup)
│   ├── useAudio.ts              # Audio recording/playback with permissions handling
│   ├── useBoxes.ts              # Content boxes CRUD operations and state management
│   ├── useProgress.ts           # Progress tracking, streaks, and analytics
│   ├── useQuota.ts              # Premium quota management and usage limits
│   ├── useTheme.ts              # Theme switching hook (light/dark mode persistence)
│   └── useStorage.ts            # Local/offline storage management (MMKV)
│
├── services/                     # External service integrations
│   ├── firebase/                # Firebase services
│   │   ├── auth.ts
│   │   ├── firestore.ts
│   │   ├── analytics.ts
│   │   └── index.ts
│   ├── ai/                      # AI service integration
│   │   ├── gemini.ts
│   │   ├── transcription.ts
│   │   └── content-generation.ts
│   ├── audio/                   # Audio services
│   │   ├── recorder.ts
│   │   ├── player.ts
│   │   └── transcription.ts
│   └── storage/                 # Storage services
│       ├── mmkv.ts
│       ├── file-system.ts
│       └── cloud-sync.ts
│
├── store/                        # State management (Zustand)
│   ├── auth-store.ts            # Authentication state
│   ├── boxes-store.ts           # Boxes data state
│   ├── progress-store.ts        # Progress tracking state
│   ├── preferences-store.ts     # User preferences
│   └── index.ts                 # Store composition
│
├── types/                        # TypeScript type definitions
│   ├── auth.ts                  # Authentication types
│   ├── boxes.ts                 # Box & content types
│   ├── progress.ts              # Progress tracking types
│   ├── api.ts                   # API response types
│   ├── navigation.ts            # Navigation types
│   └── global.ts                # Global type definitions
│
├── utils/                        # Utility functions
│   ├── constants.ts             # App constants
│   ├── validation.ts            # Zod schemas
│   ├── formatters.ts            # Data formatting
│   ├── permissions.ts           # Permission handling
│   ├── analytics.ts             # Analytics helpers
│   ├── logger.ts                # Logging utilities
│   └── deviceUtils.ts           # Device detection & responsive design
│
├── styles/                       # Styling & theming
│   ├── theme.ts                 # Tamagui theme configuration
│   ├── colors.ts                # Color palette
│   ├── typography.ts            # Typography scale
│   └── tokens.ts                # Design tokens

assets/                           # Expo static assets (root level)
    ├── images/
    ├── icons/
    ├── fonts/
    └── audio/

config/                           # Configuration files
├── firebase.ts                  # Firebase configuration
├── constants.ts                 # App-wide constants
└── env.ts                       # Environment variables

docs/                             # Documentation
├── app_structure/
├── api/
└── deployment/
```

## Navigation Architecture

### Route Group Strategy

**Authentication Flow**
```
(auth) group - Stack Navigator
├── signin → signup → forgot-password
└── Conditional redirect to (app) on auth success
```

**Main Application Flow**
```
(app) group - Tab Navigator with custom center button
├── home/     - Stack: index → notifications
├── boxes/    - Stack: index → [id] → [id]/edit,ideas,scripts,publish → create  
├── [CENTER]  - Custom floating action button → (modals)
├── progress/ - Stack: index → daily,weekly,analytics
└── profile/  - Stack: index → settings,subscription,library,help,about
```

**Modal System**
```
(modals) group - Modal presentation
├── add-content    - Content creation modal
├── box-detail     - Full-screen box viewer
├── audio-recorder - Recording interface
└── upgrade        - Premium subscription
```

### Layout Hierarchy

```typescript
// app/_layout.tsx - Root Layout
- Tamagui Theme Provider
- React Query Client
- Authentication Check
- Error Boundaries
- Global Providers

// app/(auth)/_layout.tsx - Auth Layout
- Stack Navigator
- Auth-specific styling
- No tabs/headers

// app/(app)/_layout.tsx - Main App Layout  
- Tab Navigator with custom center button
- Header configurations
- Tab bar styling

// Feature-level _layout.tsx files
- Stack navigators for each feature
- Feature-specific header options
- Conditional navigation based on state
```

## Component Architecture

### Component Categories

**1. Base UI Components (`src/components/ui/`)**
- Atomic design system components
- Tamagui-based styling
- TypeScript interfaces for props
- Consistent API across components

**2. Feature Components (`src/components/features/`)**
- Business logic components
- Feature-specific functionality
- Composed from base UI components
- Connected to state management

**3. Form Components (`src/components/forms/`)**
- React Hook Form integration
- Zod validation schemas
- Reusable form patterns
- Error handling and validation

**4. Media Components (`src/components/media/`)**
- Audio recording/playback
- File handling
- Waveform visualization
- iOS-specific audio components

### Component Best Practices

```typescript
// Example: Feature component structure
// src/components/features/boxes/BoxCard.tsx

import { Box, Card, Text } from '@tamagui/core'
import { StatusChip } from '@/components/ui'
import { useBoxes } from '@/hooks'
import { Box as BoxType } from '@/types'

interface BoxCardProps {
  box: BoxType
  onPress: (id: string) => void
  variant?: 'default' | 'compact'
}

export function BoxCard({ box, onPress, variant = 'default' }: BoxCardProps) {
  const { updateBox } = useBoxes()
  
  return (
    <Card
      pressable
      onPress={() => onPress(box.id)}
      animation="quick"
      scale={0.97}
      hoverStyle={{ scale: 0.98 }}
      pressStyle={{ scale: 0.95 }}
    >
      <Card.Header>
        <Text fontSize="$4" fontWeight="600">
          {box.title}
        </Text>
        <StatusChip status={box.status} />
      </Card.Header>
      
      {variant === 'default' && (
        <Card.Footer>
          {/* Progress indicator, actions, etc. */}
        </Card.Footer>
      )}
    </Card>
  )
}
```

## State Management Strategy

### Store Architecture (Zustand)

```typescript
// src/store/boxes-store.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Box, Idea, Script } from '@/types'

interface BoxesState {
  boxes: Box[]
  currentBox: Box | null
  
  // Actions
  createBox: (box: Omit<Box, 'id'>) => void
  updateBox: (id: string, updates: Partial<Box>) => void
  deleteBox: (id: string) => void
  setCurrentBox: (id: string | null) => void
  
  // Content actions
  addIdea: (boxId: string, idea: Omit<Idea, 'id'>) => void
  updateIdea: (boxId: string, ideaId: string, updates: Partial<Idea>) => void
  convertIdeaToScript: (boxId: string, ideaId: string) => void
}

export const useBoxesStore = create<BoxesState>()(
  persist(
    (set, get) => ({
      boxes: [],
      currentBox: null,
      
      createBox: (boxData) =>
        set((state) => ({
          boxes: [...state.boxes, { ...boxData, id: generateId() }],
        })),
      
      updateBox: (id, updates) =>
        set((state) => ({
          boxes: state.boxes.map((box) =>
            box.id === id ? { ...box, ...updates } : box
          ),
        })),
      
      // ... other actions
    }),
    {
      name: 'boxes-storage',
      storage: createMMKVStorage(), // Custom MMKV adapter
    }
  )
)
```

## Data Architecture

### Type System

```typescript
// src/types/boxes.ts
export interface Box {
  id: string
  title: string
  status: BoxStatus
  createdAt: number
  updatedAt: number
  
  // Content sections
  ideas: Idea[]
  roughScripts: RoughScript[]
  refinedScripts: RefinedScript[]
  bulletPoints: BulletPoint[]
  captions: Caption[]
  notes: Note[]
  
  // Metadata
  tags: string[]
  priority: 'low' | 'medium' | 'high'
  dueDate?: number
  progress: BoxProgress
}

export type BoxStatus = 
  | 'idea' 
  | 'scripted' 
  | 'shot' 
  | 'edited' 
  | 'posted' 
  | 'archived'

export interface BoxProgress {
  currentStage: number // 0-5
  stagesComplete: boolean[]
  percentage: number
}

// Audio content types
export interface AudioClip {
  id: string
  fileName: string        // Local file path
  transcript?: string     // iOS SFSpeechRecognizer result
  duration: number        // In seconds
  waveform?: number[]     // Waveform data for visualization
  createdAt: number
}

export interface Idea {
  id: string
  title?: string
  textContent?: string
  audioClips: AudioClip[]
  createdAt: number
  tags: string[]
}
```

### Service Layer Pattern

```typescript
// src/services/boxes/box-service.ts
export class BoxService {
  static async createBox(boxData: CreateBoxData): Promise<Box> {
    // 1. Validate data
    const validatedData = createBoxSchema.parse(boxData)
    
    // 2. Create local entity
    const box: Box = {
      ...validatedData,
      id: generateId(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }
    
    // 3. Save to local storage (MMKV)
    await StorageService.saveBox(box)
    
    // 4. Sync to Firebase (background)
    FirebaseService.syncBox(box).catch(handleSyncError)
    
    // 5. Update analytics
    AnalyticsService.track('box_created', {
      status: box.status,
      hasAudio: box.ideas.some(idea => idea.audioClips.length > 0)
    })
    
    return box
  }
  
  static async convertIdeaToScript(
    boxId: string, 
    ideaId: string
  ): Promise<RoughScript> {
    // Business logic for content conversion
    const box = await this.getBox(boxId)
    const idea = box.ideas.find(i => i.id === ideaId)
    
    if (!idea) throw new Error('Idea not found')
    
    const script: RoughScript = {
      id: generateId(),
      sourceIdeaId: ideaId,
      textDraft: idea.textContent,
      audioClips: [...idea.audioClips],
      createdAt: Date.now(),
    }
    
    // Update box and sync
    await this.updateBox(boxId, {
      roughScripts: [...box.roughScripts, script],
      status: 'scripted',
      updatedAt: Date.now(),
    })
    
    return script
  }
}
```

## Performance & Scalability

### Code Splitting Strategy

```typescript
// Lazy load heavy features
const BoxDetailModal = lazy(() => import('@/components/modals/BoxDetailModal'))
const AudioRecorder = lazy(() => import('@/components/media/AudioRecorder'))

// Route-level code splitting (automatic with Expo Router)
// Heavy features like analytics charts load only when needed
```

### Optimization Patterns

**1. Virtual Lists for Large Data**
```typescript
// Use FlashList for performance with large box lists
import { FlashList } from '@shopify/flash-list'

function BoxList({ boxes }: BoxListProps) {
  return (
    <FlashList
      data={boxes}
      renderItem={({ item }) => <BoxCard box={item} />}
      estimatedItemSize={120}
      getItemType={(item) => item.status} // Optimize for different heights
    />
  )
}
```

**2. Optimistic Updates**
```typescript
function useOptimisticBoxUpdate() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: BoxService.updateBox,
    onMutate: async ({ id, updates }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['boxes'] })
      
      // Optimistically update
      queryClient.setQueryData(['boxes'], (old: Box[]) =>
        old.map(box => box.id === id ? { ...box, ...updates } : box)
      )
    },
    onError: (err, variables, context) => {
      // Rollback on error
      queryClient.setQueryData(['boxes'], context?.previousBoxes)
    },
  })
}
```

**3. Background Sync Strategy**
```typescript
// Background sync for offline-first experience
class SyncService {
  static async syncPendingChanges() {
    const pendingChanges = await StorageService.getPendingChanges()
    
    for (const change of pendingChanges) {
      try {
        await this.syncChange(change)
        await StorageService.markChangeSynced(change.id)
      } catch (error) {
        // Retry logic, exponential backoff
        await this.scheduleRetry(change)
      }
    }
  }
}
```

## Testing Strategy

### Component Testing
```typescript
// src/components/features/boxes/__tests__/BoxCard.test.tsx
import { render, fireEvent } from '@testing-library/react-native'
import { BoxCard } from '../BoxCard'

describe('BoxCard', () => {
  it('should call onPress with box id when tapped', () => {
    const onPress = jest.fn()
    const box = createMockBox({ id: 'test-id' })
    
    const { getByRole } = render(<BoxCard box={box} onPress={onPress} />)
    
    fireEvent.press(getByRole('button'))
    
    expect(onPress).toHaveBeenCalledWith('test-id')
  })
})
```

### Integration Testing
```typescript
// Integration tests for full user flows
describe('Box Creation Flow', () => {
  it('should create box, add idea, and convert to script', async () => {
    // Test the complete user journey
    const user = userEvent.setup()
    
    // 1. Navigate to create box
    await user.press(screen.getByText('Add Content'))
    await user.press(screen.getByText('Create Box'))
    
    // 2. Fill form and submit
    await user.type(screen.getByLabelText('Title'), 'Test Box')
    await user.press(screen.getByText('Create'))
    
    // 3. Add idea
    await user.press(screen.getByText('Add Idea'))
    await user.type(screen.getByLabelText('Idea'), 'Test idea content')
    
    // 4. Convert to script
    await user.press(screen.getByText('Convert to Script'))
    
    // Assertions
    expect(screen.getByText('Test Box')).toBeVisible()
    expect(screen.getByText('Scripted')).toBeVisible()
  })
})
```

## Deployment & Build Strategy

### Environment Configuration
```typescript
// config/env.ts
const env = {
  development: {
    API_URL: 'http://localhost:3000',
    FIREBASE_CONFIG: devFirebaseConfig,
    ANALYTICS_ENABLED: false,
  },
  staging: {
    API_URL: 'https://staging-api.coreate.com',
    FIREBASE_CONFIG: stagingFirebaseConfig, 
    ANALYTICS_ENABLED: true,
  },
  production: {
    API_URL: 'https://api.coreate.com',
    FIREBASE_CONFIG: prodFirebaseConfig,
    ANALYTICS_ENABLED: true,
  },
}

export default env[process.env.NODE_ENV || 'development']
```

### Build Optimization
```javascript
// app.config.js
module.exports = {
  expo: {
    name: "Coreate",
    plugins: [
      "expo-router",
      ["@react-native-firebase/app"],
      ["expo-build-properties", {
        ios: {
          newArchEnabled: true, // Enable New Architecture
        },
      }],
    ],
    extra: {
      router: {
        origin: false, // Disable web origin for mobile-only app
      },
    },
    updates: {
      url: "https://u.expo.dev/[project-id]", // OTA updates
    },
  },
}
```

## Future Scalability Considerations

### Micro-Frontend Architecture
- Feature-based module federation
- Independent deployments per feature
- Shared component library

### Advanced State Management
- Redux Toolkit Query for complex API scenarios  
- Jotai for fine-grained reactivity
- Server state vs client state separation

### Performance Monitoring
- Sentry for error tracking
- Custom performance metrics
- Bundle size monitoring

### Accessibility & Internationalization
- Screen reader support
- Multi-language support structure
- RTL language support

This architecture provides a solid foundation that scales from MVP to enterprise while maintaining code quality, developer experience, and performance standards expected in 2025.