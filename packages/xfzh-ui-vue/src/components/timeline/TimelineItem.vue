<script setup lang="ts">
import { computed, useSlots } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import type { XfTimelinePlacement, XfTimelineType } from './timeline'

defineOptions({ name: 'XfTimelineItem' })

const props = withDefaults(
  defineProps<{
    time?: string
    title?: string
    type?: XfTimelineType
    color?: string
    icon?: string
    hollow?: boolean
    placement?: XfTimelinePlacement
    pending?: boolean
  }>(),
  {
    type: 'primary',
    hollow: false,
    pending: false,
  },
)

const ns = useNamespace('timeline')
const slots = useSlots()
const nodeStyle = computed(() => (props.color ? { '--xf-timeline-node': props.color } : undefined))
const iconNode = computed(() => Boolean(props.icon || slots.dot))
</script>

<template>
  <li
    :class="[
      ns.e('item'),
      ns.em('item', type),
      ns.is('hollow', hollow),
      ns.is('pending', pending),
      ns.is('top', placement === 'top'),
    ]"
    :style="nodeStyle"
  >
    <div :class="ns.e('rail')">
      <div :class="[ns.e('node'), iconNode ? ns.em('node', 'icon') : '']">
        <slot name="dot">
          <xf-icon v-if="icon" :name="icon" :size="14" />
        </slot>
      </div>
      <div :class="ns.e('line')" />
    </div>
    <div :class="ns.e('body')">
      <time v-if="time || $slots.time" :class="ns.e('time')" :datetime="time">
        <slot name="time">{{ time }}</slot>
      </time>
      <div v-if="title || $slots.title" :class="ns.e('title')">
        <slot name="title">{{ title }}</slot>
      </div>
      <div v-if="$slots.default" :class="ns.e('content')">
        <slot />
      </div>
    </div>
  </li>
</template>
