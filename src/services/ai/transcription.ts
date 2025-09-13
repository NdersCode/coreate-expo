// Audio transcription service using Expo Speech
import * as Speech from 'expo-speech'

export interface TranscriptionOptions {
  language?: string
  timeout?: number
  partialResults?: boolean
}

export interface TranscriptionResult {
  text: string
  confidence?: number
  duration?: number
  error?: string
}

export class TranscriptionService {
  private static isListening = false
  private static currentRecognition: any = null

  static async transcribeAudio(
    audioUri: string,
    options: TranscriptionOptions = {}
  ): Promise<TranscriptionResult> {
    try {
      // Note: This is a placeholder implementation
      // In a real app, you'd use a service like:
      // - Google Speech-to-Text API
      // - Azure Cognitive Services
      // - AWS Transcribe
      // - OpenAI Whisper API
      
      const { language = 'en-US', timeout = 30000 } = options

      // Simulate API call to transcription service
      return new Promise((resolve, reject) => {
        const timeoutId = setTimeout(() => {
          reject(new Error('Transcription timeout'))
        }, timeout)

        // This would be replaced with actual API call
        setTimeout(() => {
          clearTimeout(timeoutId)
          resolve({
            text: 'This is a placeholder transcription result.',
            confidence: 0.85,
            duration: 5000
          })
        }, 2000)
      })

    } catch (error) {
      return {
        text: '',
        error: error instanceof Error ? error.message : 'Transcription failed'
      }
    }
  }

  // Real-time transcription (Web Speech API fallback)
  static async startRealtimeTranscription(
    onResult: (result: string, isFinal: boolean) => void,
    onError: (error: string) => void,
    options: TranscriptionOptions = {}
  ): Promise<void> {
    if (this.isListening) {
      throw new Error('Already listening')
    }

    const { language = 'en-US' } = options

    try {
      // Check if Web Speech API is available (web only)
      if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
        const SpeechRecognition = (window as any).webkitSpeechRecognition
        this.currentRecognition = new SpeechRecognition()
        
        this.currentRecognition.continuous = true
        this.currentRecognition.interimResults = options.partialResults || true
        this.currentRecognition.lang = language

        this.currentRecognition.onresult = (event: any) => {
          let finalTranscript = ''
          let interimTranscript = ''

          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript
            if (event.results[i].isFinal) {
              finalTranscript += transcript
            } else {
              interimTranscript += transcript
            }
          }

          if (finalTranscript) {
            onResult(finalTranscript, true)
          } else if (interimTranscript) {
            onResult(interimTranscript, false)
          }
        }

        this.currentRecognition.onerror = (event: any) => {
          onError(event.error)
          this.isListening = false
        }

        this.currentRecognition.onend = () => {
          this.isListening = false
        }

        this.currentRecognition.start()
        this.isListening = true
      } else {
        throw new Error('Speech recognition not supported on this device')
      }
    } catch (error) {
      onError(error instanceof Error ? error.message : 'Failed to start transcription')
    }
  }

  static stopRealtimeTranscription(): void {
    if (this.currentRecognition) {
      this.currentRecognition.stop()
      this.currentRecognition = null
    }
    this.isListening = false
  }

  static isCurrentlyListening(): boolean {
    return this.isListening
  }

  // Text-to-speech for playback
  static async speakText(
    text: string,
    options: {
      language?: string
      rate?: number
      pitch?: number
    } = {}
  ): Promise<void> {
    const { language = 'en-US', rate = 1.0, pitch = 1.0 } = options

    return new Promise((resolve, reject) => {
      Speech.speak(text, {
        language,
        rate,
        pitch,
        onDone: () => resolve(),
        onError: (error) => reject(new Error(error.toString())),
      })
    })
  }

  static stopSpeaking(): void {
    Speech.stop()
  }

  // Utility methods
  static async getSupportedLanguages(): Promise<string[]> {
    // Return common supported languages
    return [
      'en-US', 'en-GB', 'en-AU',
      'es-ES', 'es-MX',
      'fr-FR', 'fr-CA',
      'de-DE',
      'it-IT',
      'pt-BR', 'pt-PT',
      'ja-JP',
      'ko-KR',
      'zh-CN', 'zh-TW'
    ]
  }

  static formatTranscriptionTime(milliseconds: number): string {
    const seconds = Math.floor(milliseconds / 1000)
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60

    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }
}