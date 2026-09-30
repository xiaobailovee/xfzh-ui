<script setup lang="ts">
import { provide, reactive } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { LIST_KEY } from './list'
import type { XfListProps } from './list'

defineOptions({ name: 'XfList' })

const props = withDefaults(defineProps<XfListProps>(), {
  header: undefined,
  footer: undefined,
  bordered: true,
  split: true,
  size: undefined,
})

const ns = useNamespace('list')

provide(LIST_KEY, reactive({ size: () => props.size }))
</script>

<template>
  <div :class="[ns.b(), ns.is('bordered', bordered), ns.is('split', split), ns.m(size ?? 'md')]">
    <div v-if="header || $slots.header" :class="ns.e('header')">
      <slot name="header">{{ header }}</slot>
    </div>
    <ul :class="ns.e('items')">
      <slot />
    </ul>
    <div v-if="footer || $slots.footer" :class="ns.e('footer')">
      <slot name="footer">{{ footer }}</slot>
    </div>
  </div>
</template>
