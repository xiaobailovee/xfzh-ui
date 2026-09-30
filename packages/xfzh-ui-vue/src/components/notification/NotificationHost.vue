<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import type { XfNotificationItem, XfNotificationPlacement } from './notification'

defineOptions({ name: 'XfNotificationHost' })

const props = defineProps<{
  items: XfNotificationItem[]
}>()

const emit = defineEmits<{
  close: [id: number]
  click: [item: XfNotificationItem]
}>()

const ns = useNamespace('notification')

const PLACEMENTS: XfNotificationPlacement[] = [
  'top-right',
  'top-left',
  'bottom-right',
  'bottom-left',
]

const groups = computed(() => {
  return PLACEMENTS.map((placement) => {
    const list = props.items.filter((item) => item.placement === placement)
    // 顶部角落里最新的一条贴近屏幕上缘
    const ordered = placement.startsWith('top') ? [...list].reverse() : list
    return { placement, items: ordered }
  }).filter((group) => group.items.length > 0)
})

function iconName(item: XfNotificationItem) {
  if (item.icon) return item.icon
  if (item.type === 'success') return 'success'
  if (item.type === 'warning') return 'warning'
  if (item.type === 'danger') return 'error'
  return 'info'
}
</script>

<template>
  <div
    v-for="group in groups"
    :key="group.placement"
    :class="[ns.b(), ns.m(group.placement)]"
    :aria-live="group.placement.startsWith('top') ? 'polite' : undefined"
  >
    <TransitionGroup :name="ns.b()">
      <div
        v-for="item in group.items"
        :key="item.id"
        :class="[ns.e('item'), ns.em('item', item.type)]"
        role="alert"
        @click="emit('click', item)"
      >
        <xf-icon :class="ns.e('icon')" :name="iconName(item)" :size="18" />
        <div :class="ns.e('main')">
          <div v-if="item.title" :class="ns.e('title')">{{ item.title }}</div>
          <div :class="[ns.e('content'), ns.is('plain', !item.title)]">{{ item.content }}</div>
        </div>
        <button
          v-if="item.closable"
          type="button"
          :class="ns.e('close')"
          aria-label="关闭"
          @click.stop="emit('close', item.id)"
        >
          <xf-icon name="close" :size="12" />
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>
