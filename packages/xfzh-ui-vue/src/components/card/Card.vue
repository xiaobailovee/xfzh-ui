<script setup lang="ts">
import { computed, useSlots } from 'vue'
import type { CSSProperties } from 'vue'
import { useNamespace } from '../../composables/useNamespace'

defineOptions({ name: 'XfCard' })

const props = withDefaults(
  defineProps<{
    header?: string
    shadow?: 'always' | 'hover' | 'never'
    bordered?: boolean
    bodyStyle?: CSSProperties
  }>(),
  { shadow: 'always', bordered: true },
)

const ns = useNamespace('card')
const slots = useSlots()

const hasHeader = computed(() => Boolean(props.header) || Boolean(slots.header))
</script>

<template>
  <div
    :class="[
      ns.b(),
      ns.is('bordered', bordered),
      ns.is(`shadow-${shadow}`),
    ]"
  >
    <div v-if="hasHeader" :class="ns.e('header')">
      <slot name="header">{{ header }}</slot>
    </div>
    <div :class="ns.e('body')" :style="bodyStyle">
      <slot />
    </div>
    <div v-if="slots.footer" :class="ns.e('footer')">
      <slot name="footer" />
    </div>
  </div>
</template>
