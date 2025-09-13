import { FirestoreService } from '../firebase/firestore'
import { MMKVStorageService } from './mmkv'
import { FileSystemService } from './file-system'

export interface SyncStatus {
  lastSync: number
  isSync: boolean
  pendingChanges: number
  errors: SyncError[]
}

export interface SyncError {
  type: 'upload' | 'download' | 'conflict'
  message: string
  timestamp: number
  resourceId?: string
}

export interface SyncOptions {
  forceFullSync?: boolean
  uploadOnly?: boolean
  downloadOnly?: boolean
}

export class CloudSyncService {
  private static isSyncing = false
  private static syncErrors: SyncError[] = []
  private static lastSyncTime = 0

  static async syncData(userId: string, options: SyncOptions = {}): Promise<SyncStatus> {
    if (this.isSyncing) {
      throw new Error('Sync already in progress')
    }

    this.isSyncing = true
    this.syncErrors = []
    const startTime = Date.now()

    try {
      const { forceFullSync = false, uploadOnly = false, downloadOnly = false } = options

      // Get last sync timestamp
      const lastSync = MMKVStorageService.getLastSync()
      
      if (!downloadOnly) {
        await this.uploadLocalChanges(userId, forceFullSync ? 0 : lastSync)
      }
      
      if (!uploadOnly) {
        await this.downloadRemoteChanges(userId, forceFullSync ? 0 : lastSync)
      }

      // Update last sync time
      this.lastSyncTime = Date.now()
      MMKVStorageService.setLastSync(this.lastSyncTime)

      return {
        lastSync: this.lastSyncTime,
        isSync: false,
        pendingChanges: 0,
        errors: [...this.syncErrors]
      }

    } catch (error) {
      this.addSyncError('upload', error instanceof Error ? error.message : 'Sync failed')
      
      return {
        lastSync: this.lastSyncTime,
        isSync: false,
        pendingChanges: await this.getPendingChangesCount(),
        errors: [...this.syncErrors]
      }
    } finally {
      this.isSyncing = false
    }
  }

  private static async uploadLocalChanges(userId: string, since: number): Promise<void> {
    try {
      // Get all local boxes that have been modified since last sync
      const localBoxes = MMKVStorageService.getAllBoxes<any>()
      const changedBoxes = Object.entries(localBoxes)
        .filter(([_, box]) => (box.lastModified || 0) > since)
        .map(([id, box]) => ({ id, ...box }))

      for (const box of changedBoxes) {
        try {
          if (box.isDeleted) {
            await FirestoreService.deleteBox(userId, box.id)
            MMKVStorageService.removeBoxData(box.id)
          } else {
            await FirestoreService.updateBox(userId, box.id, {
              ...box,
              syncedAt: Date.now()
            })
            
            // Update local version to mark as synced
            MMKVStorageService.setBoxData(box.id, {
              ...box,
              syncedAt: Date.now()
            })
          }
        } catch (error) {
          this.addSyncError('upload', `Failed to upload box ${box.id}: ${error}`, box.id)
        }
      }

    } catch (error) {
      this.addSyncError('upload', `Failed to upload changes: ${error}`)
    }
  }

  private static async downloadRemoteChanges(userId: string, since: number): Promise<void> {
    try {
      // Get remote boxes modified since last sync
      const remoteBoxes = await FirestoreService.getUserBoxes(userId)
      const changedBoxes = remoteBoxes.filter(box => 
        (box.updatedAt?.toMillis?.() || box.updatedAt || 0) > since
      )

      for (const remoteBox of changedBoxes) {
        try {
          const localBox = MMKVStorageService.getBoxData<any>(remoteBox.id)
          
          if (!localBox) {
            // New remote box - download it
            MMKVStorageService.setBoxData(remoteBox.id, {
              ...remoteBox,
              syncedAt: Date.now()
            })
          } else {
            // Check for conflicts
            const remoteModified = remoteBox.updatedAt?.toMillis?.() || remoteBox.updatedAt || 0
            const localModified = localBox.lastModified || 0
            
            if (localModified > (localBox.syncedAt || 0) && remoteModified > (localBox.syncedAt || 0)) {
              // Conflict detected - implement conflict resolution
              const resolvedBox = await this.resolveConflict(localBox, remoteBox)
              MMKVStorageService.setBoxData(remoteBox.id, {
                ...resolvedBox,
                syncedAt: Date.now()
              })
            } else if (remoteModified > localModified) {
              // Remote is newer - update local
              MMKVStorageService.setBoxData(remoteBox.id, {
                ...remoteBox,
                syncedAt: Date.now()
              })
            }
            // If local is newer, it will be uploaded in the next sync
          }
        } catch (error) {
          this.addSyncError('download', `Failed to sync box ${remoteBox.id}: ${error}`, remoteBox.id)
        }
      }

    } catch (error) {
      this.addSyncError('download', `Failed to download changes: ${error}`)
    }
  }

  private static async resolveConflict(localBox: any, remoteBox: any): Promise<any> {
    // Simple conflict resolution: merge changes and prefer remote for conflicts
    // In a more sophisticated implementation, you might show a conflict resolution UI
    
    this.addSyncError('conflict', `Conflict resolved for box ${localBox.id}`, localBox.id)
    
    return {
      ...localBox,
      ...remoteBox,
      // Merge arrays (like ideas, scripts) by combining unique items
      ideas: this.mergeArrays(localBox.ideas || [], remoteBox.ideas || [], 'id'),
      scripts: this.mergeArrays(localBox.scripts || [], remoteBox.scripts || [], 'id'),
      notes: this.mergeArrays(localBox.notes || [], remoteBox.notes || [], 'id'),
      // Use remote timestamp for main fields to resolve conflicts
      title: remoteBox.title || localBox.title,
      status: remoteBox.status || localBox.status,
      lastModified: Math.max(localBox.lastModified || 0, remoteBox.updatedAt?.toMillis?.() || remoteBox.updatedAt || 0)
    }
  }

  private static mergeArrays<T extends { id?: string }>(
    local: T[], 
    remote: T[], 
    idField: keyof T
  ): T[] {
    const merged = new Map()
    
    // Add all local items
    local.forEach(item => {
      const id = item[idField]
      if (id) merged.set(id, item)
    })
    
    // Add/update with remote items (remote takes precedence)
    remote.forEach(item => {
      const id = item[idField]
      if (id) merged.set(id, item)
    })
    
    return Array.from(merged.values())
  }

  // File sync operations
  static async syncAudioFiles(userId: string): Promise<void> {
    // Note: This would require cloud storage setup (Firebase Storage, AWS S3, etc.)
    // For now, this is a placeholder for future implementation
    
    try {
      const localAudioFiles = await FileSystemService.getAudioFiles()
      
      for (const audioFile of localAudioFiles) {
        // In a real implementation:
        // 1. Check if file exists in cloud storage
        // 2. Upload if missing or newer
        // 3. Download remote files not present locally
        // 4. Handle conflicts
        
        console.log(`Would sync audio file: ${audioFile.name}`)
      }
    } catch (error) {
      this.addSyncError('upload', `Audio sync failed: ${error}`)
    }
  }

  // Utility methods
  static getSyncStatus(): SyncStatus {
    return {
      lastSync: this.lastSyncTime || MMKVStorageService.getLastSync(),
      isSync: this.isSyncing,
      pendingChanges: 0, // This would be calculated based on unsynced local changes
      errors: [...this.syncErrors]
    }
  }

  static async getPendingChangesCount(): Promise<number> {
    const lastSync = MMKVStorageService.getLastSync()
    const localBoxes = MMKVStorageService.getAllBoxes<any>()
    
    return Object.values(localBoxes)
      .filter(box => (box.lastModified || 0) > (box.syncedAt || 0) || (box.lastModified || 0) > lastSync)
      .length
  }

  static clearSyncErrors(): void {
    this.syncErrors = []
  }

  private static addSyncError(
    type: SyncError['type'], 
    message: string, 
    resourceId?: string
  ): void {
    this.syncErrors.push({
      type,
      message,
      timestamp: Date.now(),
      resourceId
    })
  }

  // Auto-sync functionality
  static startAutoSync(userId: string, intervalMinutes: number = 30): NodeJS.Timeout {
    return setInterval(async () => {
      if (!this.isSyncing) {
        try {
          await this.syncData(userId)
        } catch (error) {
          console.warn('Auto-sync failed:', error)
        }
      }
    }, intervalMinutes * 60 * 1000)
  }

  static stopAutoSync(intervalId: NodeJS.Timeout): void {
    clearInterval(intervalId)
  }

  // Network status aware sync
  static async syncOnConnectionRestored(userId: string): Promise<void> {
    // This would be called when network connectivity is restored
    try {
      await this.syncData(userId, { forceFullSync: false })
    } catch (error) {
      console.warn('Connection restored sync failed:', error)
    }
  }

  // Backup integration
  static async createSyncedBackup(userId: string): Promise<string> {
    try {
      // Ensure we have the latest data
      await this.syncData(userId, { downloadOnly: true })
      
      // Create backup with all local data
      const allData = {
        boxes: MMKVStorageService.getAllBoxes(),
        settings: {
          theme: MMKVStorageService.getThemeMode(),
          onboardingCompleted: MMKVStorageService.isOnboardingCompleted(),
        },
        syncStatus: this.getSyncStatus(),
        createdAt: new Date().toISOString()
      }
      
      return await FileSystemService.createBackup(allData)
    } catch (error) {
      throw new Error(`Failed to create synced backup: ${error}`)
    }
  }
}