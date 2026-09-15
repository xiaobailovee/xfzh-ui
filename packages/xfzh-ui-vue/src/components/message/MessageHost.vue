<script setup lang="ts">
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import type { XfMessageItem } from './message'

defineOptions({ name: 'XfMessageHost' })

defineProps<{
  messages: XfMessageItem[]
}>()

const emit = defineEmits<{
  close: [id: number]
}>()

const ns = useNamespace('message')

function iconName(type: XfMessageItem['type']) {
  if (type === 'success') return 'success'
  if (type === 'warning') return 'warning'
  if (type === 'danger') return 'error'
  return 'info'
}
</script>

<template>
  <div :class="ns.b()">
    <TransitionGroup name="xf-message">
      <div
        v-for="item in messages"
        :key="item.id"
        :class="[ns.e('item'), ns.em('item', item.type ?? 'info')]"
        role="status"
      >
        <xf-icon :name="iconName(item.type)" :size="16" />
        <span>{{ item.content }}</span>
        <button type="button" :class="ns.e('close')" aria-label="关闭" @click="emit('close', item.id)">
          <xf-icon name="close" :size="12" />
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>
