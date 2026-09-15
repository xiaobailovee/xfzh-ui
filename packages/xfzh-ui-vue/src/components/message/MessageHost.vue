<script setup lang="ts">
import { useNamespace } from '../../composables/useNamespace'
import XIcon from '../icon/Icon.vue'
import type { XMessageItem } from './message'

defineOptions({ name: 'XMessageHost' })

defineProps<{
  messages: XMessageItem[]
}>()

const emit = defineEmits<{
  close: [id: number]
}>()

const ns = useNamespace('message')

function iconName(item: XMessageItem) {
  if (item.icon) return item.icon
  if (item.type === 'success') return 'success'
  if (item.type === 'warning') return 'warning'
  if (item.type === 'danger') return 'error'
  return 'info'
}
</script>

<template>
  <div :class="ns.b()">
    <TransitionGroup :name="ns.b()" tag="div" :class="ns.e('list')">
      <div
        v-for="item in messages"
        :key="item.id"
        :class="[ns.e('item'), ns.em('item', item.type)]"
        :style="item.color ? { color: item.color } : undefined"
        role="status"
      >
        <x-icon :name="iconName(item)" :size="16" />
        <span :class="ns.e('content')">{{ item.content }}</span>
        <button
          v-if="item.closable"
          type="button"
          :class="ns.e('close')"
          aria-label="关闭"
          @click="emit('close', item.id)"
        >
          <x-icon name="close" :size="12" />
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>
