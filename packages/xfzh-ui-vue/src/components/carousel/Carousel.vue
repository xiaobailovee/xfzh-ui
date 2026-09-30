<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, provide, ref, watch } from 'vue'
import { cloneVNode, defineComponent, Fragment, useSlots, type PropType, type VNode } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import CarouselCloneScope from './CarouselCloneScope.vue'
import {
  CARD_ITEM_RATIO,
  CAROUSEL_KEY,
  toCssHeight,
  type XfCarouselProps,
} from './carousel'

defineOptions({ name: 'XfCarousel' })

/** 把现成的 vnode 渲染出来。<component :is> 只接受组件或标签名，不接受 vnode */
const VNodeView = defineComponent({
  name: 'XfCarouselVNodeView',
  props: {
    vnode: {
      type: Object as PropType<VNode | null>,
      default: null,
    },
  },
  setup(props) {
    return () => props.vnode
  },
})

const props = withDefaults(defineProps<XfCarouselProps>(), {
  height: undefined,
  effect: 'slide',
  autoplay: false,
  interval: 3000,
  loop: true,
  seamless: false,
  arrow: 'hover',
  indicatorShape: 'bar',
  trigger: 'click',
  activeIndex: undefined,
})

const emit = defineEmits<{
  'update:activeIndex': [index: number]
  change: [index: number]
}>()

const ns = useNamespace('carousel')
const slots = useSlots()

const rootRef = ref<HTMLElement | null>(null)
const count = ref(0)
const current = ref(props.activeIndex ?? 0)
const radius = ref(0)
const hover = ref(false)
const dragOffset = ref(0)
const dragging = ref(false)
const trackIndex = ref(0)
const jumping = ref(false)
let dragStartX = 0
let timer: number | undefined
let snapTimer: number | undefined

const seamlessSlide = computed(
  () => props.seamless && props.loop && props.effect === 'slide' && count.value > 1,
)

watch(
  () => props.activeIndex,
  (value) => {
    if (value != null && value !== current.value) {
      current.value = value
      if (!seamlessSlide.value) trackIndex.value = value
    }
  },
)

function register() {
  return count.value++
}

function measure() {
  const width = rootRef.value?.clientWidth ?? 0
  const total = Math.max(count.value, 2)
  radius.value = Math.round((width * CARD_ITEM_RATIO) / 2 / Math.tan(Math.PI / total))
}

watch(count, measure)
watch(() => props.effect, measure)

function onResize() {
  if (props.effect === 'card') measure()
}

onMounted(() => {
  measure()
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  stopTimer()
  window.clearTimeout(snapTimer)
  window.removeEventListener('resize', onResize)
})

function modTotal(index: number) {
  const total = count.value
  return ((index % total) + total) % total
}

function setActive(index: number) {
  const total = count.value
  if (total === 0) return
  let real = index
  if (props.loop && total > 1) {
    real = modTotal(index)
  } else {
    real = Math.max(0, Math.min(total - 1, index))
  }
  if (real === current.value && trackIndex.value === real) return
  if (seamlessSlide.value && trackIndex.value !== current.value) {
    jumpTo(current.value)
  }
  const previous = current.value
  current.value = real
  if (seamlessSlide.value) {
    // 相邻方向走克隆位，实现无缝；跨页跳转直接落位
    if (previous === total - 1 && real === 0) trackIndex.value = total
    else if (previous === 0 && real === total - 1) trackIndex.value = -1
    else trackIndex.value = real
    window.clearTimeout(snapTimer)
    if (trackIndex.value !== real) {
      snapTimer = window.setTimeout(snapFromClone, 340)
    }
  } else {
    trackIndex.value = real
  }
  emit('update:activeIndex', real)
  emit('change', real)
}

function snapFromClone() {
  if (!seamlessSlide.value) return
  if (trackIndex.value === count.value) {
    jumpTo(0)
  } else if (trackIndex.value === -1) {
    jumpTo(count.value - 1)
  }
}

function jumpTo(index: number) {
  jumping.value = true
  trackIndex.value = index
  // 等浏览器以无过渡状态重绘一帧后再恢复过渡
  window.setTimeout(() => {
    jumping.value = false
  }, 40)
}

function onTrackTransitionEnd(event: TransitionEvent) {
  if (event.target !== event.currentTarget) return
  if (seamlessSlide.value) snapFromClone()
}

function prev() {
  setActive(current.value - 1)
}

function next() {
  setActive(current.value + 1)
}

function startTimer() {
  stopTimer()
  if (!props.autoplay || count.value < 2) return
  timer = window.setInterval(() => setActive(current.value + 1), Math.max(500, props.interval))
}

function stopTimer() {
  if (timer) {
    window.clearInterval(timer)
    timer = undefined
  }
}

watch(
  [() => props.autoplay, () => props.interval, count, () => hover.value],
  () => {
    stopTimer()
    if (props.autoplay && !hover.value) startTimer()
  },
  { immediate: true },
)

const rootStyle = computed(() => {
  const height = toCssHeight(props.height)
  return height ? { height } : undefined
})

const cardStep = computed(() => 360 / Math.max(count.value, 1))

const trackStyle = computed(() => {
  if (props.effect === 'card') {
    return { transform: `rotateY(${(-current.value * cardStep.value).toFixed(3)}deg)` }
  }
  if (props.effect !== 'slide') return undefined
  return { transform: `translateX(calc(${trackIndex.value * -100}% + ${dragOffset.value}px))` }
})

/** 提取默认插槽里的幻灯片 vnode，跳过注释与空白，Fragment 会被展开 */
function slideVnodes(): VNode[] {
  const out: VNode[] = []
  for (const vnode of slots.default?.() ?? []) {
    if (vnode.type === Fragment) {
      const children = vnode.children
      if (Array.isArray(children)) {
        for (const child of children) {
          if (typeof (child as VNode).type === 'object') out.push(child as VNode)
        }
      }
      continue
    }
    if (typeof vnode.type === 'object') out.push(vnode)
  }
  return out
}

// 克隆首尾各一张幻灯片：轨道头部放最后一张、尾部放第一张
const headClone = computed(() => {
  const vnode = slideVnodes().at(-1)
  return vnode
    ? cloneVNode(vnode, { key: 'xf-carousel-clone-head', 'data-xf-carousel-clone': 'head' })
    : null
})

const tailClone = computed(() => {
  const vnode = slideVnodes()[0]
  return vnode
    ? cloneVNode(vnode, { key: 'xf-carousel-clone-tail', 'data-xf-carousel-clone': 'tail' })
    : null
})

function onPointerDown(event: PointerEvent) {
  if (props.effect !== 'slide' || count.value < 2 || event.button !== 0) return
  dragging.value = true
  dragStartX = event.clientX
  stopTimer()
}

function onPointerMove(event: PointerEvent) {
  if (!dragging.value) return
  dragOffset.value = event.clientX - dragStartX
}

function onPointerUp() {
  if (!dragging.value) return
  dragging.value = false
  const offset = dragOffset.value
  dragOffset.value = 0
  if (offset <= -40) setActive(current.value + 1)
  else if (offset >= 40) setActive(current.value - 1)
  if (props.autoplay && !hover.value) startTimer()
}

provide(CAROUSEL_KEY, {
  register,
  current: () => current.value,
  count: () => count.value,
  setActive,
  effect: () => props.effect,
  radius: () => radius.value,
})
</script>

<template>
  <div
    ref="rootRef"
    :class="[
      ns.b(),
      ns.m(arrow),
      ns.m(effect),
      ns.m(`indicator-${indicatorShape}`),
      ns.is('dragging', dragging),
      ns.is('jumping', jumping),
      ns.is('hover', hover),
    ]"
    :style="rootStyle"
    role="region"
    aria-roledescription="carousel"
    @mouseenter="hover = true"
    @mouseleave="hover = false"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
  >
    <div :class="ns.e('track')" :style="trackStyle" @transitionend="onTrackTransitionEnd">
      <CarouselCloneScope v-if="seamlessSlide" :index="count - 1">
        <VNodeView :vnode="headClone" />
      </CarouselCloneScope>
      <slot />
      <CarouselCloneScope v-if="seamlessSlide" :index="0">
        <VNodeView :vnode="tailClone" />
      </CarouselCloneScope>
    </div>
    <button
      v-if="arrow !== 'never'"
      type="button"
      :class="ns.e('arrow')"
      :data-direction="'prev'"
      aria-label="上一张"
      @click.stop="prev"
    >
      <xf-icon name="chevron-left" :size="18" />
    </button>
    <button
      v-if="arrow !== 'never'"
      type="button"
      :class="ns.e('arrow')"
      :data-direction="'next'"
      aria-label="下一张"
      @click.stop="next"
    >
      <xf-icon name="chevron-right" :size="18" />
    </button>
    <div v-if="indicatorShape !== 'none'" :class="ns.e('indicators')">
      <button
        v-for="index in count"
        :key="index"
        type="button"
        :class="[ns.e('indicator'), ns.is('active', index - 1 === current)]"
        :aria-label="`第 ${index} 张`"
        :aria-current="index - 1 === current"
        @click.stop="setActive(index - 1)"
        @mouseenter="trigger === 'hover' && setActive(index - 1)"
      >
        <span v-if="indicatorShape === 'number'">{{ index }}</span>
      </button>
    </div>
  </div>
</template>
