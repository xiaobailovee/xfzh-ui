<script setup lang="ts">
import { computed, ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import { useFormControl } from '../form/useFormControl'
import type { XfRateProps } from './rate'

defineOptions({ name: 'XfRate' })

const props = withDefaults(defineProps<XfRateProps>(), {
  modelValue: 0,
  count: 5,
  allowClear: true,
  texts: () => ['极差', '失望', '一般', '满意', '惊喜'],
})

const emit = defineEmits<{
  'update:modelValue': [value: number]
  change: [value: number]
}>()

const ns = useNamespace('rate')
const { disabled, notify } = useFormControl(props)
const hover = ref<number | null>(null)

const iconSize = computed(() => (props.size === 'sm' ? 16 : props.size === 'lg' ? 28 : 22))
const current = computed(() => hover.value ?? props.modelValue)
const text = computed(() => {
  const index = Math.ceil(current.value) - 1
  return index >= 0 ? props.texts[index] ?? '' : ''
})

function valueFrom(event: MouseEvent, index: number) {
  if (!props.allowHalf) return index
  const width = (event.currentTarget as HTMLElement).clientWidth || 1
  return event.offsetX < width / 2 ? index - 0.5 : index
}

function commit(value: number) {
  emit('update:modelValue', value)
  emit('change', value)
  notify('change')
}

function set(value: number) {
  if (disabled.value) return
  commit(props.allowClear && value === props.modelValue ? 0 : value)
}

function onKeydown(event: KeyboardEvent) {
  if (disabled.value) return
  const step = props.allowHalf ? 0.5 : 1
  if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
    event.preventDefault()
    commit(Math.min(props.count, props.modelValue + step))
  }
  if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
    event.preventDefault()
    commit(Math.max(0, props.modelValue - step))
  }
}

const classes = computed(() => [ns.b(), ns.m(props.size || 'md'), ns.is('disabled', disabled.value)])
</script>

<template>
  <div :class="classes" role="slider" :aria-valuenow="modelValue" :aria-valuemin="0" :aria-valuemax="count" :aria-disabled="disabled || undefined" tabindex="0" @keydown="onKeydown" @mouseleave="hover = null">
    <button
      v-for="index in count"
      :key="index"
      :class="ns.e('star')"
      type="button"
      :disabled="disabled"
      :aria-label="`${index} 星`"
      @mousemove="hover = disabled ? null : valueFrom($event, index)"
      @click="set(valueFrom($event, index))"
    >
      <xf-icon name="star" :size="iconSize" :style="{ color: voidColor }" />
      <span :class="ns.e('fill')" :style="{ width: `${Math.min(1, Math.max(0, current - index + 1)) * 100}%`, color }">
        <xf-icon name="star" :size="iconSize" />
      </span>
    </button>
    <span v-if="showText" :class="ns.e('text')">{{ text }}</span>
  </div>
</template>
