import { Audio } from 'expo-av'

export interface PlaybackOptions {
  shouldPlay?: boolean
  volume?: number // 0.0 to 1.0
  rate?: number // playback speed
  shouldLoop?: boolean
  positionMillis?: number // start position
}

export interface PlaybackState {
  isLoaded: boolean
  isPlaying: boolean
  isPaused: boolean
  duration: number
  position: number
  volume: number
  rate: number
  isLooping: boolean
}

export interface PlaybackStatusUpdate extends PlaybackState {
  uri: string
}

export class AudioPlayerService {
  private static sound: Audio.Sound | null = null
  private static currentUri: string | null = null
  private static statusUpdateCallback: ((status: PlaybackStatusUpdate) => void) | null = null

  static async initialize(): Promise<void> {
    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      })
    } catch (error) {
      throw new Error(`Failed to initialize audio player: ${error}`)
    }
  }

  static async loadAudio(
    uri: string, 
    options: PlaybackOptions = {}
  ): Promise<void> {
    try {
      // Unload previous sound if exists
      await this.unloadAudio()

      await this.initialize()

      const { sound } = await Audio.Sound.createAsync(
        { uri },
        {
          shouldPlay: options.shouldPlay || false,
          volume: options.volume || 1.0,
          rate: options.rate || 1.0,
          shouldCorrectPitch: true,
          isLooping: options.shouldLoop || false,
          positionMillis: options.positionMillis || 0,
        }
      )

      this.sound = sound
      this.currentUri = uri

      // Set up status updates
      this.sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && this.statusUpdateCallback) {
          this.statusUpdateCallback({
            uri: this.currentUri!,
            isLoaded: status.isLoaded,
            isPlaying: status.isPlaying || false,
            isPaused: !status.isPlaying && status.positionMillis! > 0,
            duration: status.durationMillis || 0,
            position: status.positionMillis || 0,
            volume: status.volume || 1.0,
            rate: status.rate || 1.0,
            isLooping: status.isLooping || false,
          })
        }
      })

    } catch (error) {
      throw new Error(`Failed to load audio: ${error}`)
    }
  }

  static async play(): Promise<void> {
    if (!this.sound) {
      throw new Error('No audio loaded')
    }

    try {
      await this.sound.playAsync()
    } catch (error) {
      throw new Error(`Failed to play audio: ${error}`)
    }
  }

  static async pause(): Promise<void> {
    if (!this.sound) {
      throw new Error('No audio loaded')
    }

    try {
      await this.sound.pauseAsync()
    } catch (error) {
      throw new Error(`Failed to pause audio: ${error}`)
    }
  }

  static async stop(): Promise<void> {
    if (!this.sound) {
      throw new Error('No audio loaded')
    }

    try {
      await this.sound.stopAsync()
    } catch (error) {
      throw new Error(`Failed to stop audio: ${error}`)
    }
  }

  static async seek(positionMillis: number): Promise<void> {
    if (!this.sound) {
      throw new Error('No audio loaded')
    }

    try {
      await this.sound.setPositionAsync(positionMillis)
    } catch (error) {
      throw new Error(`Failed to seek audio: ${error}`)
    }
  }

  static async setVolume(volume: number): Promise<void> {
    if (!this.sound) {
      throw new Error('No audio loaded')
    }

    if (volume < 0 || volume > 1) {
      throw new Error('Volume must be between 0.0 and 1.0')
    }

    try {
      await this.sound.setVolumeAsync(volume)
    } catch (error) {
      throw new Error(`Failed to set volume: ${error}`)
    }
  }

  static async setRate(rate: number): Promise<void> {
    if (!this.sound) {
      throw new Error('No audio loaded')
    }

    if (rate < 0.5 || rate > 2.0) {
      throw new Error('Rate must be between 0.5 and 2.0')
    }

    try {
      await this.sound.setRateAsync(rate, true) // shouldCorrectPitch = true
    } catch (error) {
      throw new Error(`Failed to set playback rate: ${error}`)
    }
  }

  static async setLooping(shouldLoop: boolean): Promise<void> {
    if (!this.sound) {
      throw new Error('No audio loaded')
    }

    try {
      await this.sound.setIsLoopingAsync(shouldLoop)
    } catch (error) {
      throw new Error(`Failed to set looping: ${error}`)
    }
  }

  static async getStatus(): Promise<PlaybackState | null> {
    if (!this.sound) {
      return null
    }

    try {
      const status = await this.sound.getStatusAsync()
      
      if (!status.isLoaded) {
        return null
      }

      return {
        isLoaded: status.isLoaded,
        isPlaying: status.isPlaying || false,
        isPaused: !status.isPlaying && (status.positionMillis || 0) > 0,
        duration: status.durationMillis || 0,
        position: status.positionMillis || 0,
        volume: status.volume || 1.0,
        rate: status.rate || 1.0,
        isLooping: status.isLooping || false,
      }
    } catch (error) {
      throw new Error(`Failed to get status: ${error}`)
    }
  }

  static async unloadAudio(): Promise<void> {
    if (this.sound) {
      try {
        await this.sound.unloadAsync()
      } catch (error) {
        console.warn('Error unloading audio:', error)
      } finally {
        this.sound = null
        this.currentUri = null
      }
    }
  }

  static setStatusUpdateCallback(
    callback: ((status: PlaybackStatusUpdate) => void) | null
  ): void {
    this.statusUpdateCallback = callback
  }

  static getCurrentUri(): string | null {
    return this.currentUri
  }

  static isLoaded(): boolean {
    return this.sound !== null
  }

  // Utility methods
  static formatTime(milliseconds: number): string {
    const totalSeconds = Math.floor(milliseconds / 1000)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60

    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  static calculateProgress(position: number, duration: number): number {
    if (duration === 0) return 0
    return Math.min(position / duration, 1)
  }

  static async playFromBeginning(): Promise<void> {
    await this.seek(0)
    await this.play()
  }

  static async togglePlayPause(): Promise<void> {
    const status = await this.getStatus()
    if (!status) {
      throw new Error('No audio loaded')
    }

    if (status.isPlaying) {
      await this.pause()
    } else {
      await this.play()
    }
  }

  static async skipForward(milliseconds: number = 10000): Promise<void> {
    const status = await this.getStatus()
    if (!status) {
      throw new Error('No audio loaded')
    }

    const newPosition = Math.min(
      status.position + milliseconds,
      status.duration
    )
    await this.seek(newPosition)
  }

  static async skipBackward(milliseconds: number = 10000): Promise<void> {
    const status = await this.getStatus()
    if (!status) {
      throw new Error('No audio loaded')
    }

    const newPosition = Math.max(status.position - milliseconds, 0)
    await this.seek(newPosition)
  }

  // Cleanup method - call when component unmounts
  static async cleanup(): Promise<void> {
    this.setStatusUpdateCallback(null)
    await this.unloadAudio()
  }
}