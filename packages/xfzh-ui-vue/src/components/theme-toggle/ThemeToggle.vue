<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useConfig } from '../../composables/useConfig'
import { useNamespace } from '../../composables/useNamespace'
import { documentTheme, syncDocumentTheme, watchDocumentTheme } from '../../composables/useTheme'
import { oppositeTheme, transitionTheme } from '../../composables/theme-transition'
import XfIcon from '../icon/Icon.vue'
import type { XfThemeToggleProps } from './theme-toggle'

defineOptions({ name: 'XfThemeToggle' })

const props = withDefaults(defineProps<XfThemeToggleProps>(), {
  transition: 'circle-click',
  duration: 2000,
  round: false,
  disabled: false,
})

const emit = defineEmits<{
  'update:modelValue': [theme: 'light' | 'dark']
  change: [theme: 'light' | 'dark']
  click: [event: MouseEvent]
}>()

const ns = useNamespace('theme-toggle')
const config = useConfig()
const size = computed(() => props.size ?? config.value.size)
syncDocumentTheme()
watchDocumentTheme()
const resolved = computed(() => documentTheme.value)

const classes = computed(() => [
  ns.b(),
  ns.m(size.value),
  ns.is('round', props.round),
  ns.is('disabled', props.disabled),
  ns.is('dark', resolved.value === 'dark'),
])

const iconName = computed(() => (resolved.value === 'dark' ? 'sun' : 'moon'))
const iconSize = computed(() => (size.value === 'lg' ? 20 : size.value === 'sm' ? 14 : 18))
const label = computed(() => (resolved.value === 'dark' ? '切换亮色' : '切换暗色'))

async function onClick(event: MouseEvent) {
  if (props.disabled) {
    event.preventDefault()
    event.stopPropagation()
    return
  }
  emit('click', event)
  const next = oppositeTheme(resolved.value)
  await transitionTheme(next, {
    mode: props.transition,
    duration: props.duration,
    origin: { x: event.clientX, y: event.clientY },
  })
  emit('update:modelValue', next)
  emit('change', next)
}

onMounted(() => {
  syncDocumentTheme()
  watchDocumentTheme()
})
</script>

<template>
  <button
    type="button"
    :class="classes"
    :disabled="disabled"
    :aria-label="label"
    :aria-pressed="resolved === 'dark'"
    @click="onClick"
  >
    <slot>
      <xf-icon :name="iconName" :size="iconSize" />
    </slot>
  </button>
</template>
