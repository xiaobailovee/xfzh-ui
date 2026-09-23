<script setup lang="ts">
import { computed, useSlots } from 'vue'
import { useConfig, type XfSize } from '../../composables/useConfig'
import { useNamespace } from '../../composables/useNamespace'
import XfTimelineItem from './TimelineItem.vue'
import type { XfTimelineDirection, XfTimelineItemData, XfTimelineMode } from './timeline'

defineOptions({ name: 'XfTimeline' })

const props = withDefaults(
  defineProps<{
    mode?: XfTimelineMode
    direction?: XfTimelineDirection
    reverse?: boolean
    pending?: boolean | string
    size?: XfSize
    items?: XfTimelineItemData[]
  }>(),
  {
    mode: 'left',
    direction: 'vertical',
    reverse: false,
    pending: false,
  },
)

const ns = useNamespace('timeline')
const config = useConfig()
const slots = useSlots()
const size = computed(() => props.size ?? config.value.size)

const nodes = computed(() => {
  const list = props.items ? [...props.items] : []
  return props.reverse ? list.reverse() : list
})

const pendingText = computed(() => (typeof props.pending === 'string' ? props.pending : ''))
const showPending = computed(
  () => props.pending === true || pendingText.value !== '' || Boolean(slots.pending),
)
</script>

<template>
  <ol :class="[ns.b(), ns.m(mode), ns.m(direction), ns.m(size)]">
    <template v-if="items">
      <xf-timeline-item
        v-for="(item, index) in nodes"
        :key="item.key ?? index"
        :time="item.time"
        :title="item.title"
        :type="item.type"
        :color="item.color"
        :icon="item.icon"
        :hollow="item.hollow"
        :placement="item.placement"
      >
        <template v-if="item.content">{{ item.content }}</template>
      </xf-timeline-item>
    </template>
    <slot v-else />
    <xf-timeline-item v-if="showPending" pending hollow>
      <slot name="pending">{{ pendingText || '进行中' }}</slot>
    </xf-timeline-item>
  </ol>
</template>
