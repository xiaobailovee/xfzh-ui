import XfChat from './Chat.vue'
import XfChatMessage from './ChatMessage.vue'
import XfChatInput from './ChatInput.vue'

export { XfChat, XfChatMessage, XfChatInput }
export { chatInitial, clampInput, formatChatTime } from './chat'
export type {
  XfChatInputProps,
  XfChatMessageItem,
  XfChatMessageProps,
  XfChatProps,
  XfChatRole,
  XfChatStatus,
} from './chat'
export default XfChat
