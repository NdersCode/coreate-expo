export interface Box {
  id: string
  title: string
  description: string
  status: BoxStatus
  createdAt: Date
  updatedAt: Date
  userId: string
}

export type BoxStatus = 'draft' | 'active' | 'completed' | 'archived'

export interface ContentItem {
  id: string
  boxId: string
  type: ContentType
  title: string
  content: string
  order: number
  createdAt: Date
  updatedAt: Date
}

export type ContentType = 'idea' | 'script' | 'note' | 'audio' | 'caption'

export interface CreateBoxData {
  title: string
  description: string
}

export interface UpdateBoxData {
  title?: string
  description?: string
  status?: BoxStatus
}