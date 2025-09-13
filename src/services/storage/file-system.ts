import * as FileSystem from 'expo-file-system'
import * as Sharing from 'expo-sharing'
import * as DocumentPicker from 'expo-document-picker'

export interface FileInfo {
  uri: string
  name: string
  size: number
  mimeType?: string
  modificationTime?: number
}

export interface ExportOptions {
  filename?: string
  format?: 'json' | 'txt' | 'srt' | 'vtt'
  shareAfterSave?: boolean
}

export class FileSystemService {
  // App directories
  private static readonly APP_DIR = FileSystem.documentDirectory + 'CoreateApp/'
  private static readonly AUDIO_DIR = this.APP_DIR + 'audio/'
  private static readonly EXPORTS_DIR = this.APP_DIR + 'exports/'
  private static readonly CACHE_DIR = this.APP_DIR + 'cache/'
  private static readonly BACKUPS_DIR = this.APP_DIR + 'backups/'

  static async initialize(): Promise<void> {
    try {
      // Create necessary directories
      await this.ensureDirectoryExists(this.APP_DIR)
      await this.ensureDirectoryExists(this.AUDIO_DIR)
      await this.ensureDirectoryExists(this.EXPORTS_DIR)
      await this.ensureDirectoryExists(this.CACHE_DIR)
      await this.ensureDirectoryExists(this.BACKUPS_DIR)
    } catch (error) {
      throw new Error(`Failed to initialize file system: ${error}`)
    }
  }

  private static async ensureDirectoryExists(path: string): Promise<void> {
    const dirInfo = await FileSystem.getInfoAsync(path)
    if (!dirInfo.exists) {
      await FileSystem.makeDirectoryAsync(path, { intermediates: true })
    }
  }

  // Audio file operations
  static async saveAudioFile(sourceUri: string, filename?: string): Promise<string> {
    await this.initialize()
    
    const fileName = filename || `audio-${Date.now()}.mp4`
    const targetPath = this.AUDIO_DIR + fileName
    
    try {
      await FileSystem.copyAsync({
        from: sourceUri,
        to: targetPath
      })
      
      return targetPath
    } catch (error) {
      throw new Error(`Failed to save audio file: ${error}`)
    }
  }

  static async deleteAudioFile(uri: string): Promise<void> {
    try {
      await FileSystem.deleteAsync(uri, { idempotent: true })
    } catch (error) {
      console.warn('Error deleting audio file:', error)
    }
  }

  static async getAudioFiles(): Promise<FileInfo[]> {
    await this.initialize()
    
    try {
      const files = await FileSystem.readDirectoryAsync(this.AUDIO_DIR)
      const audioFiles: FileInfo[] = []
      
      for (const filename of files) {
        const uri = this.AUDIO_DIR + filename
        const info = await FileSystem.getInfoAsync(uri, { size: true, md5: false })
        
        if (info.exists && !info.isDirectory) {
          audioFiles.push({
            uri,
            name: filename,
            size: info.size || 0,
            mimeType: this.getMimeType(filename),
            modificationTime: info.modificationTime
          })
        }
      }
      
      return audioFiles.sort((a, b) => (b.modificationTime || 0) - (a.modificationTime || 0))
    } catch (error) {
      return []
    }
  }

  // Export operations
  static async exportContent(
    content: string,
    options: ExportOptions = {}
  ): Promise<string> {
    await this.initialize()
    
    const { 
      filename = `export-${Date.now()}.txt`, 
      format = 'txt',
      shareAfterSave = false 
    } = options
    
    const filePath = this.EXPORTS_DIR + filename
    
    try {
      let processedContent = content
      
      // Format content based on export format
      if (format === 'json') {
        try {
          processedContent = JSON.stringify(JSON.parse(content), null, 2)
        } catch {
          processedContent = JSON.stringify({ content }, null, 2)
        }
      }
      
      await FileSystem.writeAsStringAsync(filePath, processedContent)
      
      if (shareAfterSave && await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(filePath)
      }
      
      return filePath
    } catch (error) {
      throw new Error(`Failed to export content: ${error}`)
    }
  }

  static async exportSubtitles(
    segments: Array<{ start: number; end: number; text: string }>,
    format: 'srt' | 'vtt' = 'srt',
    filename?: string
  ): Promise<string> {
    const fileName = filename || `subtitles-${Date.now()}.${format}`
    let content = ''
    
    if (format === 'srt') {
      content = segments.map((segment, index) => {
        const start = this.formatSRTTime(segment.start)
        const end = this.formatSRTTime(segment.end)
        return `${index + 1}\n${start} --> ${end}\n${segment.text}\n`
      }).join('\n')
    } else {
      content = 'WEBVTT\n\n'
      content += segments.map(segment => {
        const start = this.formatVTTTime(segment.start)
        const end = this.formatVTTTime(segment.end)
        return `${start} --> ${end}\n${segment.text}\n`
      }).join('\n')
    }
    
    return await this.exportContent(content, { 
      filename: fileName,
      format: format as any
    })
  }

  // Import operations
  static async importFile(): Promise<{ uri: string; content: string; name: string } | null> {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['text/*', 'application/json'],
        copyToCacheDirectory: true
      })
      
      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0]
        const content = await FileSystem.readAsStringAsync(asset.uri)
        
        return {
          uri: asset.uri,
          content,
          name: asset.name
        }
      }
      
      return null
    } catch (error) {
      throw new Error(`Failed to import file: ${error}`)
    }
  }

  // Backup operations
  static async createBackup(data: any): Promise<string> {
    await this.initialize()
    
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
    const filename = `backup-${timestamp}.json`
    const filePath = this.BACKUPS_DIR + filename
    
    try {
      const backupData = {
        version: '1.0',
        createdAt: new Date().toISOString(),
        data
      }
      
      await FileSystem.writeAsStringAsync(
        filePath, 
        JSON.stringify(backupData, null, 2)
      )
      
      return filePath
    } catch (error) {
      throw new Error(`Failed to create backup: ${error}`)
    }
  }

  static async getBackups(): Promise<FileInfo[]> {
    await this.initialize()
    
    try {
      const files = await FileSystem.readDirectoryAsync(this.BACKUPS_DIR)
      const backups: FileInfo[] = []
      
      for (const filename of files) {
        const uri = this.BACKUPS_DIR + filename
        const info = await FileSystem.getInfoAsync(uri, { size: true })
        
        if (info.exists && !info.isDirectory && filename.endsWith('.json')) {
          backups.push({
            uri,
            name: filename,
            size: info.size || 0,
            mimeType: 'application/json',
            modificationTime: info.modificationTime
          })
        }
      }
      
      return backups.sort((a, b) => (b.modificationTime || 0) - (a.modificationTime || 0))
    } catch (error) {
      return []
    }
  }

  static async restoreFromBackup(backupUri: string): Promise<any> {
    try {
      const content = await FileSystem.readAsStringAsync(backupUri)
      const backup = JSON.parse(content)
      
      if (!backup.data) {
        throw new Error('Invalid backup format')
      }
      
      return backup.data
    } catch (error) {
      throw new Error(`Failed to restore backup: ${error}`)
    }
  }

  // Cache operations
  static async cacheFile(sourceUri: string, cacheKey: string): Promise<string> {
    await this.initialize()
    
    const extension = sourceUri.split('.').pop() || ''
    const cacheUri = this.CACHE_DIR + `${cacheKey}.${extension}`
    
    try {
      await FileSystem.copyAsync({
        from: sourceUri,
        to: cacheUri
      })
      
      return cacheUri
    } catch (error) {
      throw new Error(`Failed to cache file: ${error}`)
    }
  }

  static async getCachedFile(cacheKey: string): Promise<string | null> {
    await this.initialize()
    
    try {
      const files = await FileSystem.readDirectoryAsync(this.CACHE_DIR)
      const cachedFile = files.find(file => file.startsWith(cacheKey))
      
      if (cachedFile) {
        return this.CACHE_DIR + cachedFile
      }
      
      return null
    } catch (error) {
      return null
    }
  }

  static async clearCache(): Promise<void> {
    try {
      const info = await FileSystem.getInfoAsync(this.CACHE_DIR)
      if (info.exists) {
        await FileSystem.deleteAsync(this.CACHE_DIR)
        await this.ensureDirectoryExists(this.CACHE_DIR)
      }
    } catch (error) {
      console.warn('Error clearing cache:', error)
    }
  }

  // Utility methods
  static async getStorageUsage(): Promise<{
    audio: number
    exports: number
    cache: number
    backups: number
    total: number
  }> {
    await this.initialize()
    
    const getDirectorySize = async (path: string): Promise<number> => {
      try {
        const files = await FileSystem.readDirectoryAsync(path)
        let totalSize = 0
        
        for (const filename of files) {
          const filePath = path + filename
          const info = await FileSystem.getInfoAsync(filePath, { size: true })
          
          if (info.exists && !info.isDirectory) {
            totalSize += info.size || 0
          }
        }
        
        return totalSize
      } catch {
        return 0
      }
    }
    
    const audioSize = await getDirectorySize(this.AUDIO_DIR)
    const exportsSize = await getDirectorySize(this.EXPORTS_DIR)
    const cacheSize = await getDirectorySize(this.CACHE_DIR)
    const backupsSize = await getDirectorySize(this.BACKUPS_DIR)
    
    return {
      audio: audioSize,
      exports: exportsSize,
      cache: cacheSize,
      backups: backupsSize,
      total: audioSize + exportsSize + cacheSize + backupsSize
    }
  }

  static formatFileSize(bytes: number): string {
    const sizes = ['B', 'KB', 'MB', 'GB']
    if (bytes === 0) return '0 B'
    
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    const size = (bytes / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 1)
    
    return `${size} ${sizes[i]}`
  }

  private static getMimeType(filename: string): string {
    const extension = filename.split('.').pop()?.toLowerCase()
    
    const mimeTypes: Record<string, string> = {
      'mp4': 'audio/mp4',
      'mp3': 'audio/mpeg',
      'wav': 'audio/wav',
      'm4a': 'audio/mp4',
      'aac': 'audio/aac',
      'json': 'application/json',
      'txt': 'text/plain',
      'srt': 'text/plain',
      'vtt': 'text/vtt'
    }
    
    return mimeTypes[extension || ''] || 'application/octet-stream'
  }

  private static formatSRTTime(seconds: number): string {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = Math.floor(seconds % 60)
    const ms = Math.floor((seconds % 1) * 1000)
    
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')},${ms.toString().padStart(3, '0')}`
  }

  private static formatVTTTime(seconds: number): string {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = (seconds % 60).toFixed(3)
    
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.padStart(6, '0')}`
  }
}