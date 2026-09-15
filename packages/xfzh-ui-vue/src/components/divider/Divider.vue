<script setup lang="ts">
import { computed, useSlots } from 'vue'
import { useNamespace } from '../../composables/useNamespace'

defineOptions({ name: 'XfDivider' })

const props = withDefaults(
  defineProps<{
    direction?: 'horizontal' | 'vertical'
    dashed?: boolean
    contentPosition?: 'left' | 'center' | 'right'
  }>(),
  {
    direction: 'horizontal',
    contentPosition: 'center',
  },
)

const slots = useSlots()
const ns = useNamespace('divider')
const hasContent = computed(() => props.direction === 'horizontal' && Boolean(slots.default))

const classes = computed(() => [
  ns.b(),
  ns.m(props.direction),
  ns.is('dashed', props.dashed),
  ns.is('with-text', hasContent.value),
  hasContent.value ? ns.m(props.contentPosition) : '',
])
</script>

<template>
  <div :class="classes" :role="direction === 'vertical' ? 'separator' : 'separator'">
    <span v-if="hasContent" :class="ns.e('text')">
      <slot />
    </span>
  </div>
</template>
