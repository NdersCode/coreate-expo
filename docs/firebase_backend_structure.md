# Firebase Backend Structure

## Database Architecture Overview

The Content Creator App uses Firebase as its backend infrastructure, with Firestore as the primary database, Firebase Auth for authentication, and Firebase Analytics for user behavior tracking.

**Key Design Principles:**

- **User-scoped data isolation** - Each user's data is completely separate
- **Offline-first architecture** - Audio files stored locally, only transcripts in cloud
- **Scalable structure** - Collections designed for efficient queries and growth
- **Security-focused** - Strict access controls and data validation

## Complete Firestore Database Structure

### User Profile & Authentication

```
/users/{uid}
├── uid: string                    # Firebase Auth user ID
├── name: string                   # User's display name
├── email: string                  # User's email address
├── contentNiches: string[]        # Selected content categories
├── createdAt: timestamp           # Account creation date
├── emailVerified: boolean         # Email verification status
├── isPremium: boolean             # Premium subscription status
├── premiumStartDate?: timestamp   # When premium started (if applicable)
├── authProvider: string           # 'email' | 'google' | 'apple'
└── lastActiveAt: timestamp        # Last app usage
```

### User Subscription & Quota Tracking

```
/users/{uid}/subscription
├── subscriptionId?: string        # Platform-specific subscription ID
├── subscriptionStatus: string     # 'active' | 'expired' | 'cancelled' | 'grace_period'
├── currentPeriodStart: timestamp  # Current billing cycle start
├── currentPeriodEnd: timestamp    # Current billing cycle end
├── cancelAtPeriodEnd: boolean     # User cancelled but still has access
└── platform: string              # 'ios'

/users/{uid}/quota/{month}         # Month in YYYY-MM format
├── aiConversions: number          # AI conversions used this month
├── hashtagQueries: number         # Hashtag research queries used
├── boxCount: number               # Current active box count
├── ideaPoolCount: number          # Current idea pool count
├── resetDate: timestamp           # When quota resets
└── lastUpdated: timestamp         # Last quota update
```

### Box System (Core Content Structure)

```
/users/{uid}/boxes/{boxId}
├── id: string                     # Unique box identifier
├── title: string                  # Auto-generated or user-edited title
├── status: string                 # 'idea' | 'scripted' | 'shot' | 'edited' | 'posted' | 'archived'
├── createdAt: timestamp           # Box creation date
├── updatedAt: timestamp           # Last modification date
├── isArchived: boolean            # Archived status (separate from status)
└── progressStep: number           # 1-5 representing completion stage
```

#### Ideas within Boxes

```
/users/{uid}/boxes/{boxId}/ideas/{ideaId}
├── id: string                     # Unique idea identifier
├── title?: string                 # Optional idea title
├── text?: string                  # Text-based idea content
├── audioClips: AudioClip[]        # Array of audio recordings
├── createdAt: timestamp           # Idea creation date
└── updatedAt: timestamp           # Last modification date

AudioClip Interface:
├── fileName: string               # Local file path on device
├── transcript: string             # iOS SFSpeechRecognizer output
├── duration: number               # Recording length in seconds
└── createdAt: timestamp           # Recording timestamp
```

#### Rough Scripts

```
/users/{uid}/boxes/{boxId}/roughScripts/{roughId}
├── id: string                     # Unique rough script identifier
├── title?: string                 # Optional script title
├── sourceIdeaId?: string          # If converted from an idea
├── audioClips: AudioClip[]        # Multiple "takes" allowed
├── textDraft?: string             # Written script content
├── createdAt: timestamp           # Script creation date
└── updatedAt: timestamp           # Last modification date
```

#### Refined Scripts (AI-Enhanced)

```
/users/{uid}/boxes/{boxId}/refinedScripts/{refinedId}
├── id: string                     # Unique refined script identifier
├── sourceRoughId: string          # Reference to source rough script
├── text: string                   # AI-refined script content
├── version: number                # v1, v2, v3... for multiple versions
├── aiPromptUsed: string           # Which Gemini prompt was used
├── createdAt: timestamp           # Refinement creation date
└── generatedBy: string            # 'gemini-pro' | 'user-edited'
```

#### Bullet Points

```
/users/{uid}/boxes/{boxId}/bulletPoints/{bulletId}
├── id: string                     # Unique bullet points identifier
├── sourceRefinedId: string        # Reference to source refined script
├── items: BulletItem[]            # Array of bullet point items
├── createdAt: timestamp           # Generation date
└── updatedAt: timestamp           # Last modification date

BulletItem Interface:
├── text: string                   # Bullet point content
├── completed: boolean             # Checkbox state for filming
└── order: number                  # Display order
```

#### Captions & Hashtags

```
/users/{uid}/boxes/{boxId}/captionFiles/{captionId}
├── id: string                     # Unique caption file identifier
├── sourceRefinedId: string        # Reference to source refined script
├── cards: PlatformCard[]          # Platform-specific versions
├── createdAt: timestamp           # Generation date
└── updatedAt: timestamp           # Last modification date

PlatformCard Interface:
├── platform: string               # 'instagram' | 'tiktok' | 'youtube' | 'twitter'
├── caption: string                # Platform-optimized caption
├── hashtags: string[]             # Relevant hashtags
├── charCount: number              # Character count for platform limits
└── aiGenerated: boolean           # True if AI-generated, false if user-created
```

#### Notes (Freeform Content)

```
/users/{uid}/boxes/{boxId}/notes/{noteId}
├── id: string                     # Unique note identifier
├── text: string                   # Note content
├── createdAt: timestamp           # Note creation date
└── updatedAt: timestamp           # Last modification date
```

### Library System

#### Idea Pool (Brainstorming Space)

```
/users/{uid}/ideaPool/{ideaId}
├── id: string                     # Unique idea identifier
├── text?: string                  # Text-based idea
├── audioClips: AudioClip[]        # Voice memo recordings
├── createdAt: timestamp           # Idea creation date
├── archived: boolean              # If user archived the idea
└── convertedToBoxId?: string      # If converted to a Box, reference ID
```

#### Hashtag Collections

```
/users/{uid}/hashtagCollections/{collectionId}
├── id: string                     # Unique collection identifier
├── name: string                   # Collection name (e.g., "Tech Content")
├── hashtags: string[]             # Array of hashtags
├── topic: string                  # Original research topic
├── createdAt: timestamp           # Collection creation date
├── aiGenerated: boolean           # True if from AI research
└── usageCount: number             # How often user copied these hashtags
```

#### Text Snippets (Reusable Content)

```
/users/{uid}/textSnippets/{snippetId}
├── id: string                     # Unique snippet identifier
├── title: string                  # Snippet title/name
├── content: string                # Snippet text content
├── category: string               # 'intro' | 'outro' | 'cta' | 'transition' | 'custom'
├── createdAt: timestamp           # Snippet creation date
├── updatedAt: timestamp           # Last modification date
└── usageCount: number             # How often snippet was used
```

#### Library Usage Tracking

```
/users/{uid}/libraryUsage/{month}  # Month in YYYY-MM format
├── hashtagQueries: number         # AI hashtag research queries used
├── hashtagQueriesLimit: number    # Monthly limit (4 free, unlimited premium)
├── lastHashtagQuery: timestamp    # Last query timestamp
└── resetDate: timestamp           # When usage resets
```

### Progress Tracking System

#### Daily Activity Logs

```
/users/{uid}/dailyLogs/{date}      # Date in YYYY-MM-DD format
├── date: string                   # Log date
├── didIdeate: boolean            # Created ideas or brainstormed
├── didScript: boolean            # Worked on rough/refined scripts
├── didPost: boolean              # Marked content as posted
├── boxesWorkedOn: string[]       # Array of box IDs touched today
├── aiConversionsUsed: number     # AI features used today
└── createdAt: timestamp          # Log creation timestamp
```

#### User Targets & Goals

```
/users/{uid}/targets               # Single document, not collection
├── dailyDoneGoal: number         # Daily completion target
├── weeklyScripts: number         # Weekly script creation goal
├── weeklyPosts: number           # Weekly posting goal
├── monthlyIdeas: number          # Monthly ideation goal
├── monthlyPosts: number          # Monthly publishing goal
├── currentStreak: number         # Current daily streak count
├── longestStreak: number         # Best streak achieved
└── lastUpdated: timestamp        # Last targets modification
```

### Global Collections (Not User-Scoped)

#### User Feedback

```
/feedback/{feedbackId}
├── id: string                     # Unique feedback identifier
├── userId?: string                # Optional user reference (can be anonymous)
├── category: string               # 'bug' | 'feature_request' | 'general' | 'billing'
├── message: string                # Feedback content
├── appVersion: string             # App version when submitted
├── deviceInfo: string             # Device/OS information
├── createdAt: timestamp           # Feedback submission date
└── status: string                 # 'new' | 'reviewed' | 'resolved' | 'closed'
```

#### AI Usage Analytics (Optional)

```
/aiUsageMetrics/{date}             # Daily aggregated metrics
├── date: string                   # Metrics date
├── totalConversions: number       # Total AI conversions across all users
├── totalHashtagQueries: number    # Total hashtag research queries
├── averageResponseTime: number    # Average AI response time
└── errorRate: number              # Percentage of failed AI requests
```

## Firebase Security Rules

### Complete Firestore Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Users can only access their own user document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // All user-scoped subcollections
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // Global feedback collection - authenticated users can create
    match /feedback/{feedbackId} {
      allow create: if request.auth != null;
      // Only admins can read/update feedback (add admin role check)
      allow read, update: if request.auth != null &&
        exists(/databases/$(database)/documents/admins/$(request.auth.uid));
    }

    // AI usage metrics - read only for admins
    match /aiUsageMetrics/{date} {
      allow read: if request.auth != null &&
        exists(/databases/$(database)/documents/admins/$(request.auth.uid));
    }
  }
}
```

### Firebase Auth Configuration

```javascript
// Additional claims for premium users
const setCustomUserClaims = async (uid, isPremium) => {
  await admin.auth().setCustomUserClaims(uid, {
    premium: isPremium,
    premiumSince: isPremium ? new Date().toISOString() : null,
  });
};
```

## Local Storage Architecture (MMKV)

### Audio File Organization

```
iOS Documents Directory:
Coreate/
└── {userId}/
    └── audio/
        ├── boxes/
        │   └── {boxId}/
        │       ├── ideas/
        │       │   ├── {ideaId}_clip1.m4a
        │       │   └── {ideaId}_clip2.m4a
        │       └── rough_scripts/
        │           ├── {scriptId}_take1.m4a
        │           └── {scriptId}_take2.m4a
        └── idea_pool/
            ├── {ideaId}_recording1.m4a
            └── {ideaId}_recording2.m4a
```

### MMKV Key Structure

```typescript
// Cache keys for offline-first functionality
const MMKV_KEYS = {
  // User data caching
  USER_PROFILE: `user_profile_${userId}`,
  USER_SUBSCRIPTION: `user_subscription_${userId}`,

  // Content caching
  BOXES_LIST: `boxes_list_${userId}`,
  BOX_DETAILS: `box_details_${boxId}`,
  IDEA_POOL: `idea_pool_${userId}`,

  // UI state persistence
  CURRENT_BOX_ID: "current_box_id",
  ONBOARDING_COMPLETED: "onboarding_completed",

  // Offline draft storage
  DRAFT_IDEA: `draft_idea_${boxId}`,
  DRAFT_SCRIPT: `draft_script_${scriptId}`,

  // App preferences
  THEME_MODE: "theme_mode",
  NOTIFICATION_SETTINGS: "notification_settings",
};
```

## Firebase Cloud Functions

### Subscription Management

```typescript
// Handle subscription events from Apple
export const handleSubscriptionWebhook = functions.https.onRequest(
  async (req, res) => {
    const { type, data } = req.body;

    switch (type) {
      case "subscription_created":
        await updateUserPremiumStatus(data.user_id, true);
        await resetUserQuota(data.user_id);
        break;

      case "subscription_cancelled":
        await scheduleDowngrade(data.user_id, data.expiry_date);
        break;
    }

    res.status(200).send("OK");
  }
);
```

### AI Usage Quota Management

```typescript
export const checkAndUpdateQuota = functions.firestore
  .document("/users/{userId}/boxes/{boxId}/refinedScripts/{scriptId}")
  .onCreate(async (snap, context) => {
    const { userId } = context.params;
    const user = await getUser(userId);

    if (!user.isPremium) {
      await incrementQuotaUsage(userId, "ai_conversion");
    }
  });
```

### Daily Analytics Aggregation

```typescript
export const aggregateDailyMetrics = functions.pubsub
  .schedule("0 2 * * *") // Daily at 2 AM
  .onRun(async () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    // Aggregate user activity, AI usage, etc.
    await aggregateMetrics(yesterday);
  });
```

## Data Migration & Versioning

### Schema Version Tracking

```typescript
interface SchemaVersion {
  version: number;
  appliedAt: timestamp;
  description: string;
}

// Track schema changes for smooth updates
/metadata/schema_version
├── version: 1.0
├── appliedAt: timestamp
└── migrations_applied: string[]
```

### Migration Strategy

1. **Backward Compatible Changes**: Add new fields with default values
2. **Breaking Changes**: Implement gradual migration with app version checks
3. **Data Cleanup**: Remove deprecated fields after migration period

## Real-time Data Synchronization

### Critical Real-time Listeners

These collections require onSnapshot listeners for immediate UI updates:

#### 1. User Subscription Status

```typescript
// Essential for premium feature access
const useSubscriptionStatus = (userId: string) => {
  const [subscription, setSubscription] = useState(null);

  useEffect(() => {
    const unsubscribe = firestore()
      .doc(`/users/${userId}/subscription`)
      .onSnapshot((doc) => {
        setSubscription(doc.data());
        // Immediately update premium UI state
      });

    return unsubscribe;
  }, [userId]);

  return subscription;
};
```

#### 2. User Quota Tracking

```typescript
// Real-time quota updates for immediate limit enforcement
const useQuotaStatus = (userId: string) => {
  const [quota, setQuota] = useState(null);
  const currentMonth = new Date().toISOString().substring(0, 7); // YYYY-MM

  useEffect(() => {
    const unsubscribe = firestore()
      .doc(`/users/${userId}/quota/${currentMonth}`)
      .onSnapshot((doc) => {
        setQuota(doc.data());
        // Update UI quota indicators immediately
      });

    return unsubscribe;
  }, [userId, currentMonth]);

  return quota;
};
```

#### 3. Box List Updates

```typescript
// Real-time box updates for collaborative editing and status changes
const useBoxes = (userId: string) => {
  const [boxes, setBoxes] = useState([]);

  useEffect(() => {
    const unsubscribe = firestore()
      .collection(`/users/${userId}/boxes`)
      .where("isArchived", "==", false)
      .orderBy("updatedAt", "desc")
      .onSnapshot((snapshot) => {
        const boxList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setBoxes(boxList);
      });

    return unsubscribe;
  }, [userId]);

  return boxes;
};
```

#### 4. Box Content Updates

```typescript
// Real-time updates for active box content
const useBoxContent = (userId: string, boxId: string) => {
  const [boxContent, setBoxContent] = useState(null);

  useEffect(() => {
    if (!boxId) return;

    const unsubscribe = firestore()
      .doc(`/users/${userId}/boxes/${boxId}`)
      .onSnapshot((doc) => {
        setBoxContent({ id: doc.id, ...doc.data() });
      });

    return unsubscribe;
  }, [userId, boxId]);

  return boxContent;
};
```

### Non-Real-time Data (Regular Queries)

These collections can use regular queries with React Query caching:

#### 1. Daily Logs & Progress History

```typescript
// Historical data - fetch once and cache
const useProgressHistory = (userId: string) => {
  return useQuery(
    ["progress", userId],
    async () => {
      const logs = await firestore()
        .collection(`/users/${userId}/dailyLogs`)
        .orderBy("date", "desc")
        .limit(30)
        .get();

      return logs.docs.map((doc) => doc.data());
    },
    {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 30 * 60 * 1000, // 30 minutes
    }
  );
};
```

#### 2. Library Collections

```typescript
// Library data - fetch on demand and cache
const useHashtagCollections = (userId: string) => {
  return useQuery(["hashtag-collections", userId], async () => {
    const collections = await firestore()
      .collection(`/users/${userId}/hashtagCollections`)
      .orderBy("createdAt", "desc")
      .get();

    return collections.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  });
};
```

### Listener Management Best Practices

#### 1. Cleanup Listeners

```typescript
// Always cleanup listeners to prevent memory leaks
useEffect(() => {
  const unsubscribes = [];

  // Add multiple listeners
  unsubscribes.push(
    firestore().doc(`/users/${userId}`).onSnapshot(handleUserUpdate),
    firestore().doc(`/users/${userId}/subscription`).onSnapshot(handleSubUpdate)
  );

  // Cleanup all listeners
  return () => {
    unsubscribes.forEach((unsubscribe) => unsubscribe());
  };
}, [userId]);
```

#### 2. Error Handling

```typescript
const setupRealtimeListener = (userId: string) => {
  const unsubscribe = firestore()
    .doc(`/users/${userId}/subscription`)
    .onSnapshot(
      (doc) => {
        // Success handler
        setSubscription(doc.data());
      },
      (error) => {
        // Error handler
        console.error("Subscription listener error:", error);
        // Fallback to regular query
        fetchSubscriptionFallback(userId);
      }
    );

  return unsubscribe;
};
```

#### 3. Connection State Management

```typescript
// Monitor Firebase connection status
useEffect(() => {
  const connectedRef = firestore().doc(".info/connected");
  const unsubscribe = connectedRef.onSnapshot((snap) => {
    if (snap.data()?.connected) {
      setConnectionStatus("connected");
    } else {
      setConnectionStatus("disconnected");
      // Show offline indicator
    }
  });

  return unsubscribe;
}, []);
```

### Performance Considerations

#### 1. Selective Listening

```typescript
// Only listen to active/visible data
const useConditionalListener = (userId: string, isActive: boolean) => {
  useEffect(() => {
    if (!isActive) return; // Don't listen when tab/screen not active

    const unsubscribe = firestore()
      .collection(`/users/${userId}/boxes`)
      .onSnapshot(handleUpdate);

    return unsubscribe;
  }, [userId, isActive]);
};
```

#### 2. Batch Listener Updates

```typescript
// Debounce rapid updates to prevent UI thrashing
const useDebouncedListener = (userId: string) => {
  const [data, setData] = useState(null);
  const [debouncedData, setDebouncedData] = useState(null);

  useEffect(() => {
    const unsubscribe = firestore()
      .doc(`/users/${userId}`)
      .onSnapshot((doc) => {
        setData(doc.data()); // Update immediately
      });

    return unsubscribe;
  }, [userId]);

  // Debounce for expensive UI updates
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedData(data);
    }, 300);

    return () => clearTimeout(timer);
  }, [data]);

  return debouncedData;
};
```

## Performance Optimization

### Indexing Strategy

```javascript
// Firestore composite indexes needed for efficient queries
Indexes Required:
- users/{userId}/boxes: (status, updatedAt) DESC
- users/{userId}/boxes: (isArchived, updatedAt) DESC
- users/{userId}/dailyLogs: (date) DESC
- users/{userId}/ideaPool: (archived, createdAt) DESC
```

### Query Optimization

- Use pagination for large collections (boxes, idea pool)
- Implement proper offline caching with React Query
- Batch read operations where possible
- Use onSnapshot for critical real-time data only
- Regular queries for historical/static data

This comprehensive Firebase backend structure provides a scalable, secure, and efficient foundation for the Content Creator App, with proper real-time synchronization for immediate UI updates and optimal performance.
