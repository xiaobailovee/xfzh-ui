<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useZIndex } from '../../composables/useZIndex'
import XfIcon from '../icon/Icon.vue'
import ImageViewer from './ImageViewer.vue'
import type { XfImageFit } from './image'

defineOptions({ name: 'XfImage' })

const props = withDefaults(
  defineProps<{
    src?: string
    fallback?: string
    alt?: string
    fit?: XfImageFit
    lazy?: boolean
    preview?: boolean
    previewList?: string[]
    initialIndex?: number
    width?: number | string
    height?: number | string
    zIndex?: number
  }>(),
  { fit: 'fill', preview: true, initialIndex: 0 },
)

const emit = defineEmits<{
  load: [event: Event]
  error: [event: Event]
  show: []
  close: []
}>()

const ns = useNamespace('image')
const { next } = useZIndex()
const rootRef = ref<HTMLElement | null>(null)
const revealed = ref(!props.lazy)
const usingFallback = ref(false)
const opened = ref(false)
const closing = ref(false)
const viewerIndex = ref(0)
const viewerZ = ref(0)
const originRect = ref<{ left: number; top: number; width: number; height: number } | null>(null)
let observer: IntersectionObserver | undefined
const status = ref<'loading' | 'loaded' | 'error'>(props.src || props.fallback ? 'loading' : 'error')

const currentSrc = computed(() => (usingFallback.value ? props.fallback : props.src) || '')
const sized = computed(() => props.width != null || props.height != null)
const canPreview = computed(() => props.preview !== false && status.value === 'loaded')
const list = computed(() => {
  const extra = props.previewList?.filter(Boolean) ?? []
  if (extra.length) return extra
  return currentSrc.value ? [currentSrc.value] : []
})

function toPx(value?: number | string) {
  if (value == null || value === '') return undefined
  return typeof value === 'number' ? `${value}px` : value
}

const boxStyle = computed(() => ({
  width: toPx(props.width),
  height: toPx(props.height),
}))

function reset() {
  usingFallback.value = false
  status.value = currentSrc.value ? 'loading' : 'error'
}

function onLoad(event: Event) {
  status.value = 'loaded'
  emit('load', event)
}

function onError(event: Event) {
  if (!usingFallback.value && props.fallback && props.fallback !== props.src) {
    usingFallback.value = true
    status.value = 'loading'
    return
  }
  status.value = 'error'
  emit('error', event)
}

function open() {
  if (!canPreview.value || !list.value.length) return
  const rect = rootRef.value?.getBoundingClientRect()
  originRect.value = rect && rect.width > 0 && rect.height > 0 ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height } : null
  const start = props.previewList?.length ? props.initialIndex : 0
  viewerIndex.value = Math.min(Math.max(start, 0), list.value.length - 1)
  viewerZ.value = props.zIndex ?? next()
  closing.value = false
  opened.value = true
  emit('show')
}

function close() {
  if (closing.value) return
  closing.value = true
}

function onViewerClosed() {
  closing.value = false
  opened.value = false
  emit('close')
}

watch(() => [props.src, props.fallback], reset)

onMounted(() => {
  if (!props.lazy) return
  const node = rootRef.value
  if (!node || typeof IntersectionObserver === 'undefined') {
    revealed.value = true
    return
  }
  observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return
    revealed.value = true
    observer?.disconnect()
  })
  observer.observe(node)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div
    ref="rootRef"
    :class="[ns.b(), ns.is('preview', canPreview), ns.is('sized', sized)]"
    :style="boxStyle"
    @click="open"
  >
    <img
      v-if="revealed && currentSrc && status !== 'error'"
      :src="currentSrc"
      :alt="alt ?? ''"
      :style="{ objectFit: fit }"
      draggable="false"
      @load="onLoad"
      @error="onError"
    />
    <div v-if="!revealed || status === 'loading'" :class="ns.e('placeholder')">
      <slot name="placeholder">
        <xf-icon name="image" :size="22" />
      </slot>
    </div>
    <div v-else-if="status === 'error'" :class="ns.e('error')">
      <slot name="error">
        <xf-icon name="image" :size="22" />
      </slot>
    </div>
  </div>
  <Teleport to="body">
    <ImageViewer
      v-if="opened"
      :list="list"
      :index="viewerIndex"
      :z-index="viewerZ"
      :origin="originRect"
      :leaving="closing"
      @close="close"
      @closed="onViewerClosed"
      @update:index="viewerIndex = $event"
    />
  </Teleport>
</template>
