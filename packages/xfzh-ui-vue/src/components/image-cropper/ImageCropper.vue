<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import {
  clamp,
  clampOffset,
  computeSourceRect,
  cropBoxSize,
  outputSize,
  toCssSize,
  type XfImageCropResult,
  type XfImageCropperProps,
} from './image-cropper'

defineOptions({ name: 'XfImageCropper' })

const props = withDefaults(defineProps<XfImageCropperProps>(), {
  src: '',
  aspectRatio: 1,
  shape: 'rect',
  width: 360,
  height: 240,
  outputWidth: undefined,
  outputHeight: undefined,
  format: 'png',
  quality: 0.92,
  minZoom: 1,
  maxZoom: 3,
  disabled: false,
  uploadText: '选择图片',
  accept: 'image/*',
  cropRatio: 0.72,
})

const emit = defineEmits<{
  change: [payload: { zoom: number; offsetX: number; offsetY: number; source: XfImageCropResult['source'] }]
  ready: [payload: { width: number; height: number }]
  error: [message: string]
}>()

const ns = useNamespace('image-cropper')
const fileInputRef = ref<HTMLInputElement | null>(null)
const containerRef = ref<HTMLElement | null>(null)
const imgRef = ref<HTMLImageElement | null>(null)
const currentSrc = ref(props.src)

const natural = ref({ width: 0, height: 0 })
const loaded = ref(false)
const zoom = ref(1)
const offsetX = ref(0)
const offsetY = ref(0)
const dragging = ref(false)
const container = ref({ width: 360, height: 240 })
let dragStart = { x: 0, y: 0, offsetX: 0, offsetY: 0 }
let observer: ResizeObserver | null = null

const boxStyle = computed(() => ({
  width: toCssSize(props.width, '360px'),
  height: toCssSize(props.height, '240px'),
}))

const cropRect = computed(() => cropBoxSize(container.value.width, container.value.height, props.aspectRatio, props.cropRatio))

const baseScale = computed(() => {
  if (!natural.value.width || !natural.value.height) return 1
  return Math.max(container.value.width / natural.value.width, container.value.height / natural.value.height)
})

const displaySize = computed(() => {
  const scale = baseScale.value * zoom.value
  return {
    width: Math.round(natural.value.width * scale),
    height: Math.round(natural.value.height * scale),
  }
})

const imgStyle = computed(() => ({
  width: `${displaySize.value.width}px`,
  height: `${displaySize.value.height}px`,
  left: `${(container.value.width - displaySize.value.width) / 2 + offsetX.value}px`,
  top: `${(container.value.height - displaySize.value.height) / 2 + offsetY.value}px`,
}))

const cropStyle = computed(() => ({
  left: `${cropRect.value.left}px`,
  top: `${cropRect.value.top}px`,
  width: `${cropRect.value.width}px`,
  height: `${cropRect.value.height}px`,
  borderRadius: props.shape === 'round' ? '50%' : '0',
}))

const zoomPercent = computed(() => Math.round(((zoom.value - props.minZoom) / (props.maxZoom - props.minZoom || 1)) * 100))

const sourceRect = computed(() =>
  computeSourceRect({
    imageWidth: natural.value.width,
    imageHeight: natural.value.height,
    containerWidth: container.value.width,
    containerHeight: container.value.height,
    zoom: zoom.value,
    offsetX: offsetX.value,
    offsetY: offsetY.value,
    crop: cropRect.value,
  }),
)

function measure() {
  const el = containerRef.value
  if (!el) return
  const w = el.clientWidth
  const h = el.clientHeight
  if (w > 0 && h > 0) container.value = { width: w, height: h }
}

function resetTransform() {
  zoom.value = 1
  offsetX.value = 0
  offsetY.value = 0
}

function clampCurrent() {
  if (!natural.value.width || !natural.value.height) return
  const fixed = clampOffset(
    offsetX.value,
    offsetY.value,
    natural.value.width,
    natural.value.height,
    container.value.width,
    container.value.height,
    zoom.value,
    cropRect.value,
  )
  offsetX.value = fixed.x
  offsetY.value = fixed.y
}

function onImageLoad() {
  const el = imgRef.value
  if (!el) return
  measure()
  natural.value = { width: el.naturalWidth || 1, height: el.naturalHeight || 1 }
  loaded.value = true
  resetTransform()
  emit('ready', { width: natural.value.width, height: natural.value.height })
  emitChange()
}

function emitChange() {
  if (!loaded.value) return
  emit('change', {
    zoom: zoom.value,
    offsetX: offsetX.value,
    offsetY: offsetY.value,
    source: sourceRect.value,
  })
}

function onImageError() {
  loaded.value = false
  emit('error', '图片加载失败')
}

function setZoom(next: number) {
  if (props.disabled) return
  zoom.value = clamp(next, props.minZoom, props.maxZoom)
  clampCurrent()
  emitChange()
}

function onZoomInput(event: Event) {
  const value = Number((event.target as HTMLInputElement).value)
  setZoom(props.minZoom + (value / 100) * (props.maxZoom - props.minZoom))
}

function onWheel(event: WheelEvent) {
  if (props.disabled || !loaded.value) return
  event.preventDefault()
  const step = event.deltaY < 0 ? 0.08 : -0.08
  setZoom(zoom.value + step)
}

function onPointerDown(event: PointerEvent) {
  if (props.disabled || !loaded.value) return
  if (event.pointerType === 'mouse' && event.button !== 0) return
  dragging.value = true
  dragStart = { x: event.clientX, y: event.clientY, offsetX: offsetX.value, offsetY: offsetY.value }
  ;(event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId)
}

function onPointerMove(event: PointerEvent) {
  if (!dragging.value) return
  offsetX.value = dragStart.offsetX + (event.clientX - dragStart.x)
  offsetY.value = dragStart.offsetY + (event.clientY - dragStart.y)
  clampCurrent()
  emitChange()
}

function onPointerUp(event: PointerEvent) {
  if (!dragging.value) return
  dragging.value = false
  ;(event.currentTarget as HTMLElement).releasePointerCapture?.(event.pointerId)
}

function triggerUpload() {
  if (props.disabled) return
  fileInputRef.value?.click()
}

function onFileChange(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  if (!file.type.startsWith('image/')) {
    emit('error', '请选择图片文件')
    return
  }
  const reader = new FileReader()
  reader.onload = () => {
    loaded.value = false
    resetTransform()
    currentSrc.value = String(reader.result ?? '')
  }
  reader.onerror = () => emit('error', '读取图片失败')
  reader.readAsDataURL(file)
  input.value = ''
}

function reset() {
  resetTransform()
  emitChange()
}

type DrawFn = (canvas: HTMLCanvasElement) => Promise<Blob | null>

function renderToCanvas(): { canvas: HTMLCanvasElement; source: XfImageCropResult['source']; target: { width: number; height: number } } | null {
  const image = imgRef.value
  if (!image || !loaded.value) return null
  const source = sourceRect.value
  const target = outputSize(source, props.outputWidth, props.outputHeight)
  const canvas = document.createElement('canvas')
  canvas.width = target.width
  canvas.height = target.height
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  ctx.drawImage(image, source.x, source.y, source.width, source.height, 0, 0, target.width, target.height)
  return { canvas, source, target }
}

async function crop(): Promise<XfImageCropResult | null> {
  const rendered = renderToCanvas()
  if (!rendered) return null
  const { canvas, source } = rendered
  const mime = `image/${props.format}`
  const dataUrl = canvas.toDataURL(mime, props.quality)
  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob((value) => resolve(value), mime, props.quality)
  })
  return { blob, dataUrl, source }
}

const draw: DrawFn = async () => (await crop())?.blob ?? null

watch(
  () => props.src,
  (value) => {
    if (value && value !== currentSrc.value) {
      currentSrc.value = value
      loaded.value = false
      resetTransform()
    }
  },
)

watch(
  () => [props.aspectRatio, props.cropRatio, props.minZoom, props.maxZoom],
  () => {
    if (zoom.value < props.minZoom) zoom.value = props.minZoom
    if (zoom.value > props.maxZoom) zoom.value = props.maxZoom
    clampCurrent()
    emitChange()
  },
)

onMounted(() => {
  measure()
  if (typeof ResizeObserver !== 'undefined' && containerRef.value) {
    observer = new ResizeObserver(() => {
      measure()
      clampCurrent()
    })
    observer.observe(containerRef.value)
  }
})

onBeforeUnmount(() => observer?.disconnect())

defineExpose({ crop, reset, setZoom, draw, triggerUpload, imgRef })
</script>

<template>
  <div :class="[ns.b(), ns.is('disabled', disabled), ns.is('round', shape === 'round')]">
    <div ref="containerRef" :class="ns.e('viewport')" :style="boxStyle">
      <img
        v-if="currentSrc"
        ref="imgRef"
        :class="ns.e('image')"
        :src="currentSrc"
        alt="待裁剪图片"
        :style="imgStyle"
        draggable="false"
        @load="onImageLoad"
        @error="onImageError"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
        @wheel="onWheel"
      />
      <div v-else :class="ns.e('placeholder')">
        <xf-icon name="image" :size="28" />
        <span>选择一张图片开始裁剪</span>
      </div>

      <div v-if="loaded" :class="ns.e('mask')" aria-hidden="true">
        <div :class="[ns.e('crop'), ns.is('round', shape === 'round')]" :style="cropStyle" />
      </div>
    </div>

    <div :class="ns.e('toolbar')">
      <label :class="ns.e('zoom')">
        <xf-icon name="zoom-out" :size="15" />
        <input
          type="range"
          :class="ns.e('range')"
          min="0"
          max="100"
          :value="zoomPercent"
          :disabled="disabled || !loaded"
          aria-label="缩放图片"
          @input="onZoomInput"
        />
        <xf-icon name="zoom-in" :size="15" />
      </label>

      <span :class="ns.e('zoom-value')">{{ zoom.toFixed(2) }}×</span>

      <div :class="ns.e('actions')">
        <button type="button" :class="ns.e('btn')" :disabled="disabled || !loaded" title="重置位置与缩放" @click="reset">
          <xf-icon name="rotate-ccw" :size="14" />
        </button>
        <button v-if="uploadText" type="button" :class="[ns.e('btn'), ns.e('btn--primary')]" :disabled="disabled" @click="triggerUpload">
          <xf-icon name="upload" :size="14" />
          <span>{{ uploadText }}</span>
        </button>
        <input ref="fileInputRef" type="file" :accept="accept" :class="ns.e('file')" @change="onFileChange" />
      </div>
    </div>

    <slot name="footer" :crop="crop" :zoom="zoom" :source="sourceRect" />
  </div>
</template>
