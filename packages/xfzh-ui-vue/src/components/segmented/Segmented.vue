<script setup lang="ts">
import { computed, nextTick, onMounted, provide, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useConfig } from '../../composables/useConfig'
import { useFormControl } from '../form/useFormControl'
import XfIcon from '../icon/Icon.vue'
import {
  normalizeOption,
  segmentedContextKey,
  type XfSegmentedProps,
  type XfSegmentedValue,
} from './segmented'

defineOptions({ name: 'XfSegmented' })

const props = withDefaults(defineProps<XfSegmentedProps>(), {
  options: () => [],
  block: false,
  shape: 'round',
})

const emit = defineEmits<{
  'update:modelValue': [value: XfSegmentedValue]
  change: [value: XfSegmentedValue]
}>()

const ns = useNamespace('segmented')
const config = useConfig()
const { disabled, size, notify } = useFormControl(props)
const rootRef = ref<HTMLElement | null>(null)
const thumb = ref<Record<string, string>>({ opacity: '0' })

const items = computed(() => props.options.map(normalizeOption))
const resolvedSize = computed(() => size.value ?? config.value.size)

function select(value: XfSegmentedValue) {
  if (disabled.value) return
  const item = items.value.find((entry) => entry.value === value)
  if (!item || item.disabled) return
  emit('update:modelValue', value)
  emit('change', value)
  notify('change')
}

function updateThumb() {
  const root = rootRef.value
  if (!root) return
  const active = root.querySelector<HTMLElement>('.is-active')
  if (!active) {
    thumb.value = { opacity: '0' }
    return
  }
  thumb.value = {
    opacity: '1',
    width: `${active.offsetWidth}px`,
    height: `${active.offsetHeight}px`,
    transform: `translate(${active.offsetLeft}px, ${active.offsetTop}px)`,
  }
}

onMounted(() => nextTick(updateThumb))
watch(
  () => [props.modelValue, props.options, props.block, props.size, props.shape],
  () => nextTick(updateThumb),
)

provide(segmentedContextKey, {
  value: computed(() => props.modelValue),
  disabled,
  size: resolvedSize,
  select,
})

const classes = computed(() => [
  ns.b(),
  ns.m(resolvedSize.value),
  ns.m(props.shape),
  ns.is('block', props.block),
  ns.is('disabled', disabled.value),
])
</script>

<template>
  <div ref="rootRef" :class="classes" role="radiogroup">
    <div :class="ns.e('thumb')" :style="thumb" aria-hidden="true" />
    <template v-if="items.length">
      <button
        v-for="item in items"
        :key="String(item.value)"
        type="button"
        role="radio"
        :class="[ns.e('item'), ns.is('active', item.value === modelValue), ns.is('disabled', item.disabled)]"
        :aria-checked="item.value === modelValue"
        :disabled="disabled || item.disabled"
        @click="select(item.value)"
      >
        <xf-icon v-if="item.icon" :name="item.icon" :size="16" />
        <span>{{ item.label }}</span>
      </button>
    </template>
    <slot v-else />
  </div>
</template>
