import { useState, useRef, useCallback } from 'react'

interface AudioState {
  isRecording: boolean
  isPlaying: boolean
  duration: number
  currentTime: number
}

export function useAudio() {
  const [state, setState] = useState<AudioState>({
    isRecording: false,
    isPlaying: false,
    duration: 0,
    currentTime: 0,
  })

  const [recordings, setRecordings] = useState<string[]>([])
  const audioRef = useRef<any>(null)

  const startRecording = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, isRecording: true, duration: 0 }))
      // Audio recording implementation would go here
      console.log('Starting audio recording...')
    } catch (error) {
      console.error('Failed to start recording:', error)
    }
  }, [])

  const stopRecording = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, isRecording: false }))
      // Stop recording and save file
      const recordingUri = `recording_${Date.now()}.m4a`
      setRecordings(prev => [...prev, recordingUri])
      console.log('Stopped recording:', recordingUri)
      return recordingUri
    } catch (error) {
      console.error('Failed to stop recording:', error)
      return null
    }
  }, [])

  const playAudio = useCallback(async (uri: string) => {
    try {
      setState(prev => ({ ...prev, isPlaying: true, currentTime: 0 }))
      console.log('Playing audio:', uri)
    } catch (error) {
      console.error('Failed to play audio:', error)
    }
  }, [])

  const pauseAudio = useCallback(() => {
    setState(prev => ({ ...prev, isPlaying: false }))
  }, [])

  const deleteRecording = useCallback((uri: string) => {
    setRecordings(prev => prev.filter(r => r !== uri))
  }, [])

  return {
    ...state,
    recordings,
    startRecording,
    stopRecording,
    playAudio,
    pauseAudio,
    deleteRecording,
  }
}