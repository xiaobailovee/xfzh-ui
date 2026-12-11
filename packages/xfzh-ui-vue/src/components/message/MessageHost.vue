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

function iconName(item: XfMessageItem) {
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
        role="status"
      >
        <div :class="ns.e('box')" :style="item.color ? { color: item.color } : undefined">
          <xf-icon :class="ns.e('icon')" :name="iconName(item)" :size="16" />
          <span :class="ns.e('content')">{{ item.content }}</span>
          <button
            v-if="item.closable"
            type="button"
            :class="ns.e('close')"
            aria-label="关闭"
            @click="emit('close', item.id)"
          >
            <xf-icon name="close" :size="12" />
          </button>
        </div>
      </div>
    </TransitionGroup>
  </div>
</template>
