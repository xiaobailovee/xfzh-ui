<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch, type CSSProperties } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useZIndex } from '../../composables/useZIndex'
import {
  DEFAULT_FONT,
  normalizeContent,
  tileMetrics,
  toFontPx,
  type XfWatermarkProps,
} from './watermark'

defineOptions({ name: 'XfWatermark' })

const props = withDefaults(defineProps<XfWatermarkProps>(), {
  rotate: -22,
  gap: () => [72, 56],
  opacity: 1,
})

const ns = useNamespace('watermark')
const rootRef = ref<HTMLElement | null>(null)
const markUrl = ref('')
const zIndexApi = useZIndex()
const fallbackZ = zIndexApi.next()
let observer: MutationObserver | null = null
let markNode: HTMLDivElement | null = null

const lines = computed(() => normalizeContent(props.content))
const gap = computed<[number, number]>(() => {
  const value = props.gap ?? [72, 56]
  return [value[0] ?? 72, value[1] ?? 56]
})
const offset = computed(() => {
  const value = props.offset
  if (!value) return [gap.value[0] / 2, gap.value[1] / 2] as const
  return [value[0] ?? gap.value[0] / 2, value[1] ?? gap.value[1] / 2] as const
})

function fontFace() {
  const font = { ...DEFAULT_FONT, ...props.font }
  const size = toFontPx(font.fontSize, 14)
  return {
    ...font,
    size,
    css: `${font.fontStyle} ${font.fontWeight} ${size}px ${font.fontFamily}`,
  }
}

function drawText(ctx: CanvasRenderingContext2D, width: number, height: number) {
  const face = fontFace()
  ctx.clearRect(0, 0, width, height)
  ctx.globalAlpha = props.opacity ?? 1
  ctx.translate(width / 2, height / 2)
  ctx.rotate((props.rotate * Math.PI) / 180)
  ctx.fillStyle = face.color
  ctx.font = face.css
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const lineHeight = face.size * 1.4
  const start = -((lines.value.length - 1) * lineHeight) / 2
  lines.value.forEach((line, index) => {
    ctx.fillText(line, 0, start + index * lineHeight)
  })
}

function measureTextBox() {
  const face = fontFace()
  if (typeof document === 'undefined') return { width: props.width ?? 120, height: props.height ?? 64 }
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return { width: props.width ?? 120, height: props.height ?? 64 }
  ctx.font = face.css
  const widths = lines.value.map((line) => ctx.measureText(line).width)
  const width = Math.ceil(Math.max(props.width ?? 0, ...widths, 1) + 8)
  const height = Math.ceil(props.height ?? Math.max(face.size, lines.value.length * face.size * 1.4) + 8)
  return { width, height }
}

function paintFromCanvas(canvas: HTMLCanvasElement) {
  markUrl.value = canvas.toDataURL()
}

async function render() {
  if (typeof document === 'undefined') return
  const box = props.image
    ? { width: props.width ?? 120, height: props.height ?? 64 }
    : measureTextBox()
  const { canvasW, canvasH } = tileMetrics({
    width: box.width,
    height: box.height,
    rotate: props.rotate,
    gap: gap.value,
  })
  const canvas = document.createElement('canvas')
  const ratio = Math.max(1, window.devicePixelRatio || 1)
  canvas.width = canvasW * ratio
  canvas.height = canvasH * ratio
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.scale(ratio, ratio)

  if (props.image) {
    await new Promise<void>((resolve) => {
      const image = new Image()
      image.crossOrigin = 'anonymous'
      image.onload = () => {
        ctx.globalAlpha = props.opacity ?? 1
        ctx.translate(canvasW / 2, canvasH / 2)
        ctx.rotate((props.rotate * Math.PI) / 180)
        ctx.drawImage(image, -box.width / 2, -box.height / 2, box.width, box.height)
        paintFromCanvas(canvas)
        resolve()
      }
      image.onerror = () => resolve()
      image.src = props.image as string
    })
    return
  }

  if (!lines.value.length) {
    markUrl.value = ''
    return
  }
  drawText(ctx, canvasW, canvasH)
  paintFromCanvas(canvas)
}

function ensureMark() {
  const root = rootRef.value
  if (!root) return
  if (markNode && root.contains(markNode)) return
  markNode = document.createElement('div')
  markNode.setAttribute('aria-hidden', 'true')
  markNode.className = ns.e('mark')
  applyMarkStyle()
  root.appendChild(markNode)
}

function applyMarkStyle() {
  if (!markNode) return
  Object.assign(markNode.style, {
    position: 'absolute',
    inset: '0',
    zIndex: String(props.zIndex ?? fallbackZ),
    pointerEvents: 'none',
    backgroundRepeat: 'repeat',
    backgroundImage: markUrl.value ? `url(${markUrl.value})` : 'none',
    backgroundPosition: `${offset.value[0]}px ${offset.value[1]}px`,
  } as CSSProperties)
}

function observe() {
  observer?.disconnect()
  const root = rootRef.value
  if (!root || typeof MutationObserver === 'undefined') return
  observer = new MutationObserver(() => {
    ensureMark()
    applyMarkStyle()
  })
  observer.observe(root, { childList: true })
}

onMounted(async () => {
  ensureMark()
  observe()
  await render()
  applyMarkStyle()
})

watch(
  () => [props.content, props.image, props.width, props.height, props.rotate, props.gap, props.offset, props.font, props.opacity, props.zIndex],
  async () => {
    await render()
    ensureMark()
    applyMarkStyle()
  },
  { deep: true },
)

onBeforeUnmount(() => {
  observer?.disconnect()
  markNode = null
})

const classes = computed(() => [ns.b()])
</script>

<template>
  <div ref="rootRef" :class="classes">
    <slot />
  </div>
</template>
