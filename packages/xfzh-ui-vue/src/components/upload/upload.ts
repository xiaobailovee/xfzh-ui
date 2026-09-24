import type { XfFieldStatus } from '../form/form'

export type XfUploadStatus = 'ready' | 'uploading' | 'done' | 'error'

export interface XfUploadFile {
  uid: string
  name: string
  size: number
  type: string
  status: XfUploadStatus
  percent: number
  url?: string
  raw?: File
}

export interface XfUploadRequest {
  file: XfUploadFile
  onProgress: (percent: number) => void
  onSuccess: (url?: string) => void
  onError: () => void
}

export interface XfUploadProps {
  modelValue?: XfUploadFile[]
  accept?: string
  multiple?: boolean
  disabled?: boolean
  drag?: boolean
  listType?: 'text' | 'picture'
  limit?: number
  action?: string
  name?: string
  headers?: Record<string, string>
  data?: Record<string, string>
  autoUpload?: boolean
  showFileList?: boolean
  status?: XfFieldStatus
  beforeUpload?: (file: File, list: XfUploadFile[]) => boolean | Promise<boolean>
  customRequest?: (request: XfUploadRequest) => void
}
