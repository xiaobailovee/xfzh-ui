export type XfImageFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'

export interface XfImageProps {
  src?: string
  fallback?: string
  alt?: string
  fit?: XfImageFit
  lazy?: boolean
  preview?: boolean
  previewList?: string[]
  initialIndex?: number
  width?: number | string
  height?: number | string
  zIndex?: number
}
