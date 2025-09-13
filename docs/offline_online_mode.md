# Offline & Online Mode Documentation

## Overview

Content Creator App is designed with an **offline-first approach**, ensuring users can continue creating content even without internet connectivity. The app prioritizes local storage and graceful degradation, with intelligent sync when connectivity returns.

**Core Principle:** "Record first, sync later" - Audio recording and text editing never require internet connection.

## Offline vs Online Functionality

### ✅ Always Works Offline

#### 1. Audio Recording & Playback

```typescript
// Audio recording works completely offline
const recordAudio = async () => {
  // Uses iOS AVAudioRecorder - no internet needed
  const recording = await AudioRecorderPlayer.startRecording({
    outputPath: getLocalAudioPath(userId, boxId, ideaId),
    quality: "high",
  });

  // Save to local file system immediately
  await MMKV.setString(`audio_${ideaId}`, recording.path);
};

// Transcription queued for when online
const transcribeWhenOnline = (audioPath: string) => {
  const offlineQueue = MMKV.getString("transcription_queue") || "[]";
  const queue = JSON.parse(offlineQueue);
  queue.push({ audioPath, timestamp: Date.now() });
  MMKV.setString("transcription_queue", JSON.stringify(queue));
};
```

#### 2. Text Content Creation & Editing

```typescript
// All text operations work offline with local storage
const saveContentOffline = (content: any, contentType: string, id: string) => {
  // Immediate local save
  MMKV.setString(
    `${contentType}_${id}`,
    JSON.stringify({
      ...content,
      lastModified: Date.now(),
      pendingSync: true,
    })
  );

  // Add to sync queue
  const syncQueue = MMKV.getString("sync_queue") || "[]";
  const queue = JSON.parse(syncQueue);
  queue.push({ type: contentType, id, action: "update" });
  MMKV.setString("sync_queue", JSON.stringify(queue));
};

// Text editing for all content types
const offlineCapabilities = {
  ideas: { read: true, write: true, delete: true },
  roughScripts: { read: true, write: true, delete: true },
  refinedScripts: { read: true, write: true, delete: true }, // Existing ones
  bulletPoints: { read: true, write: true, delete: true },
  captions: { read: true, write: true, delete: true },
  notes: { read: true, write: true, delete: true },
  ideaPool: { read: true, write: true, delete: true },
};
```

#### 3. Navigation & UI

```typescript
// All navigation and UI interactions work offline
const offlineUI = {
  homeScreen: "Fully functional with cached data",
  boxesScreen: "Shows locally stored boxes",
  progressScreen: "Shows cached progress data",
  profileScreen: "Shows cached user info",
  boxDetails: "Full editing capabilities offline",
};
```

#### 4. Local Data Management

```typescript
// Box creation and management offline
const createBoxOffline = (boxData: BoxData) => {
  const boxId = generateUUID();
  const box = {
    ...boxData,
    id: boxId,
    createdAt: Date.now(),
    status: "idea",
    pendingSync: true,
  };

  MMKV.setString(`box_${boxId}`, JSON.stringify(box));

  // Add to boxes list
  const boxesList = JSON.parse(MMKV.getString("boxes_list") || "[]");
  boxesList.unshift(box);
  MMKV.setString("boxes_list", JSON.stringify(boxesList));
};
```

### ❌ Requires Internet Connection

#### 1. AI Features

```typescript
const aiRequiredFeatures = {
  scriptRefinement: "Gemini API call required",
  hashtagResearch: "Gemini API call required",
  bulletPointGeneration: "Gemini API call required",
  captionGeneration: "Gemini API call required",
};

// Queue AI operations for when online
const queueAIOperation = (operation: AIOperation) => {
  const aiQueue = MMKV.getString("ai_operation_queue") || "[]";
  const queue = JSON.parse(aiQueue);
  queue.push({
    ...operation,
    timestamp: Date.now(),
    retryCount: 0,
  });
  MMKV.setString("ai_operation_queue", JSON.stringify(queue));

  // Show user feedback
  showToast("AI operation queued - will process when back online");
};
```

#### 2. Authentication & Account Management

```typescript
const onlineRequiredAuth = {
  signUp: "Firebase Auth required",
  signIn: "Firebase Auth required",
  passwordReset: "Firebase Auth required",
  emailVerification: "Firebase Auth required",
  subscriptionManagement: "Payment provider APIs required",
};
```

#### 3. Cloud Sync & Backup

```typescript
const syncOperations = {
  firebaseSync: "Upload local changes to Firestore",
  quotaValidation: "Check current usage against limits",
  subscriptionStatus: "Verify premium status",
  progressSync: "Sync daily logs and streaks",
};
```

## Offline Storage Architecture

### Local File System Structure

```
iOS Documents Directory:
Coreate/
└── {userId}/
    ├── audio/                     # All audio recordings
    │   ├── boxes/{boxId}/
    │   │   ├── ideas/{ideaId}.m4a
    │   │   └── rough_scripts/{scriptId}.m4a
    │   └── idea_pool/{ideaId}.m4a
    ├── cache/                     # Cached images and assets
    └── temp/                      # Temporary processing files
```

### MMKV Storage Keys

```typescript
const OFFLINE_STORAGE_KEYS = {
  // User data caching
  USER_PROFILE: `user_${userId}`,
  USER_SUBSCRIPTION: `subscription_${userId}`,
  USER_QUOTA: `quota_${userId}`,

  // Content storage
  BOXES_LIST: `boxes_list_${userId}`,
  BOX_DETAILS: `box_${boxId}`,
  IDEA_POOL: `idea_pool_${userId}`,

  // Sync management
  SYNC_QUEUE: "sync_queue",
  AI_OPERATION_QUEUE: "ai_operation_queue",
  TRANSCRIPTION_QUEUE: "transcription_queue",
  FAILED_OPERATIONS: "failed_operations",

  // Offline state tracking
  LAST_SYNC: "last_sync_timestamp",
  OFFLINE_CHANGES_COUNT: "offline_changes_count",
  CONNECTION_STATUS: "connection_status",
};
```

## Connection Status Management

### Connection Detection

```typescript
import NetInfo from "@react-native-community/netinfo";

const useConnectionStatus = () => {
  const [isConnected, setIsConnected] = useState(true);
  const [connectionType, setConnectionType] = useState("unknown");

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(state.isConnected);
      setConnectionType(state.type);

      // Update Firebase connection monitoring
      if (state.isConnected) {
        handleBackOnline();
      } else {
        handleGoOffline();
      }
    });

    return unsubscribe;
  }, []);

  return { isConnected, connectionType };
};
```

### Firebase Connection Monitoring

```typescript
const useFirebaseConnection = () => {
  const [isFirebaseConnected, setIsFirebaseConnected] = useState(true);

  useEffect(() => {
    const connectedRef = firestore().doc(".info/connected");
    const unsubscribe = connectedRef.onSnapshot((snap) => {
      const connected = snap.data()?.connected || false;
      setIsFirebaseConnected(connected);

      if (connected) {
        processSyncQueue();
      }
    });

    return unsubscribe;
  }, []);

  return isFirebaseConnected;
};
```

## Sync Strategies

### 1. Automatic Sync on Connection

```typescript
const handleBackOnline = async () => {
  console.log("Back online - starting sync process");

  try {
    // Process sync queue in order
    await processSyncQueue();

    // Process AI operation queue
    await processAIQueue();

    // Process transcription queue
    await processTranscriptionQueue();

    // Update last sync timestamp
    MMKV.setString("last_sync_timestamp", Date.now().toString());

    showToast("All changes synced successfully");
  } catch (error) {
    console.error("Sync failed:", error);
    showToast("Some changes failed to sync - will retry later");
  }
};
```

### 2. Sync Queue Processing

```typescript
const processSyncQueue = async () => {
  const syncQueue = JSON.parse(MMKV.getString("sync_queue") || "[]");

  for (const operation of syncQueue) {
    try {
      switch (operation.action) {
        case "create":
          await syncCreateOperation(operation);
          break;
        case "update":
          await syncUpdateOperation(operation);
          break;
        case "delete":
          await syncDeleteOperation(operation);
          break;
      }

      // Remove from queue after success
      removeFromSyncQueue(operation);
    } catch (error) {
      // Mark as failed for retry
      markOperationAsFailed(operation, error);
    }
  }
};

const syncUpdateOperation = async (operation: SyncOperation) => {
  const localData = MMKV.getString(`${operation.type}_${operation.id}`);
  if (!localData) return;

  const data = JSON.parse(localData);
  delete data.pendingSync; // Remove sync flag

  await firestore()
    .doc(`/users/${userId}/${operation.collection}/${operation.id}`)
    .set(data, { merge: true });
};
```

### 3. AI Operation Queue

```typescript
const processAIQueue = async () => {
  const aiQueue = JSON.parse(MMKV.getString("ai_operation_queue") || "[]");

  for (const operation of aiQueue) {
    try {
      let result;

      switch (operation.type) {
        case "script_refinement":
          result = await geminiService.refineScript(operation.data.script);
          break;
        case "hashtag_research":
          result = await geminiService.researchHashtags(operation.data.topic);
          break;
        case "bullet_generation":
          result = await geminiService.generateBulletPoints(
            operation.data.script
          );
          break;
      }

      // Save result and sync to Firebase
      await saveAIResult(operation, result);

      // Remove from queue
      removeFromAIQueue(operation);

      // Show success notification
      showNotification(`${operation.type} completed!`);
    } catch (error) {
      // Retry logic
      operation.retryCount++;
      if (operation.retryCount < 3) {
        // Keep in queue for retry
        updateAIQueueOperation(operation);
      } else {
        // Move to failed operations
        moveToFailedOperations(operation);
      }
    }
  }
};
```

## Conflict Resolution

### Data Conflict Handling

```typescript
const resolveConflicts = async (localData: any, remoteData: any) => {
  // Use timestamp-based resolution
  if (localData.lastModified > remoteData.updatedAt) {
    // Local is newer - upload local version
    return {
      resolution: "use_local",
      data: localData,
    };
  } else {
    // Remote is newer - use remote version
    return {
      resolution: "use_remote",
      data: remoteData,
    };
  }
};

const handleConflictResolution = async (conflict: DataConflict) => {
  const resolution = await resolveConflicts(conflict.local, conflict.remote);

  if (resolution.resolution === "use_local") {
    // Upload local version to Firebase
    await uploadLocalChanges(conflict.id, resolution.data);
  } else {
    // Update local storage with remote version
    await updateLocalData(conflict.id, resolution.data);

    // Notify user about overwritten changes
    showConflictNotification(
      "Remote changes applied - local changes overwritten"
    );
  }
};
```

## User Interface for Offline Mode

### Offline Indicators

```typescript
const OfflineIndicator = () => {
  const { isConnected } = useConnectionStatus();
  const pendingChanges = usePendingChangesCount();

  if (isConnected) {
    return pendingChanges > 0 ? (
      <View style={styles.syncingBanner}>
        <Text>Syncing {pendingChanges} changes...</Text>
        <ActivityIndicator size="small" />
      </View>
    ) : null;
  }

  return (
    <View style={styles.offlineBanner}>
      <Icon name="wifi-off" size={16} />
      <Text>Offline - Changes saved locally</Text>
      {pendingChanges > 0 && (
        <Text style={styles.pendingCount}>{pendingChanges} pending</Text>
      )}
    </View>
  );
};
```

### Blocked Feature Indicators

```typescript
const AIFeatureButton = ({ onPress, disabled, children }) => {
  const { isConnected } = useConnectionStatus();
  const isAIBlocked = !isConnected;

  return (
    <TouchableOpacity
      style={[styles.button, isAIBlocked && styles.disabledButton]}
      onPress={isAIBlocked ? showOfflineAIModal : onPress}
      disabled={disabled}
    >
      {children}
      {isAIBlocked && <Icon name="wifi-off" style={styles.offlineIcon} />}
    </TouchableOpacity>
  );
};

const showOfflineAIModal = () => {
  Alert.alert(
    "AI Feature Requires Internet",
    "This feature will be processed automatically when you're back online.",
    [
      { text: "Queue for Later", onPress: queueAIOperation },
      { text: "Cancel", style: "cancel" },
    ]
  );
};
```

## Performance Considerations

### Storage Management

```typescript
const STORAGE_LIMITS = {
  MAX_SYNC_QUEUE_SIZE: 1000, // Prevent queue overflow
  MAX_FAILED_OPERATIONS: 50, // Limit failed operation tracking
  // Note: Audio files are NEVER auto-deleted since they're not backed up to cloud
};

// User-controlled storage management
const calculateStorageUsage = async (userId: string) => {
  const audioPath = getAudioDirectory(userId);
  const audioFiles = await getAllAudioFiles(audioPath);

  let totalSize = 0;
  let filesByBox = {};

  for (const file of audioFiles) {
    const fileSize = await getFileSize(file.path);
    totalSize += fileSize;

    const boxId = extractBoxIdFromPath(file.path);
    if (!filesByBox[boxId]) filesByBox[boxId] = { files: [], size: 0 };
    filesByBox[boxId].files.push(file);
    filesByBox[boxId].size += fileSize;
  }

  return { totalSize, filesByBox };
};

const performSyncCleanup = () => {
  // Only cleanup non-audio data
  cleanupCompletedSyncOperations();
  archiveFailedOperations();

  // NEVER cleanup audio files automatically
};
```

### User-Controlled Storage Management

```typescript
// Storage usage display in Profile tab
const StorageUsageSection = () => {
  const [storageInfo, setStorageInfo] = useState(null);

  useEffect(() => {
    calculateStorageUsage(userId).then(setStorageInfo);
  }, [userId]);

  const handleManageStorage = () => {
    navigation.navigate("StorageManagement", { storageInfo });
  };

  return (
    <View style={styles.storageSection}>
      <Text style={styles.sectionTitle}>Storage Usage</Text>
      <Text>Audio recordings: {formatBytes(storageInfo?.totalSize || 0)}</Text>
      <Text>
        {Object.keys(storageInfo?.filesByBox || {}).length} boxes with audio
      </Text>
      <TouchableOpacity onPress={handleManageStorage}>
        <Text style={styles.linkText}>Manage Storage</Text>
      </TouchableOpacity>
    </View>
  );
};

// Complete box deletion (local + Firebase)
const deleteBoxCompletely = async (boxId: string, boxTitle: string) => {
  const audioFiles = await getBoxAudioFiles(boxId);
  const audioCount = audioFiles.length;
  const audioSize = audioFiles.reduce((sum, file) => sum + file.size, 0);

  Alert.alert(
    "Delete Box Permanently",
    `"${boxTitle}" will be completely deleted:
    
⚠️ ${audioCount} audio recordings (${formatBytes(audioSize)}) - permanent loss
⚠️ All text content, scripts, and transcripts - permanent loss
⚠️ This action cannot be undone
    
Everything will be removed from both your device and your account.`,
    [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete Permanently",
        style: "destructive",
        onPress: async () => {
          try {
            // 1. Delete local audio files
            await deleteBoxAudioFiles(boxId);

            // 2. Delete all subcollections from Firebase
            await deleteBoxSubcollections(boxId);

            // 3. Delete main box document from Firebase
            await firestore().doc(`/users/${userId}/boxes/${boxId}`).delete();

            // 4. Remove from local cache
            removeBoxFromLocalCache(boxId);

            showToast("Box deleted permanently from device and account");
          } catch (error) {
            console.error("Error deleting box:", error);
            showToast("Error deleting box - please try again");
          }
        },
      },
    ]
  );
};

// Delete all box subcollections from Firebase
const deleteBoxSubcollections = async (boxId: string) => {
  const batch = firestore().batch();
  const collections = [
    "ideas",
    "roughScripts",
    "refinedScripts",
    "bulletPoints",
    "captionFiles",
    "notes",
  ];

  for (const collection of collections) {
    const snapshot = await firestore()
      .collection(`/users/${userId}/boxes/${boxId}/${collection}`)
      .get();

    snapshot.docs.forEach((doc) => batch.delete(doc.ref));
  }

  await batch.commit();
};

// Storage management screen
const StorageManagementScreen = ({ route }) => {
  const { storageInfo } = route.params;
  const sortedBoxes = Object.entries(storageInfo.filesByBox).sort(
    ([, a], [, b]) => b.size - a.size
  ); // Largest first

  return (
    <FlatList
      data={sortedBoxes}
      renderItem={({ item: [boxId, boxData] }) => (
        <StorageBoxItem
          boxId={boxId}
          audioSize={boxData.size}
          fileCount={boxData.files.length}
          onDelete={() => deleteBoxCompletely(boxId, getBoxTitle(boxId))}
        />
      )}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={styles.title}>Manage Audio Storage</Text>
          <Text style={styles.subtitle}>
            Total: {formatBytes(storageInfo.totalSize)} in audio recordings
          </Text>
          <Text style={styles.warning}>
            ⚠️ Audio files deleted here cannot be recovered
          </Text>
        </View>
      }
    />
  );
};

// Individual content deletion (also deletes from Firebase)
const deleteIdeaCompletely = async (boxId: string, ideaId: string) => {
  Alert.alert(
    "Delete Idea",
    "This will permanently delete the idea and its audio recordings from both your device and account.",
    [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            // 1. Delete local audio files for this idea
            await deleteIdeaAudioFiles(boxId, ideaId);

            // 2. Delete from Firebase (transcript and text)
            await firestore()
              .doc(`/users/${userId}/boxes/${boxId}/ideas/${ideaId}`)
              .delete();

            // 3. Remove from local cache
            removeIdeaFromLocalCache(boxId, ideaId);

            showToast("Idea deleted permanently");
          } catch (error) {
            showToast("Error deleting idea");
          }
        },
      },
    ]
  );
};

// Library item deletion (Idea Pool, Hashtag Collections, etc.)
const deleteLibraryItem = async (
  itemType: string,
  itemId: string,
  itemTitle: string
) => {
  Alert.alert(
    `Delete ${itemType}`,
    `"${itemTitle}" will be permanently deleted from both your device and account.`,
    [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            // Delete local audio files if it's an Idea Pool item
            if (itemType === "Idea Pool Item") {
              await deleteIdeaPoolAudioFiles(itemId);
            }

            // Delete from Firebase
            const collectionMap = {
              "Idea Pool Item": "ideaPool",
              "Hashtag Collection": "hashtagCollections",
              "Text Snippet": "textSnippets",
            };

            await firestore()
              .doc(`/users/${userId}/${collectionMap[itemType]}/${itemId}`)
              .delete();

            // Remove from local cache
            removeLibraryItemFromCache(itemType, itemId);

            showToast(`${itemType} deleted permanently`);
          } catch (error) {
            showToast(`Error deleting ${itemType.toLowerCase()}`);
          }
        },
      },
    ]
  );
};

// Account deletion (everything deleted permanently)
const deleteAccountCompletely = async () => {
  Alert.alert(
    "Delete Account Permanently",
    `⚠️ This will permanently delete:
    
• All your boxes and content
• All audio recordings 
• All progress and streaks
• Your entire account
• All data from device and servers

This action CANNOT be undone.`,
    [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete Everything",
        style: "destructive",
        onPress: async () => {
          try {
            // 1. Delete all local audio files
            await deleteAllUserAudioFiles(userId);

            // 2. Delete all Firebase data
            await deleteAllUserDataFromFirebase(userId);

            // 3. Delete Firebase Auth account
            await auth().currentUser?.delete();

            // 4. Clear all local caches
            await clearAllLocalData();

            // 5. Send deletion confirmation email
            await sendAccountDeletionEmail(userEmail);

            // Navigate to welcome screen
            navigation.reset({ index: 0, routes: [{ name: "Welcome" }] });
          } catch (error) {
            showToast("Error deleting account - please try again");
          }
        },
      },
    ]
  );
};
```

### File System Operations

```typescript
// Safe audio file deletion with error handling
const deleteBoxAudioFiles = async (boxId: string) => {
  const audioDirectory = `${getDocumentsDirectory()}/${userId}/audio/boxes/${boxId}`;

  try {
    const exists = await RNFS.exists(audioDirectory);
    if (exists) {
      // List all audio files before deletion for logging
      const files = await RNFS.readDir(audioDirectory);
      console.log(`Deleting ${files.length} audio files for box ${boxId}`);

      // Delete entire box audio directory
      await RNFS.unlink(audioDirectory);

      // Log deletion for debugging
      await logAudioDeletion(boxId, files.length);

      return { success: true, filesDeleted: files.length };
    }
  } catch (error) {
    console.error("Error deleting box audio files:", error);
    throw new Error(`Failed to delete audio files: ${error.message}`);
  }
};

// Cleanup orphaned audio files (files without corresponding box)
const cleanupOrphanedAudioFiles = async (userId: string) => {
  const audioPath = `${getDocumentsDirectory()}/${userId}/audio`;
  const localBoxIds = getLocalBoxIds(userId);

  // Check boxes directory
  const boxesPath = `${audioPath}/boxes`;
  const boxFolders = await RNFS.readDir(boxesPath);

  const orphanedFolders = boxFolders.filter(
    (folder) => !localBoxIds.includes(folder.name) && folder.isDirectory()
  );

  if (orphanedFolders.length > 0) {
    Alert.alert(
      "Cleanup Orphaned Files",
      `Found ${orphanedFolders.length} audio folders for deleted boxes. Clean them up?`,
      [
        { text: "Keep", style: "cancel" },
        {
          text: "Delete",
          onPress: async () => {
            for (const folder of orphanedFolders) {
              await RNFS.unlink(folder.path);
            }
            showToast(`Cleaned up ${orphanedFolders.length} orphaned folders`);
          },
        },
      ]
    );
  }
};

// Log audio file operations for debugging
const logAudioDeletion = async (boxId: string, fileCount: number) => {
  const logEntry = {
    type: "audio_deletion",
    boxId,
    fileCount,
    timestamp: new Date().toISOString(),
    userId,
  };

  // Store locally for debugging
  const logs = JSON.parse(MMKV.getString("audio_operation_logs") || "[]");
  logs.push(logEntry);

  // Keep only last 100 log entries
  if (logs.length > 100) logs.splice(0, logs.length - 100);

  MMKV.setString("audio_operation_logs", JSON.stringify(logs));
};
```

### Batch Operations

```typescript
const batchSyncOperations = (operations: SyncOperation[]) => {
  // Group operations by collection for efficient Firebase batch writes
  const batches = groupBy(operations, "collection");

  return Promise.all(
    Object.entries(batches).map(([collection, ops]) =>
      executeBatchWrite(collection, ops)
    )
  );
};
```

## Error Recovery & Reliability

### Retry Mechanisms

```typescript
const retryFailedOperation = async (
  operation: FailedOperation,
  retryCount = 0
) => {
  const MAX_RETRIES = 3;
  const RETRY_DELAY = [1000, 5000, 15000]; // Progressive delay

  if (retryCount >= MAX_RETRIES) {
    // Give up and move to permanent failures
    moveToPermanentFailures(operation);
    return;
  }

  try {
    await delay(RETRY_DELAY[retryCount]);
    await executeOperation(operation);

    // Success - remove from failed operations
    removeFromFailedOperations(operation);
  } catch (error) {
    // Retry with incremented count
    await retryFailedOperation(operation, retryCount + 1);
  }
};
```

### Data Integrity Checks

```typescript
const validateDataIntegrity = async () => {
  const localBoxes = JSON.parse(MMKV.getString("boxes_list") || "[]");

  // Check for orphaned audio files
  const orphanedAudio = await findOrphanedAudioFiles(localBoxes);
  if (orphanedAudio.length > 0) {
    await cleanupOrphanedFiles(orphanedAudio);
  }

  // Check for corrupted local data
  const corruptedData = await findCorruptedData(localBoxes);
  if (corruptedData.length > 0) {
    await repairOrRemoveCorruptedData(corruptedData);
  }
};
```

This comprehensive offline/online mode documentation ensures the Content Creator App provides a seamless experience regardless of connectivity, with robust sync mechanisms and user-friendly offline functionality.
