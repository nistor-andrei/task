export interface Book {
  id: number
  title: string
  description: string | null
  imageUrl: string | null
}

export interface BookItemProps {
  title: string
  description?: string | null
  imageUrl?: string | null
  onImageError?: () => void
}

