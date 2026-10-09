<script setup lang="ts">
import { computed, provide } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { COLLAPSE_KEY, type XfCollapseName } from './collapse'

defineOptions({ name: 'XfCollapse' })

const props = withDefaults(
  defineProps<{
    modelValue?: XfCollapseName | XfCollapseName[]
    accordion?: boolean
  }>(),
  {
    modelValue: () => [],
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: XfCollapseName[]]
  change: [value: XfCollapseName[]]
}>()

const ns = useNamespace('collapse')

const active = computed(() => (Array.isArray(props.modelValue) ? props.modelValue : [props.modelValue]))

function toggle(name: XfCollapseName) {
  let next: XfCollapseName[]
  if (props.accordion) {
    next = active.value.includes(name) ? [] : [name]
  } else {
    next = active.value.includes(name) ? active.value.filter((item) => item !== name) : [...active.value, name]
  }
  emit('update:modelValue', next)
  emit('change', next)
}

let seq = 0

provide(COLLAPSE_KEY, { active, toggle, register: () => seq++ })
</script>

<template>
  <div :class="ns.b()">
    <slot />
  </div>
</template>
