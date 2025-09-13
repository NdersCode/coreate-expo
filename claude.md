# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

You are a professional developer, that has the internet as his space to check for reference an help when needed. Always check /Users/goodnessnder/Downloads/App/CoreateExpo/docs, so that you won't stray away from the path. If we make any changes or update and if affects any document in /Users/goodnessnder/Downloads/App/CoreateExpo/docs, update it to reflect

# Content Creator App Development Guide

## What is Content Creator App?

Content Creator App is a productivity tool designed specifically for content creators who want to organize their creative process from initial idea to published content. Instead of scattered notes, voice memos in different apps, and chaotic workflows, this app provides a structured system that guides creators through each step of content creation.

### The Problem We Solve
- **Scattered Ideas**: Creators have ideas everywhere - voice memos, random notes, different apps
- **Disorganized Workflow**: No clear path from idea to finished content
- **Manual Transcription**: Time wasted transcribing voice recordings manually
- **Script Refinement**: Raw ideas need polishing but creators lack writing assistance
- **Content Planning**: Hard to track progress and maintain consistency

### The Solution: Box-Based Content Organization
Each "Box" represents one piece of content (video, blog post, social media series) and contains everything related to that content:

- **Ideas**: Initial thoughts (text or voice recordings with auto-transcription)
- **Rough Scripts**: First draft attempts with multiple "takes" 
- **Refined Scripts**: AI-polished versions ready for production
- **Bullet Points**: Key talking points for filming/recording
- **Captions & Hashtags**: Platform-specific social media content
- **Notes**: Miscellaneous thoughts and reminders

### Key Workflows

**1. Capture Ideas Quickly**
- Voice record ideas on the go → Auto-transcribe with iOS Speech Recognition
- Add text notes and thoughts
- Build an "Idea Pool" for brainstorming

**2. Structured Content Development**
- Convert promising ideas into Boxes
- Develop rough scripts (multiple versions/takes allowed)
- Use AI (Gemini) to refine and polish scripts
- Generate bullet points for easier filming
- Create platform-specific captions and hashtags

**3. Progress Tracking**
- Visual status tracking: Idea → Scripted → Shot → Edited → Posted → Archived
- Daily/weekly/monthly progress tracking with streaks
- Target setting and achievement tracking

**4. Monetization Model**
- **Free Tier**: 2 Boxes, 12 AI refinements/month, basic features
- **Premium**: $2.99/month ($24.99/year) - Unlimited everything plus export features

### Technical Implementation
- **Platform**: iOS-first React Native app
- **Audio**: Local storage only (privacy-focused), iOS native recording
- **AI**: Gemini API for script refinement and hashtag research  
- **Backend**: Firebase (Auth, Firestore, Analytics)
- **Offline-First**: Core functionality works without internet

## Development Commands

### Getting Started
```bash
# Install dependencies
npm install

# Start development server (choose platform)
npm run start         # Start Expo dev server
npm run ios          # Start with iOS simulator
npm run android      # Start with Android emulator
npm run web          # Start web version
```

### Project Structure & Architecture

**Navigation**: Expo Router with file-based routing structure in `app/` directory
- `app/(auth)/` - Authentication flows (signin, signup, forgot-password)
- `app/(app)/` - Main app with tab navigation (home, boxes, progress, profile)
- `app/(modals)/` - Modal screens (audio-recorder, upgrade, box-detail)

**State Management**:
- Global state via zustand stores in `src/store/`
- Server state via React Query (`@tanstack/react-query`)
- Local storage via MMKV (`react-native-mmkv`)

**UI System**: Tamagui-based design system with custom purple theme
- Components in `src/components/` organized by type (ui, features, forms, media)
- Custom theme configuration in `tamagui.config.ts`

**Key Services**:
- `src/services/firebase/` - Authentication, Firestore, Analytics
- `src/services/ai/` - Gemini AI integration for script refinement
- `src/services/audio/` - Recording, playback, transcription
- `src/services/storage/` - Local file management with MMKV

### Firebase Integration
This app uses Firebase for backend services:
- Authentication with Google Sign-in
- Firestore for user data and content storage
- Analytics for user behavior tracking
- Requires `GoogleService-Info.plist` in project root (not committed)

## Documentation Structure
- **[Complete App Structure](docs/app_structure/complete_app_structure.md)** - Detailed screen layouts, navigation, and component architecture
- **[Theme System](docs/theme_system.md)** - Dark & Light mode implementation with responsive design considerations
- **[Monetization Model](docs/monetization_model.md)** - Free vs Premium tiers, limits, and upgrade incentives
- **[Library System](docs/library_system.md)** - Idea Pool, Hashtag Research, and Text Snippets functionality
- **[Technical Architecture](docs/technical_architecture.md)** - Dependencies, project structure, and performance optimizations
- **[Gemini AI Integration](docs/gemini_ai_integration.md)** - AI prompts, quota management, and cost optimization
- **[Authentication & Onboarding](docs/authentication_onboarding.md)** - Sign up/in flows, email verification, guided tour, and Resend email integration
- **[User Experience Flows](docs/user_experience_flows.md)** - Complete user journeys, error states, offline experience, and premium upgrade psychology
- **[Payment & Subscription System](docs/payment_subscription_system.md)** - iOS IAP integration, subscription management, revenue analytics, and lifecycle emails
- **[Firebase Backend Structure](docs/firebase_backend_structure.md)** - Complete Firestore database schema, security rules, Cloud Functions, and local storage architecture
- **[Offline & Online Mode](docs/offline_online_mode.md)** - Complete offline-first architecture, sync strategies, conflict resolution, and connection management
- **[Development Setup](docs/development_setup.md)** - Complete environment setup, project initialization, dependencies, and build configuration

## Development Roadmap
1. **Environment Setup** - See [Development Setup](docs/development_setup.md)
2. **Authentication Flow** - See [Authentication & Onboarding](docs/authentication_onboarding.md)
3. **Core Navigation** - See [Complete App Structure](docs/app_structure/complete_app_structure.md)
4. **Box System** - Content creation workflow with AI integration
5. **Premium Features** - See [Payment & Subscription System](docs/payment_subscription_system.md)
6. **Polish & Launch** - UI refinement and App Store submission

## Key Technical Decisions
- **Local Audio Storage**: No cloud storage in v1, transcripts only in Firebase
- **AI Integration**: Gemini API for script refinement and hashtag research
- **Freemium Model**: 2 boxes free, unlimited premium ($2.99/month, $24.99/year)
- **iOS First**: React Native with native iOS components (AVAudioRecorder, SFSpeechRecognizer)
- **Offline-First**: Core functionality works without internet connection

## Core Dependencies & Architecture

**UI & Performance**:
- `@tamagui/core` - Design system with compile-time optimizations
- `@shopify/flash-list` - High-performance list rendering
- `@shopify/react-native-skia` - Custom graphics and animations
- `react-native-reanimated` - 60fps animations on UI thread

**State & Data Management**:
- `zustand` - Global state management (stores in `src/store/`)
- `@tanstack/react-query` - Server state caching and synchronization
- `react-native-mmkv` - Fast local storage for offline-first data

**Navigation & Forms**:
- `expo-router` - File-based routing system
- `react-hook-form` + `@hookform/resolvers` + `zod` - Form handling with validation

**Firebase Services**:
- `@react-native-firebase/auth` - Authentication with Google Sign-in
- `@react-native-firebase/firestore` - Document database for user content
- `@react-native-firebase/analytics` - User behavior tracking

**Audio & Media**:
- `react-native-audio-recorder-player` - Audio recording and playback
- `react-native-permissions` - Runtime permissions for microphone access
- `react-native-fs` - File system operations for audio storage

**Development Patterns**:
- Components organized by domain (`ui/`, `features/`, `forms/`, `media/`)
- Services layer for external APIs (`firebase/`, `ai/`, `audio/`, `storage/`)
- Type-safe forms with Zod schemas in `src/utils/validation.ts`
- Custom hooks for cross-component logic (`useAuth`, `useAudio`, `useBoxes`)