<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useLocale } from '../locale'
import XfButton from '../button/Button.vue'
import {
  placeCard,
  resolveTarget,
  type XfTourRect,
  type XfTourStep,
  type XfTourProps,
} from './tour'

defineOptions({ name: 'XfTour' })

const props = withDefaults(defineProps<XfTourProps>(), {
  modelValue: false,
  current: undefined,
  mask: true,
  nextText: undefined,
  prevText: undefined,
  finishText: undefined,
  maskClosable: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  'update:current': [index: number]
  change: [index: number]
  finish: []
  close: []
}>()

const ns = useNamespace('tour')
const { t } = useLocale()
const nextLabel = computed(() => props.nextText ?? t('tour.next'))
const prevLabel = computed(() => props.prevText ?? t('tour.prev'))
const finishLabel = computed(() => props.finishText ?? t('tour.finish'))

const cardRef = ref<HTMLElement | null>(null)
const hole = ref<XfTourRect | null>(null)
const pos = ref({ top: 0, left: 0 })
const placed = ref(false)
let placeRaf = 0

const current = ref(props.current ?? 0)

watch(
  () => props.current,
  (value) => {
    if (value != null && value !== current.value) current.value = value
  },
)

const step = computed<XfTourStep>(() => props.steps[current.value] ?? {})
const total = computed(() => props.steps.length)
const isFirst = computed(() => current.value === 0)
const isLast = computed(() => current.value === total.value - 1)
const hasTarget = computed(() => Boolean(step.value.target) && Boolean(hole.value))

function resolveStepRect(): XfTourRect | null {
  const el = resolveTarget(step.value.target)
  if (!el) return null
  const rect = el.getBoundingClientRect()
  if (rect.width === 0 && rect.height === 0) return null
  return { top: rect.top, left: rect.left, width: rect.width, height: rect.height }
}

async function place() {
  if (!props.modelValue) return
  const rect = resolveStepRect()
  hole.value = rect
  await nextTick()
  const card = cardRef.value
  if (rect && card) {
    const cardRect = card.getBoundingClientRect()
    const { top, left } = placeCard(rect, step.value.placement ?? 'bottom', cardRect.width, cardRect.height)
    pos.value = { top, left }
  } else {
    pos.value = { top: 0, left: 0 }
  }
  placed.value = true
}

/** 滚动与缩放高频触发，用 rAF 合并成一帧一次定位 */
function schedulePlace() {
  if (placeRaf) return
  placeRaf = requestAnimationFrame(() => {
    placeRaf = 0
    place()
  })
}

async function goTo(index: number) {
  const target = Math.max(0, Math.min(total.value - 1, index))
  if (target === current.value) return
  current.value = target
  emit('update:current', target)
  emit('change', target)
  // 先淡出旧卡片，滚动定位后新卡片在新目标旁淡入
  placed.value = false
  const el = resolveTarget(step.value.target)
  el?.scrollIntoView?.({ block: 'center', behavior: 'smooth' })
  await place()
}

function next() {
  if (isLast.value) {
    finish()
    return
  }
  goTo(current.value + 1)
}

function prevStep() {
  goTo(current.value - 1)
}

function finish() {
  emit('finish')
  emit('update:modelValue', false)
  emit('close')
}

function close() {
  emit('update:modelValue', false)
  emit('close')
}

function onMaskClick() {
  if (props.maskClosable) close()
}

function onResize() {
  schedulePlace()
}

watch(
  () => props.modelValue,
  async (value) => {
    if (value) {
      // 非受控时每次打开都从第一步重新开始
      if (props.current === undefined && current.value !== 0) {
        current.value = 0
      }
      // 先隐藏卡片，等首次定位完成后再显示，避免从旧位置飘过来
      placed.value = false
      const el = resolveTarget(step.value.target)
      el?.scrollIntoView?.({ block: 'center', behavior: 'smooth' })
      await place()
      window.addEventListener('resize', onResize)
      window.addEventListener('scroll', onResize, true)
    } else {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onResize, true)
    }
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  if (placeRaf) cancelAnimationFrame(placeRaf)
  window.removeEventListener('resize', onResize)
  window.removeEventListener('scroll', onResize, true)
})

defineExpose({ goTo, next, prev: prevStep })
</script>

<template>
  <Teleport to="body">
    <div v-if="modelValue" :class="ns.b()">
      <div v-if="mask" :class="ns.e('mask')" @click="onMaskClick" />
      <div
        v-if="hole"
        :class="ns.e('hole')"
        :style="{
          top: `${hole.top}px`,
          left: `${hole.left}px`,
          width: `${hole.width}px`,
          height: `${hole.height}px`,
        }"
      />
      <div
        ref="cardRef"
        :class="[ns.e('card'), ns.is('center', !hasTarget), ns.is('placed', placed)]"
        :style="hasTarget ? { top: `${pos.top}px`, left: `${pos.left}px` } : undefined"
        role="dialog"
        aria-modal="true"
      >
        <div :class="ns.e('body')">
          <div v-if="step.title || $slots.title" :class="ns.e('title')">
            <slot name="title" :step="step" :current="current">{{ step.title }}</slot>
          </div>
          <div v-if="step.description || $slots.description" :class="ns.e('description')">
            <slot name="description" :step="step" :current="current">{{ step.description }}</slot>
          </div>
        </div>
        <div :class="ns.e('footer')">
          <span :class="ns.e('count')">{{ current + 1 }} / {{ total }}</span>
          <div :class="ns.e('actions')">
            <xf-button v-if="!isFirst" size="sm" @click="prevStep">{{ prevLabel }}</xf-button>
            <xf-button size="sm" type="primary" @click="next">
              {{ isLast ? finishLabel : nextLabel }}
            </xf-button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
