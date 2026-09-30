<script setup lang="ts">
import { computed, useSlots } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useConfig } from '../../composables/useConfig'
import XfIcon from '../icon/Icon.vue'
import { SPIN_ICON_SIZE, type XfSpinProps } from './spin'

defineOptions({ name: 'XfSpin' })

const props = withDefaults(defineProps<XfSpinProps>(), {
  loading: true,
  fullscreen: false,
  text: undefined,
  size: undefined,
})

const ns = useNamespace('spin')
const slots = useSlots()
const config = useConfig()

const size = computed(() => props.size ?? config.value.size ?? 'md')
const iconSize = computed(() => SPIN_ICON_SIZE[size.value])
const hasContent = computed(() => Boolean(slots.default))
</script>

<template>
  <!-- 没有内容且不在加载（含全屏模式）时整体卸载，避免固定定位的空层挡住页面点击 -->
  <div v-if="hasContent || loading" :class="[ns.b(), ns.is('fullscreen', fullscreen), ns.m(size)]">
    <div v-if="hasContent && !fullscreen" :class="[ns.e('content'), ns.is('masked', loading)]">
      <slot />
    </div>
    <div v-if="loading" :class="[ns.e('mask'), ns.is('standalone', !hasContent && !fullscreen)]">
      <div :class="ns.e('spinner')" role="status" aria-live="polite">
        <xf-icon name="loading" spin :size="iconSize" />
        <span v-if="text" :class="ns.e('text')">{{ text }}</span>
      </div>
    </div>
  </div>
</template>
