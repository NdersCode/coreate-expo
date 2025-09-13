import { useState, useEffect } from 'react'

export interface Box {
  id: string
  title: string
  description: string
  createdAt: Date
  updatedAt: Date
}

export function useBoxes() {
  const [boxes, setBoxes] = useState<Box[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchBoxes = async () => {
    try {
      setLoading(true)
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      setBoxes([])
      setError(null)
    } catch (err) {
      setError('Failed to load boxes')
    } finally {
      setLoading(false)
    }
  }

  const createBox = async (data: Pick<Box, 'title' | 'description'>) => {
    try {
      const newBox: Box = {
        id: Date.now().toString(),
        title: data.title,
        description: data.description,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      setBoxes(prev => [...prev, newBox])
    } catch (err) {
      setError('Failed to create box')
    }
  }

  useEffect(() => {
    fetchBoxes()
  }, [])

  return {
    boxes,
    loading,
    error,
    fetchBoxes,
    createBox,
  }
}