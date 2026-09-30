<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import { RESULT_DEFAULTS, type XfResultProps } from './result'

defineOptions({ name: 'XfResult' })

const props = withDefaults(defineProps<XfResultProps>(), {
  status: 'info',
  title: undefined,
  description: undefined,
  icon: undefined,
})

const ns = useNamespace('result')

const resolved = computed(() => RESULT_DEFAULTS[props.status] ?? RESULT_DEFAULTS.info)
const iconName = computed(() => props.icon ?? resolved.value.icon)
const title = computed(() => props.title ?? resolved.value.title)
</script>

<template>
  <div :class="[ns.b(), ns.m(status)]" role="status">
    <div :class="ns.e('icon')">
      <slot name="icon">
        <xf-icon :name="iconName" :size="32" />
      </slot>
    </div>
    <div :class="ns.e('title')">
      <slot name="title">{{ title }}</slot>
    </div>
    <div v-if="description || $slots.description" :class="ns.e('description')">
      <slot name="description">{{ description }}</slot>
    </div>
    <div v-if="$slots.default" :class="ns.e('extra')">
      <slot />
    </div>
  </div>
</template>
