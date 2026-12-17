<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfChatMessage from './ChatMessage.vue'
import type { XfChatMessageItem, XfChatProps } from './chat'

defineOptions({ name: 'XfChat' })

const props = withDefaults(defineProps<XfChatProps>(), {
  messages: () => [],
  showAvatar: true,
  markdown: true,
  autoScroll: true,
  emptyText: '还没有消息，开始对话吧',
  maxWidth: undefined,
})

const emit = defineEmits<{
  copy: [message: XfChatMessageItem, content: string]
  retry: [message: XfChatMessageItem]
}>()

const ns = useNamespace('chat')
const listRef = ref<HTMLElement | null>(null)
const nearBottom = ref(true)

const rootStyle = computed(() => {
  if (props.maxWidth == null) return undefined
  const width = typeof props.maxWidth === 'number' ? `${props.maxWidth}px` : props.maxWidth
  return { '--xf-chat-max-width': width }
})

function onScroll() {
  const el = listRef.value
  if (!el) return
  nearBottom.value = el.scrollHeight - el.scrollTop - el.clientHeight < 48
}

function scrollToBottom(force = false) {
  nextTick(() => {
    const el = listRef.value
    if (!el) return
    if (force || (props.autoScroll && nearBottom.value)) {
      el.scrollTop = el.scrollHeight
      nearBottom.value = true
    }
  })
}

const signature = computed(() =>
  props.messages
    .map((message) => `${message.id ?? ''}:${message.content?.length ?? 0}:${message.status ?? ''}:${message.role}`)
    .join('|'),
)

watch(signature, () => {
  if (props.autoScroll) scrollToBottom()
})

watch(
  () => props.messages.length,
  (next, prev) => {
    if (next > prev && props.autoScroll) scrollToBottom(true)
  },
)

onMounted(() => scrollToBottom(true))

defineExpose({ scrollToBottom, listRef })
</script>

<template>
  <div :class="ns.b()" :style="rootStyle">
    <div v-if="$slots.header" :class="ns.e('header')">
      <slot name="header" />
    </div>

    <div ref="listRef" :class="ns.e('list')" role="log" aria-live="polite" @scroll="onScroll">
      <div v-if="messages.length === 0" :class="ns.e('empty')">
        <slot name="empty">{{ emptyText }}</slot>
      </div>
      <template v-else>
        <div v-for="(message, index) in messages" :key="message.id ?? index" :class="ns.e('item')">
          <slot name="message" :message="message" :index="index">
            <xf-chat-message
              :role="message.role"
              :content="message.content"
              :name="message.name"
              :avatar="message.avatar"
              :time="message.time"
              :status="message.status"
              :error="message.error"
              :markdown="markdown"
              :show-avatar="showAvatar"
              @copy="(content: string) => emit('copy', message, content)"
              @retry="emit('retry', message)"
            />
          </slot>
        </div>
      </template>
    </div>

    <div v-if="$slots.footer" :class="ns.e('footer')">
      <slot name="footer" />
    </div>
  </div>
</template>
