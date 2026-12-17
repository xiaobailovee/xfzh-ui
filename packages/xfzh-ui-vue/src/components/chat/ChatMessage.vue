<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import XfMarkdownViewer from '../markdown-viewer/MarkdownViewer.vue'
import { chatInitial, formatChatTime, type XfChatMessageProps } from './chat'

defineOptions({ name: 'XfChatMessage' })

const props = withDefaults(defineProps<XfChatMessageProps>(), {
  role: 'assistant',
  content: '',
  name: undefined,
  avatar: undefined,
  time: undefined,
  status: 'done',
  error: undefined,
  markdown: true,
  showAvatar: true,
  showActions: true,
})

const emit = defineEmits<{
  copy: [content: string]
  retry: []
}>()

const ns = useNamespace('chat-message')
const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | undefined

const isAssistant = computed(() => props.role === 'assistant')
const initial = computed(() => chatInitial(props.name, props.role))
const timeText = computed(() => formatChatTime(props.time))
const streaming = computed(() => props.status === 'streaming')
const failed = computed(() => props.status === 'error')
const displayName = computed(() => props.name ?? (props.role === 'user' ? '我' : props.role === 'assistant' ? '助手' : '系统'))
const useMarkdown = computed(() => isAssistant.value && props.markdown)

async function copy() {
  const text = props.content ?? ''
  try {
    if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(text)
    else {
      const area = document.createElement('textarea')
      area.value = text
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      document.execCommand?.('copy')
      document.body.removeChild(area)
    }
  } catch {
    return
  }
  copied.value = true
  emit('copy', text)
  if (copyTimer) clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copied.value = false
  }, 1500)
}

onBeforeUnmount(() => {
  if (copyTimer) clearTimeout(copyTimer)
})

defineExpose({ copy })
</script>

<template>
  <div
    :class="[
      ns.b(),
      ns.m(role),
      ns.is('streaming', streaming),
      ns.is('error', failed),
      ns.is('avatar', showAvatar),
    ]"
  >
    <div v-if="showAvatar && role !== 'system'" :class="ns.e('avatar')">
      <slot name="avatar">
        <img v-if="avatar" :src="avatar" :alt="displayName" :class="ns.e('avatar-img')" />
        <span v-else :class="ns.e('avatar-text')">{{ initial }}</span>
      </slot>
    </div>

    <div :class="ns.e('body')">
      <div v-if="role !== 'system'" :class="ns.e('meta')">
        <span :class="ns.e('name')">{{ displayName }}</span>
        <span v-if="timeText" :class="ns.e('time')">{{ timeText }}</span>
      </div>

      <div :class="ns.e('bubble')">
        <xf-markdown-viewer
          v-if="useMarkdown"
          :class="ns.e('markdown')"
          :source="content"
          @copy="(code: string) => emit('copy', code)"
        />
        <div v-else :class="ns.e('text')">{{ content }}</div>
        <span v-if="streaming" :class="ns.e('cursor')" aria-hidden="true" />
        <div v-if="failed" :class="ns.e('error')">
          <xf-icon name="circle-alert" :size="14" />
          <span>{{ error || '生成失败，请重试' }}</span>
          <button type="button" :class="ns.e('retry')" @click="emit('retry')">重试</button>
        </div>
      </div>

      <div v-if="showActions && role !== 'system'" :class="ns.e('actions')">
        <button
          type="button"
          :class="[ns.e('action'), ns.is('active', copied)]"
          :title="copied ? '已复制' : '复制'"
          :aria-label="copied ? '已复制' : '复制消息'"
          @click="copy"
        >
          <xf-icon :name="copied ? 'check' : 'copy'" :size="13" />
        </button>
        <button
          v-if="isAssistant"
          type="button"
          :class="ns.e('action')"
          title="重新生成"
          aria-label="重新生成"
          @click="emit('retry')"
        >
          <xf-icon name="refresh-cw" :size="13" />
        </button>
        <slot name="actions" :content="content" />
      </div>
    </div>
  </div>
</template>
