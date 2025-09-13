import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { MMKVStorageService } from '@/services/storage/mmkv'
import { FirestoreService } from '@/services/firebase/firestore'
import { Box, BoxStatus, Idea, RoughScript, RefinedScript, Note } from '@/types/boxes'

interface BoxesState {
  boxes: Box[]
  currentBox: Box | null
  isLoading: boolean
  error: string | null
  
  // Actions
  createBox: (title: string, userId: string) => Promise<Box>
  updateBox: (boxId: string, updates: Partial<Box>) => Promise<void>
  deleteBox: (boxId: string, userId: string) => Promise<void>
  setCurrentBox: (box: Box | null) => void
  
  // Content actions
  addIdea: (boxId: string, idea: Omit<Idea, 'id' | 'createdAt'>) => Promise<void>
  updateIdea: (boxId: string, ideaId: string, updates: Partial<Idea>) => Promise<void>
  deleteIdea: (boxId: string, ideaId: string) => Promise<void>
  
  addRoughScript: (boxId: string, script: Omit<RoughScript, 'id' | 'createdAt'>) => Promise<void>
  updateRoughScript: (boxId: string, scriptId: string, updates: Partial<RoughScript>) => Promise<void>
  deleteRoughScript: (boxId: string, scriptId: string) => Promise<void>
  
  addRefinedScript: (boxId: string, script: Omit<RefinedScript, 'id' | 'createdAt' | 'version'>) => Promise<void>
  updateRefinedScript: (boxId: string, scriptId: string, updates: Partial<RefinedScript>) => Promise<void>
  deleteRefinedScript: (boxId: string, scriptId: string) => Promise<void>
  
  addNote: (boxId: string, note: Omit<Note, 'id' | 'createdAt'>) => Promise<void>
  updateNote: (boxId: string, noteId: string, updates: Partial<Note>) => Promise<void>
  deleteNote: (boxId: string, noteId: string) => Promise<void>
  
  // Status actions
  updateBoxStatus: (boxId: string, status: BoxStatus) => Promise<void>
  
  // Utility actions
  loadBoxes: (userId: string) => Promise<void>
  clearError: () => void
  setLoading: (loading: boolean) => void
  
  // Selectors
  getBoxById: (boxId: string) => Box | undefined
  getBoxesByStatus: (status: BoxStatus) => Box[]
  getRecentBoxes: (limit?: number) => Box[]
}

const generateId = () => Date.now().toString() + Math.random().toString(36).substr(2, 9)

export const useBoxesStore = create<BoxesState>()(
  persist(
    (set, get) => ({
      boxes: [],
      currentBox: null,
      isLoading: false,
      error: null,

      createBox: async (title: string, userId: string) => {
        set({ isLoading: true, error: null })
        
        try {
          const newBox: Box = {
            id: generateId(),
            title: title.trim(),
            status: 'idea',
            createdAt: Date.now(),
            updatedAt: Date.now(),
            ideas: [],
            roughScripts: [],
            refinedScripts: [],
            notes: [],
            progress: {
              ideasCount: 0,
              scriptsCount: 0,
              notesCount: 0,
              completionPercentage: 0
            }
          }
          
          // Save locally first
          const { boxes } = get()
          const updatedBoxes = [...boxes, newBox]
          set({ boxes: updatedBoxes, isLoading: false })
          
          // Save to local storage
          MMKVStorageService.setBoxData(newBox.id, newBox)
          
          // Sync to cloud in background
          try {
            await FirestoreService.createBox(userId, newBox)
          } catch (syncError) {
            console.warn('Failed to sync new box to cloud:', syncError)
          }
          
          return newBox
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to create box',
            isLoading: false 
          })
          throw error
        }
      },

      updateBox: async (boxId: string, updates: Partial<Box>) => {
        const { boxes } = get()
        const boxIndex = boxes.findIndex(box => box.id === boxId)
        
        if (boxIndex === -1) {
          throw new Error('Box not found')
        }
        
        const updatedBox = {
          ...boxes[boxIndex],
          ...updates,
          updatedAt: Date.now()
        }
        
        const updatedBoxes = [...boxes]
        updatedBoxes[boxIndex] = updatedBox
        
        set({ boxes: updatedBoxes })
        
        // Update current box if it's the one being updated
        const { currentBox } = get()
        if (currentBox?.id === boxId) {
          set({ currentBox: updatedBox })
        }
        
        // Save to local storage
        MMKVStorageService.setBoxData(boxId, updatedBox)
      },

      deleteBox: async (boxId: string, userId: string) => {
        const { boxes, currentBox } = get()
        
        try {
          // Remove from state
          const updatedBoxes = boxes.filter(box => box.id !== boxId)
          set({ 
            boxes: updatedBoxes,
            currentBox: currentBox?.id === boxId ? null : currentBox
          })
          
          // Remove from local storage
          MMKVStorageService.removeBoxData(boxId)
          
          // Remove from cloud
          try {
            await FirestoreService.deleteBox(userId, boxId)
          } catch (syncError) {
            console.warn('Failed to delete box from cloud:', syncError)
          }
        } catch (error) {
          set({ error: error instanceof Error ? error.message : 'Failed to delete box' })
          throw error
        }
      },

      setCurrentBox: (box: Box | null) => {
        set({ currentBox: box })
      },

      addIdea: async (boxId: string, idea: Omit<Idea, 'id' | 'createdAt'>) => {
        const newIdea: Idea = {
          ...idea,
          id: generateId(),
          createdAt: Date.now()
        }
        
        await get().updateBox(boxId, {
          ideas: [...(get().getBoxById(boxId)?.ideas || []), newIdea]
        })
      },

      updateIdea: async (boxId: string, ideaId: string, updates: Partial<Idea>) => {
        const box = get().getBoxById(boxId)
        if (!box) throw new Error('Box not found')
        
        const updatedIdeas = box.ideas.map(idea => 
          idea.id === ideaId 
            ? { ...idea, ...updates, updatedAt: Date.now() }
            : idea
        )
        
        await get().updateBox(boxId, { ideas: updatedIdeas })
      },

      deleteIdea: async (boxId: string, ideaId: string) => {
        const box = get().getBoxById(boxId)
        if (!box) throw new Error('Box not found')
        
        const updatedIdeas = box.ideas.filter(idea => idea.id !== ideaId)
        await get().updateBox(boxId, { ideas: updatedIdeas })
      },

      addRoughScript: async (boxId: string, script: Omit<RoughScript, 'id' | 'createdAt'>) => {
        const newScript: RoughScript = {
          ...script,
          id: generateId(),
          createdAt: Date.now(),
          takes: []
        }
        
        await get().updateBox(boxId, {
          roughScripts: [...(get().getBoxById(boxId)?.roughScripts || []), newScript]
        })
      },

      updateRoughScript: async (boxId: string, scriptId: string, updates: Partial<RoughScript>) => {
        const box = get().getBoxById(boxId)
        if (!box) throw new Error('Box not found')
        
        const updatedScripts = box.roughScripts.map(script => 
          script.id === scriptId 
            ? { ...script, ...updates, updatedAt: Date.now() }
            : script
        )
        
        await get().updateBox(boxId, { roughScripts: updatedScripts })
      },

      deleteRoughScript: async (boxId: string, scriptId: string) => {
        const box = get().getBoxById(boxId)
        if (!box) throw new Error('Box not found')
        
        const updatedScripts = box.roughScripts.filter(script => script.id !== scriptId)
        await get().updateBox(boxId, { roughScripts: updatedScripts })
      },

      addRefinedScript: async (boxId: string, script: Omit<RefinedScript, 'id' | 'createdAt' | 'version'>) => {
        const box = get().getBoxById(boxId)
        const nextVersion = (box?.refinedScripts.length || 0) + 1
        
        const newScript: RefinedScript = {
          ...script,
          id: generateId(),
          createdAt: Date.now(),
          version: nextVersion,
          isAIGenerated: true
        }
        
        await get().updateBox(boxId, {
          refinedScripts: [...(box?.refinedScripts || []), newScript]
        })
      },

      updateRefinedScript: async (boxId: string, scriptId: string, updates: Partial<RefinedScript>) => {
        const box = get().getBoxById(boxId)
        if (!box) throw new Error('Box not found')
        
        const updatedScripts = box.refinedScripts.map(script => 
          script.id === scriptId 
            ? { ...script, ...updates, updatedAt: Date.now() }
            : script
        )
        
        await get().updateBox(boxId, { refinedScripts: updatedScripts })
      },

      deleteRefinedScript: async (boxId: string, scriptId: string) => {
        const box = get().getBoxById(boxId)
        if (!box) throw new Error('Box not found')
        
        const updatedScripts = box.refinedScripts.filter(script => script.id !== scriptId)
        await get().updateBox(boxId, { refinedScripts: updatedScripts })
      },

      addNote: async (boxId: string, note: Omit<Note, 'id' | 'createdAt'>) => {
        const newNote: Note = {
          ...note,
          id: generateId(),
          createdAt: Date.now()
        }
        
        await get().updateBox(boxId, {
          notes: [...(get().getBoxById(boxId)?.notes || []), newNote]
        })
      },

      updateNote: async (boxId: string, noteId: string, updates: Partial<Note>) => {
        const box = get().getBoxById(boxId)
        if (!box) throw new Error('Box not found')
        
        const updatedNotes = box.notes.map(note => 
          note.id === noteId 
            ? { ...note, ...updates, updatedAt: Date.now() }
            : note
        )
        
        await get().updateBox(boxId, { notes: updatedNotes })
      },

      deleteNote: async (boxId: string, noteId: string) => {
        const box = get().getBoxById(boxId)
        if (!box) throw new Error('Box not found')
        
        const updatedNotes = box.notes.filter(note => note.id !== noteId)
        await get().updateBox(boxId, { notes: updatedNotes })
      },

      updateBoxStatus: async (boxId: string, status: BoxStatus) => {
        await get().updateBox(boxId, { status })
      },

      loadBoxes: async (userId: string) => {
        set({ isLoading: true, error: null })
        
        try {
          // Load from local storage first
          const localBoxes = Object.values(MMKVStorageService.getAllBoxes<Box>())
          set({ boxes: localBoxes, isLoading: false })
          
          // Then sync from cloud in background
          try {
            const cloudBoxes = await FirestoreService.getUserBoxes(userId)
            if (cloudBoxes.length > 0) {
              set({ boxes: cloudBoxes })
              
              // Update local storage
              cloudBoxes.forEach(box => {
                MMKVStorageService.setBoxData(box.id, box)
              })
            }
          } catch (syncError) {
            console.warn('Failed to load boxes from cloud:', syncError)
          }
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to load boxes',
            isLoading: false 
          })
        }
      },

      clearError: () => {
        set({ error: null })
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading })
      },

      getBoxById: (boxId: string) => {
        return get().boxes.find(box => box.id === boxId)
      },

      getBoxesByStatus: (status: BoxStatus) => {
        return get().boxes.filter(box => box.status === status)
      },

      getRecentBoxes: (limit = 5) => {
        return get().boxes
          .sort((a, b) => b.updatedAt - a.updatedAt)
          .slice(0, limit)
      }
    }),
    {
      name: 'boxes-storage',
      storage: createJSONStorage(() => ({
        getItem: (key: string) => MMKVStorageService.getUserData(key),
        setItem: (key: string, value: string) => MMKVStorageService.setUserData(key, value),
        removeItem: (key: string) => MMKVStorageService.removeUserData(key),
      })),
      partialize: (state) => ({ 
        boxes: state.boxes
      }),
    }
  )
)