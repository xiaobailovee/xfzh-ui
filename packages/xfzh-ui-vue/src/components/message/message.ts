export type XfMessageType = 'success' | 'warning' | 'danger' | 'info'

export interface XfMessageOptions {
  type?: XfMessageType
  content: string
  duration?: number
}

export interface XfMessageItem extends XfMessageOptions {
  id: number
}
