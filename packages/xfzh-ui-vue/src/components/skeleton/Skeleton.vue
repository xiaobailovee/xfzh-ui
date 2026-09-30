<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import type { XfSkeletonProps } from './skeleton'

defineOptions({ name: 'XfSkeleton' })

const props = withDefaults(defineProps<XfSkeletonProps>(), {
  loading: true,
  avatar: false,
  title: true,
  rows: 3,
  animated: true,
  size: undefined,
})

const ns = useNamespace('skeleton')

const rowArray = computed(() => Array.from({ length: Math.max(0, Math.floor(props.rows)) }, (_, i) => i))
</script>

<template>
  <div v-if="loading" :class="[ns.b(), ns.m(size ?? 'md'), ns.is('animated', animated)]" aria-busy="true">
    <div v-if="avatar" :class="ns.e('avatar')" />
    <div :class="ns.e('main')">
      <div v-if="title" :class="[ns.e('title'), ns.e('block')]" />
      <span
        v-for="row in rowArray"
        :key="row"
        :class="[ns.e('paragraph'), ns.e('block'), ns.is('last', row === rowArray.length - 1 && rows > 1)]"
      />
    </div>
  </div>
  <div v-else :class="[ns.e('content'), ns.m(size ?? 'md')]" aria-busy="false">
    <slot />
  </div>
</template>
