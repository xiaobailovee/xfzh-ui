<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfButton from '../button/Button.vue'
import XfIcon from '../icon/Icon.vue'
import { clampInput, type XfChatInputProps } from './chat'

defineOptions({ name: 'XfChatInput' })

const props = withDefaults(defineProps<XfChatInputProps>(), {
  modelValue: '',
  placeholder: '输入消息，Enter 发送，Shift + Enter 换行',
  disabled: false,
  streaming: false,
  submitText: '发送',
  stopText: '停止',
  sendOnEnter: true,
  rows: 2,
  maxRows: 6,
  maxLength: undefined,
  showCount: false,
  showAttach: false,
  showSend: true,
  clearOnSend: true,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  send: [value: string]
  stop: []
  attach: []
}>()

const ns = useNamespace('chat-input')
const areaRef = ref<HTMLTextAreaElement | null>(null)
const composing = ref(false)
const focused = ref(false)

const text = computed(() => clampInput(props.modelValue ?? '', props.maxLength))
const canSend = computed(() => !props.disabled && !props.streaming && text.value.trim().length > 0)
const countText = computed(() => `${text.value.length}${props.maxLength ? ` / ${props.maxLength}` : ''}`)

function resize() {
  const el = areaRef.value
  if (!el) return
  el.style.height = 'auto'
  const lineHeight = 22
  const padding = 14
  const maxHeight = lineHeight * Math.max(1, props.maxRows) + padding
  const next = Math.min(el.scrollHeight, maxHeight)
  el.style.height = `${Math.max(lineHeight + padding, next)}px`
  el.style.overflowY = el.scrollHeight > maxHeight ? 'auto' : 'hidden'
}

function onInput(event: Event) {
  const raw = (event.target as HTMLTextAreaElement).value
  const value = clampInput(raw, props.maxLength)
  if (value !== raw) (event.target as HTMLTextAreaElement).value = value
  emit('update:modelValue', value)
  nextTick(resize)
}

function submit() {
  if (!canSend.value) return
  const value = text.value.trim()
  emit('send', value)
  if (props.clearOnSend) {
    emit('update:modelValue', '')
    nextTick(() => {
      resize()
      areaRef.value?.focus()
    })
  }
}

function onKeydown(event: KeyboardEvent) {
  if (event.key !== 'Enter' || event.shiftKey) return
  if (!props.sendOnEnter || composing.value) return
  // 输入法组合中的回车用于确认候选词
  if (event.isComposing || event.keyCode === 229) return
  event.preventDefault()
  submit()
}

function onCompositionEnd() {
  composing.value = false
}

watch(
  () => props.modelValue,
  () => nextTick(resize),
)

watch(
  () => [props.rows, props.maxRows],
  () => nextTick(resize),
)

onMounted(resize)

defineExpose({ focus: () => areaRef.value?.focus(), resize, submit })
</script>

<template>
  <div :class="[ns.b(), ns.is('disabled', disabled), ns.is('focus', focused)]">
    <div :class="ns.e('box')">
      <textarea
        ref="areaRef"
        :class="ns.e('area')"
        :value="text"
        :rows="rows"
        :placeholder="placeholder"
        :disabled="disabled"
        :aria-label="placeholder"
        @input="onInput"
        @keydown="onKeydown"
        @compositionstart="composing = true"
        @compositionend="onCompositionEnd"
        @focus="focused = true"
        @blur="focused = false"
      />

      <div :class="ns.e('footer')">
        <div :class="ns.e('tools')">
          <slot name="tools">
            <button
              v-if="showAttach"
              type="button"
              :class="ns.e('tool')"
              :disabled="disabled"
              title="添加附件"
              aria-label="添加附件"
              @click="emit('attach')"
            >
              <xf-icon name="paperclip" :size="17" />
            </button>
          </slot>
        </div>

        <div :class="ns.e('send-area')">
          <span v-if="showCount" :class="ns.e('count')">{{ countText }}</span>
          <slot name="send">
            <xf-button
              v-if="streaming"
              type="danger"
              plain
              round
              size="sm"
              icon="square"
              @click="emit('stop')"
            >
              {{ stopText }}
            </xf-button>
            <xf-button
              v-else-if="showSend"
              type="primary"
              round
              size="sm"
              icon="send"
              :disabled="!canSend"
              @click="submit"
            >
              {{ submitText }}
            </xf-button>
          </slot>
        </div>
      </div>
    </div>
    <div v-if="$slots.hint" :class="ns.e('hint')">
      <slot name="hint" />
    </div>
  </div>
</template>
