export type XfChatRole = 'user' | 'assistant' | 'system'
export type XfChatStatus = 'done' | 'streaming' | 'error'

export interface XfChatMessageItem {
  /** 唯一标识，未提供时按索引渲染 */
  id?: string | number
  role: XfChatRole
  content: string
  /** 发送者名称 */
  name?: string
  /** 头像地址，缺省时显示名称首字 */
  avatar?: string
  /** 时间，字符串原样展示，日期或时间戳格式化为 HH:mm */
  time?: string | number | Date
  status?: XfChatStatus
  /** 出错时的提示文案 */
  error?: string
  /** 业务附加数据，原样传给自定义插槽 */
  meta?: unknown
}

export interface XfChatProps {
  messages?: XfChatMessageItem[]
  showAvatar?: boolean
  /** 助手消息按 Markdown 渲染 */
  markdown?: boolean
  /** 新消息到来时自动滚动到底部 */
  autoScroll?: boolean
  emptyText?: string
  /** 消息气泡最大宽度 */
  maxWidth?: number | string
}

export interface XfChatMessageProps {
  role?: XfChatRole
  content?: string
  name?: string
  avatar?: string
  time?: string | number | Date
  status?: XfChatStatus
  error?: string
  markdown?: boolean
  showAvatar?: boolean
  /** 是否显示复制与重试操作 */
  showActions?: boolean
}

export interface XfChatInputProps {
  modelValue?: string
  placeholder?: string
  disabled?: boolean
  /** 正在流式生成，显示停止按钮并禁止发送 */
  streaming?: boolean
  submitText?: string
  stopText?: string
  sendOnEnter?: boolean
  rows?: number
  maxRows?: number
  maxLength?: number
  showCount?: boolean
  showAttach?: boolean
  showSend?: boolean
  /** 发送后清空输入框 */
  clearOnSend?: boolean
}

export function formatChatTime(value: string | number | Date | undefined): string {
  if (value == null || value === '') return ''
  if (typeof value === 'string') return value
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  return `${hours}:${minutes}`
}

export function chatInitial(name?: string, role?: XfChatRole): string {
  const text = (name ?? '').trim()
  if (text) return text.slice(0, 1).toUpperCase()
  if (role === 'assistant') return 'AI'
  if (role === 'system') return '系'
  return '我'
}

export function clampInput(value: string, maxLength?: number): string {
  if (maxLength == null || maxLength <= 0) return value
  return value.length > maxLength ? value.slice(0, maxLength) : value
}
