// Audio transcription service for converting speech to text
export interface TranscriptionOptions {
  language?: string
  model?: 'whisper-1' | 'gemini-audio' | 'azure-speech'
  temperature?: number
  prompt?: string // Context prompt for better accuracy
}

export interface TranscriptionResult {
  text: string
  confidence?: number
  language?: string
  duration?: number
  segments?: TranscriptionSegment[]
  error?: string
}

export interface TranscriptionSegment {
  id: number
  start: number // seconds
  end: number // seconds
  text: string
  confidence?: number
}

export class AudioTranscriptionService {
  private static apiKey: string | null = null
  private static baseUrl = 'https://api.openai.com/v1/audio' // Default to OpenAI Whisper

  static configure(apiKey: string) {
    this.apiKey = apiKey
  }

  static async transcribeAudio(
    audioUri: string,
    options: TranscriptionOptions = {}
  ): Promise<TranscriptionResult> {
    const { language = 'en', model = 'whisper-1', temperature = 0, prompt } = options

    try {
      // Read audio file
      const audioData = await this.readAudioFile(audioUri)
      
      if (!this.apiKey) {
        throw new Error('API key not configured')
      }

      const formData = new FormData()
      formData.append('file', {
        uri: audioUri,
        type: 'audio/mp4',
        name: 'audio.mp4',
      } as any)
      formData.append('model', model)
      formData.append('language', language)
      formData.append('response_format', 'verbose_json')
      
      if (temperature > 0) {
        formData.append('temperature', temperature.toString())
      }
      
      if (prompt) {
        formData.append('prompt', prompt)
      }

      const response = await fetch(`${this.baseUrl}/transcriptions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error?.message || 'Transcription failed')
      }

      const data = await response.json()

      return {
        text: data.text,
        language: data.language,
        duration: data.duration,
        segments: data.segments?.map((segment: any) => ({
          id: segment.id,
          start: segment.start,
          end: segment.end,
          text: segment.text,
          confidence: segment.avg_logprob ? Math.exp(segment.avg_logprob) : undefined,
        })),
      }

    } catch (error) {
      return {
        text: '',
        error: error instanceof Error ? error.message : 'Transcription failed'
      }
    }
  }

  static async translateAudio(
    audioUri: string,
    targetLanguage: string = 'en'
  ): Promise<TranscriptionResult> {
    try {
      if (!this.apiKey) {
        throw new Error('API key not configured')
      }

      const formData = new FormData()
      formData.append('file', {
        uri: audioUri,
        type: 'audio/mp4',
        name: 'audio.mp4',
      } as any)
      formData.append('model', 'whisper-1')
      formData.append('response_format', 'verbose_json')

      const response = await fetch(`${this.baseUrl}/translations`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error?.message || 'Translation failed')
      }

      const data = await response.json()

      return {
        text: data.text,
        language: targetLanguage,
        duration: data.duration,
        segments: data.segments?.map((segment: any) => ({
          id: segment.id,
          start: segment.start,
          end: segment.end,
          text: segment.text,
        })),
      }

    } catch (error) {
      return {
        text: '',
        error: error instanceof Error ? error.message : 'Translation failed'
      }
    }
  }

  // Generate captions with timestamps
  static async generateCaptions(
    audioUri: string,
    options: { maxWordsPerSegment?: number; language?: string } = {}
  ): Promise<TranscriptionSegment[]> {
    const { maxWordsPerSegment = 10, language = 'en' } = options

    try {
      const result = await this.transcribeAudio(audioUri, { 
        language,
        temperature: 0 // Lower temperature for more consistent results
      })

      if (result.error || !result.segments) {
        throw new Error(result.error || 'Failed to generate captions')
      }

      // Process segments to ensure they don't exceed word limit
      return this.optimizeCaptionSegments(result.segments, maxWordsPerSegment)

    } catch (error) {
      throw new Error(`Caption generation failed: ${error}`)
    }
  }

  private static optimizeCaptionSegments(
    segments: TranscriptionSegment[],
    maxWords: number
  ): TranscriptionSegment[] {
    const optimized: TranscriptionSegment[] = []
    let currentId = 0

    for (const segment of segments) {
      const words = segment.text.trim().split(' ')
      
      if (words.length <= maxWords) {
        optimized.push({
          ...segment,
          id: currentId++
        })
      } else {
        // Split long segments
        const duration = segment.end - segment.start
        const wordsPerSecond = words.length / duration
        
        for (let i = 0; i < words.length; i += maxWords) {
          const segmentWords = words.slice(i, i + maxWords)
          const segmentDuration = segmentWords.length / wordsPerSecond
          const segmentStart = segment.start + (i / wordsPerSecond)
          
          optimized.push({
            id: currentId++,
            start: segmentStart,
            end: segmentStart + segmentDuration,
            text: segmentWords.join(' '),
            confidence: segment.confidence
          })
        }
      }
    }

    return optimized
  }

  // Convert transcription to different formats
  static formatAsSubtitles(
    segments: TranscriptionSegment[],
    format: 'srt' | 'vtt' = 'srt'
  ): string {
    if (format === 'srt') {
      return segments.map((segment, index) => {
        const start = this.formatSRTTime(segment.start)
        const end = this.formatSRTTime(segment.end)
        return `${index + 1}\n${start} --> ${end}\n${segment.text}\n`
      }).join('\n')
    } else {
      // WebVTT format
      let result = 'WEBVTT\n\n'
      result += segments.map(segment => {
        const start = this.formatVTTTime(segment.start)
        const end = this.formatVTTTime(segment.end)
        return `${start} --> ${end}\n${segment.text}\n`
      }).join('\n')
      return result
    }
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

  private static async readAudioFile(uri: string): Promise<Blob> {
    const response = await fetch(uri)
    return await response.blob()
  }

  // Utility methods
  static getTotalDuration(segments: TranscriptionSegment[]): number {
    if (segments.length === 0) return 0
    return Math.max(...segments.map(s => s.end))
  }

  static getWordCount(text: string): number {
    return text.trim().split(/\s+/).length
  }

  static estimateReadingTime(text: string, wordsPerMinute: number = 200): number {
    const words = this.getWordCount(text)
    return Math.ceil(words / wordsPerMinute)
  }

  static getConfidenceLevel(segments: TranscriptionSegment[]): 'high' | 'medium' | 'low' {
    const avgConfidence = segments.reduce((sum, s) => sum + (s.confidence || 0), 0) / segments.length
    
    if (avgConfidence >= 0.8) return 'high'
    if (avgConfidence >= 0.6) return 'medium'
    return 'low'
  }
}