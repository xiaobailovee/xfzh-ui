<script setup lang="ts">
import { computed, inject } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { CAROUSEL_KEY } from './carousel'

defineOptions({ name: 'XfCarouselItem' })

const props = defineProps<{
  /** 手动指定幻灯片下标。不传时按出现顺序编号 */
  index?: number
}>()

const ns = useNamespace('carousel')
const carousel = inject(CAROUSEL_KEY, null)

// 只在挂载时登记一次，避免 computed 重算时重复注册
const assignedIndex = props.index ?? carousel?.register() ?? 0
const current = computed(() => carousel?.current() ?? 0)
const count = computed(() => carousel?.count() ?? 0)
// 循环播放时相邻关系按取模归一化：rel 为 1 是下一张，count-1 是上一张
const rel = computed(() => {
  const total = count.value
  if (total <= 1) return 0
  return (((assignedIndex - current.value) % total) + total) % total
})
const active = computed(() => rel.value === 0)
const prev = computed(() => count.value > 2 && rel.value === count.value - 1)
const next = computed(() => rel.value === 1)

const itemStyle = computed(() => {
  if (carousel?.effect() !== 'card') return undefined
  const step = 360 / Math.max(carousel.count(), 1)
  const translateZ = carousel.radius()
  return {
    transform: `translate(-50%, -50%) rotateY(${(assignedIndex * step).toFixed(3)}deg) translateZ(${translateZ}px)`,
  }
})
</script>

<template>
  <div
    :class="[ns.e('item'), ns.is('active', active), ns.is('prev', prev), ns.is('next', next)]"
    :style="itemStyle"
    role="group"
    :aria-label="`第 ${assignedIndex + 1} 张`"
  >
    <slot />
  </div>
</template>
