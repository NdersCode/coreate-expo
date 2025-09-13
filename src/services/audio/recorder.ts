import { Audio } from 'expo-av'
import * as FileSystem from 'expo-file-system'

export interface RecordingOptions {
  quality?: Audio.RecordingQuality
  maxDuration?: number // in milliseconds
  format?: 'mp4' | 'wav'
  channels?: 1 | 2
}

export interface RecordingInfo {
  uri: string
  duration: number
  size: number
  format: string
}

export interface RecordingState {
  isRecording: boolean
  isPaused: boolean
  duration: number
  maxDuration?: number
}

export class AudioRecorderService {
  private static recording: Audio.Recording | null = null
  private static isRecording = false
  private static isPaused = false
  private static startTime = 0
  private static pausedDuration = 0

  static async initialize(): Promise<void> {
    try {
      await Audio.requestPermissionsAsync()
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      })
    } catch (error) {
      throw new Error(`Failed to initialize audio recorder: ${error}`)
    }
  }

  static async startRecording(options: RecordingOptions = {}): Promise<void> {
    if (this.isRecording) {
      throw new Error('Recording already in progress')
    }

    const {
      quality = Audio.RecordingQuality.HIGH,
      maxDuration,
      format = 'mp4',
      channels = 1
    } = options

    try {
      await this.initialize()

      const recordingOptions: Audio.RecordingOptions = {
        android: {
          extension: `.${format}`,
          outputFormat: format === 'mp4' 
            ? Audio.AndroidOutputFormat.MPEG_4 
            : Audio.AndroidOutputFormat.DEFAULT,
          audioEncoder: Audio.AndroidAudioEncoder.AAC,
          sampleRate: 44100,
          numberOfChannels: channels,
          bitRate: 128000,
        },
        ios: {
          extension: `.${format}`,
          outputFormat: format === 'mp4' 
            ? Audio.IOSOutputFormat.MPEG4AAC 
            : Audio.IOSOutputFormat.LINEARPCM,
          audioQuality: quality,
          sampleRate: 44100,
          numberOfChannels: channels,
          bitRate: 128000,
          linearPCMBitDepth: 16,
          linearPCMIsBigEndian: false,
          linearPCMIsFloat: false,
        },
        web: {
          mimeType: format === 'mp4' ? 'audio/mp4' : 'audio/wav',
          bitsPerSecond: 128000,
        },
      }

      this.recording = new Audio.Recording()
      await this.recording.prepareAsync(recordingOptions)
      await this.recording.startAsync()

      this.isRecording = true
      this.isPaused = false
      this.startTime = Date.now()
      this.pausedDuration = 0

      // Set max duration timer if specified
      if (maxDuration) {
        setTimeout(() => {
          if (this.isRecording && !this.isPaused) {
            this.stopRecording()
          }
        }, maxDuration)
      }

    } catch (error) {
      this.recording = null
      throw new Error(`Failed to start recording: ${error}`)
    }
  }

  static async pauseRecording(): Promise<void> {
    if (!this.recording || !this.isRecording || this.isPaused) {
      throw new Error('No active recording to pause')
    }

    try {
      await this.recording.pauseAsync()
      this.isPaused = true
      this.pausedDuration += Date.now() - this.startTime
    } catch (error) {
      throw new Error(`Failed to pause recording: ${error}`)
    }
  }

  static async resumeRecording(): Promise<void> {
    if (!this.recording || !this.isRecording || !this.isPaused) {
      throw new Error('No paused recording to resume')
    }

    try {
      await this.recording.startAsync()
      this.isPaused = false
      this.startTime = Date.now()
    } catch (error) {
      throw new Error(`Failed to resume recording: ${error}`)
    }
  }

  static async stopRecording(): Promise<RecordingInfo> {
    if (!this.recording || !this.isRecording) {
      throw new Error('No active recording to stop')
    }

    try {
      await this.recording.stopAndUnloadAsync()
      const uri = this.recording.getURI()
      
      if (!uri) {
        throw new Error('Recording URI not available')
      }

      const status = await this.recording.getStatusAsync()
      const duration = this.isPaused 
        ? this.pausedDuration + (Date.now() - this.startTime)
        : Date.now() - this.startTime

      // Get file info
      const fileInfo = await FileSystem.getInfoAsync(uri)
      const size = fileInfo.exists ? fileInfo.size || 0 : 0

      const recordingInfo: RecordingInfo = {
        uri,
        duration,
        size,
        format: uri.split('.').pop() || 'mp4'
      }

      // Clean up
      this.recording = null
      this.isRecording = false
      this.isPaused = false
      this.startTime = 0
      this.pausedDuration = 0

      return recordingInfo

    } catch (error) {
      // Clean up on error
      this.recording = null
      this.isRecording = false
      this.isPaused = false
      throw new Error(`Failed to stop recording: ${error}`)
    }
  }

  static async cancelRecording(): Promise<void> {
    if (!this.recording) {
      return
    }

    try {
      if (this.isRecording) {
        await this.recording.stopAndUnloadAsync()
      }

      const uri = this.recording.getURI()
      if (uri) {
        // Delete the recording file
        await FileSystem.deleteAsync(uri, { idempotent: true })
      }

    } catch (error) {
      console.warn('Error cleaning up recording:', error)
    } finally {
      // Clean up state
      this.recording = null
      this.isRecording = false
      this.isPaused = false
      this.startTime = 0
      this.pausedDuration = 0
    }
  }

  static getRecordingState(): RecordingState {
    const duration = this.isRecording 
      ? (this.isPaused 
          ? this.pausedDuration 
          : this.pausedDuration + (Date.now() - this.startTime))
      : 0

    return {
      isRecording: this.isRecording,
      isPaused: this.isPaused,
      duration
    }
  }

  static async getPermissionStatus(): Promise<Audio.PermissionStatus> {
    const permission = await Audio.getPermissionsAsync()
    return permission.status
  }

  static async requestPermission(): Promise<boolean> {
    const permission = await Audio.requestPermissionsAsync()
    return permission.status === 'granted'
  }

  // Utility methods
  static formatDuration(milliseconds: number): string {
    const seconds = Math.floor(milliseconds / 1000)
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60

    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  static async getRecordingFileSize(uri: string): Promise<number> {
    try {
      const fileInfo = await FileSystem.getInfoAsync(uri)
      return fileInfo.exists ? fileInfo.size || 0 : 0
    } catch (error) {
      return 0
    }
  }

  static generateRecordingFileName(): string {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
    return `recording-${timestamp}.mp4`
  }
}