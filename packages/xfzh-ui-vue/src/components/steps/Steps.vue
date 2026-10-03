<script setup lang="ts">
import { computed, provide, ref } from 'vue'
import { useConfig } from '../../composables/useConfig'
import { useNamespace } from '../../composables/useNamespace'
import { stepsContextKey, type XfStepsProps } from './steps'
import XfStep from './Step.vue'

defineOptions({ name: 'XfSteps' })

const props = withDefaults(defineProps<XfStepsProps>(), {
  direction: 'horizontal',
  status: 'process',
  simple: false,
  alignCenter: false,
  items: () => [],
})

const emit = defineEmits<{
  'update:modelValue': [index: number]
  'update:current': [index: number]
  change: [index: number]
}>()

const ns = useNamespace('steps')
const config = useConfig()
let seq = 0
const registered = ref(0)

const current = computed(() => props.modelValue ?? props.current ?? 0)
const size = computed(() => props.size ?? config.value.size)

function register() {
  const index = seq
  seq += 1
  registered.value = seq
  return index
}

function select(index: number) {
  emit('update:modelValue', index)
  emit('update:current', index)
  emit('change', index)
}

provide(stepsContextKey, {
  current,
  status: computed(() => props.status),
  direction: computed(() => props.direction),
  simple: computed(() => props.simple),
  clickable: computed(() => props.modelValue != null || props.current != null),
  register,
  select,
})

const classes = computed(() => [
  ns.b(),
  ns.m(props.direction),
  ns.m(size.value),
  ns.is('simple', props.simple),
  ns.is('center', props.alignCenter),
])
</script>

<template>
  <div :class="classes" role="list">
    <template v-if="items.length">
      <xf-step
        v-for="(item, index) in items"
        :key="index"
        :title="item.title"
        :description="item.description"
        :icon="item.icon"
        :status="item.status"
        :disabled="item.disabled"
      />
    </template>
    <slot v-else />
  </div>
</template>
