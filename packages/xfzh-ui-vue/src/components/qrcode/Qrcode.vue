<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useLocale } from '../locale'
import XfIcon from '../icon/Icon.vue'
import XfButton from '../button/Button.vue'
import { fallbackMatrix } from './matrix'
import {
  STATUS_TEXT,
  downloadBlob,
  toCssColor,
  type XfQrcodeLevel,
  type XfQrcodeProps,
} from './qrcode'

defineOptions({ name: 'XfQrcode' })

const props = withDefaults(defineProps<XfQrcodeProps>(), {
  value: '',
  size: 160,
  level: 'M',
  margin: 2,
  dot: 'square',
  anchor: 'square',
  iconSize: 28,
  bordered: true,
  status: 'active',
})

const emit = defineEmits<{
  refresh: []
}>()

const ns = useNamespace('qrcode')
const { t } = useLocale()
const canvasRef = ref<HTMLCanvasElement | null>(null)
const matrix = ref(fallbackMatrix(props.value || 'xfzh', props.level))

const statusLabel = computed(() => {
  if (props.statusText) return props.statusText
  if (props.status === 'expired') return t('qrcode.expired')
  if (props.status === 'loading') return t('qrcode.loading')
  if (props.status === 'scanned') return t('qrcode.scanned')
  return STATUS_TEXT[props.status]
})

const blocked = computed(() => props.status === 'expired' || props.status === 'loading' || props.status === 'scanned')

async function buildMatrix() {
  const value = props.value || ' '
  try {
    const mod = await import('qrcode')
    const create = (mod.default as { create?: typeof mod.create } | undefined)?.create ?? (mod as { create?: (data: string, options: { errorCorrectionLevel: XfQrcodeLevel }) => { modules: { size: number; get: (row: number, col: number) => number | boolean } } }).create
    if (create) {
      const qr = create(value, { errorCorrectionLevel: props.level })
      matrix.value = {
        size: qr.modules.size,
        get: (row, col) => Boolean(qr.modules.get(row, col)),
      }
      return
    }
  } catch {
    /* fallback */
  }
  matrix.value = fallbackMatrix(value, props.level)
}

function paint() {
  const canvas = canvasRef.value
  if (!canvas) return
  const size = Math.max(48, props.size)
  const modules = matrix.value
  const cells = modules.size + props.margin * 2
  const scale = size / cells
  const dpr = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1
  canvas.width = Math.round(size * dpr)
  canvas.height = Math.round(size * dpr)
  canvas.style.width = `${size}px`
  canvas.style.height = `${size}px`
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.fillStyle = toCssColor(props.background, '#ffffff')
  ctx.fillRect(0, 0, size, size)
  ctx.fillStyle = toCssColor(props.color, '#2a2e30')

  const finder = new Set(['0:0', `0:${modules.size - 7}`, `${modules.size - 7}:0`])
  function isFinder(row: number, col: number) {
    for (const key of finder) {
      const [fr, fc] = key.split(':').map(Number)
      if (row >= fr && row < fr + 7 && col >= fc && col < fc + 7) return true
    }
    return false
  }

  for (let row = 0; row < modules.size; row += 1) {
    for (let col = 0; col < modules.size; col += 1) {
      if (!modules.get(row, col)) continue
      const x = (col + props.margin) * scale
      const y = (row + props.margin) * scale
      const inFinder = isFinder(row, col)
      const shape = inFinder ? props.anchor : props.dot
      if (shape === 'dot') {
        ctx.beginPath()
        ctx.arc(x + scale / 2, y + scale / 2, scale * 0.38, 0, Math.PI * 2)
        ctx.fill()
      } else if (shape === 'rounded' || shape === 'leaf') {
        const radius = shape === 'leaf' ? scale * 0.55 : scale * 0.32
        rounded(ctx, x + 0.15, y + 0.15, scale - 0.3, scale - 0.3, radius)
        ctx.fill()
      } else {
        ctx.fillRect(x, y, scale, scale)
      }
    }
  }
}

function rounded(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const radius = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + w, y, x + w, y + h, radius)
  ctx.arcTo(x + w, y + h, x, y + h, radius)
  ctx.arcTo(x, y + h, x, y, radius)
  ctx.arcTo(x, y, x + w, y, radius)
  ctx.closePath()
}

async function render() {
  await buildMatrix()
  await nextTick()
  paint()
}

function toDataURL(type = 'image/png') {
  return canvasRef.value?.toDataURL(type) ?? ''
}

function download(name = 'qrcode.png') {
  const href = toDataURL()
  if (href) downloadBlob(href, name)
}

defineExpose({ toDataURL, download, refresh: render })

onMounted(render)
watch(
  () => [props.value, props.size, props.color, props.background, props.level, props.margin, props.dot, props.anchor],
  () => render(),
)

const boxStyle = computed(() => ({
  width: `${Math.max(48, props.size)}px`,
  height: `${Math.max(48, props.size)}px`,
}))

const iconBox = computed(() => `${props.iconSize}px`)
</script>

<template>
  <div :class="[ns.b(), ns.is('bordered', bordered), ns.is(status)]" :style="boxStyle">
    <canvas ref="canvasRef" :class="ns.e('canvas')" />
    <div v-if="icon && status === 'active'" :class="ns.e('icon')" :style="{ width: iconBox, height: iconBox }">
      <img :src="icon" alt="" />
    </div>
    <div v-if="blocked" :class="ns.e('mask')">
      <xf-icon v-if="status === 'expired'" name="refresh-cw" :size="20" />
      <xf-icon v-else-if="status === 'scanned'" name="check" :size="20" />
      <span>{{ statusLabel }}</span>
      <xf-button v-if="status === 'expired'" size="sm" type="primary" @click="emit('refresh')">
        {{ t('qrcode.refresh') }}
      </xf-button>
    </div>
  </div>
</template>
