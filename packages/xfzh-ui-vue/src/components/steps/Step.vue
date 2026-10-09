<script setup lang="ts">
import { computed, inject } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import { resolveStepStatus, stepsContextKey, type XfStepProps } from './steps'

defineOptions({ name: 'XfStep' })

const props = withDefaults(defineProps<XfStepProps>(), {
  disabled: false,
})

const steps = inject(stepsContextKey)!
if (!steps) throw new Error('XfStep 必须放在 XfSteps 内使用')

const ns = useNamespace('step')
const index = steps.register()
const status = computed(() => resolveStepStatus(index, steps.current.value, props.status, steps.status.value))
const isLast = computed(() => false)

const classes = computed(() => [
  ns.b(),
  ns.m(status.value),
  ns.is('clickable', steps.clickable.value && !props.disabled),
  ns.is('disabled', props.disabled),
])

function onClick() {
  if (props.disabled || !steps.clickable.value) return
  steps.select(index)
}
</script>

<template>
  <div :class="classes" role="listitem" :aria-current="status === 'process' ? 'step' : undefined" @click="onClick">
    <div :class="ns.e('head')">
      <span :class="ns.e('icon')">
        <slot name="icon">
          <xf-icon v-if="status === 'finish'" name="check" :size="14" />
          <xf-icon v-else-if="status === 'error'" name="close" :size="14" />
          <xf-icon v-else-if="icon" :name="icon" :size="14" />
          <span v-else>{{ index + 1 }}</span>
        </slot>
      </span>
      <span v-if="!isLast" :class="ns.e('line')" />
    </div>
    <div :class="ns.e('main')">
      <div :class="ns.e('title')">
        <slot name="title">{{ title }}</slot>
      </div>
      <div v-if="(description || $slots.description) && !steps.simple.value" :class="ns.e('desc')">
        <slot name="description">{{ description }}</slot>
      </div>
    </div>
  </div>
</template>
