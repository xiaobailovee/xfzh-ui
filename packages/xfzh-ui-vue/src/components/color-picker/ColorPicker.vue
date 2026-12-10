<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { usePopper } from '../../composables/usePopper'
import { useFormControl } from '../form/useFormControl'
import { formatColor, hsvToRgb, parseColor, rgbToHsv, type XfColorPickerProps, type XfHsv } from './color'

defineOptions({ name: 'XfColorPicker' })

const props = withDefaults(defineProps<XfColorPickerProps>(), {
  modelValue: '#2e8ba8',
  presets: () => ['#2e8ba8', '#488b67', '#d89b48', '#cb5753', '#2a2e30', '#ffffff'],
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [value: string]
}>()

const ns = useNamespace('color-picker')
const popper = usePopper({ matchWidth: false })
const { disabled, size, status, notify } = useFormControl(props)
const hsv = ref<XfHsv>(rgbToHsv(parseColor(props.modelValue)))
const hex = ref(props.modelValue)

watch(
  () => props.modelValue,
  (value) => {
    hsv.value = rgbToHsv(parseColor(value))
    hex.value = value
  },
)

const rgb = computed(() => hsvToRgb(hsv.value))
const hueColor = computed(() => formatColor(hsvToRgb({ h: hsv.value.h, s: 1, v: 1, a: 1 }), false))
const output = computed(() => formatColor(rgb.value, !!props.showAlpha))

function commit(next: XfHsv) {
  hsv.value = next
  const formatted = formatColor(hsvToRgb(next), !!props.showAlpha)
  hex.value = formatted
  emit('update:modelValue', formatted)
  emit('change', formatted)
  notify('change')
}

function drag(event: PointerEvent, mode: 'sv' | 'hue' | 'alpha') {
  const target = event.currentTarget as HTMLElement
  target.setPointerCapture(event.pointerId)
  const move = (point: PointerEvent) => {
    const rect = target.getBoundingClientRect()
    const x = Math.min(1, Math.max(0, (point.clientX - rect.left) / rect.width))
    const y = Math.min(1, Math.max(0, (point.clientY - rect.top) / rect.height))
    if (mode === 'sv') commit({ ...hsv.value, s: x, v: 1 - y })
    if (mode === 'hue') commit({ ...hsv.value, h: x * 360 })
    if (mode === 'alpha') commit({ ...hsv.value, a: x })
  }
  move(event)
  const end = () => {
    target.removeEventListener('pointermove', move)
    target.removeEventListener('pointerup', end)
  }
  target.addEventListener('pointermove', move)
  target.addEventListener('pointerup', end)
}

function applyHex() {
  const next = rgbToHsv(parseColor(hex.value))
  commit(next)
}

function applyPreset(color: string) {
  hex.value = color
  commit(rgbToHsv(parseColor(color)))
  popper.close()
}

const classes = computed(() => [
  ns.b(),
  ns.m(size.value),
  ns.is('disabled', disabled.value),
  ns.is('error', status.value === 'error'),
  ns.is('success', status.value === 'success'),
])

const swatchStyle = computed(() => ({ backgroundColor: output.value }))
</script>

<template>
  <div :class="classes">
    <button
      :ref="(el) => (popper.triggerRef.value = el as HTMLElement)"
      :class="ns.e('trigger')"
      type="button"
      :disabled="disabled"
      aria-label="选择颜色"
      @click="disabled ? undefined : popper.toggle()"
    >
      <span :class="ns.e('swatch')" :style="swatchStyle" />
      <span :class="ns.e('text')">{{ output }}</span>
    </button>
    <Teleport to="body">
      <Transition name="xf-popup">
        <div
          v-if="popper.visible.value"
          :ref="(el) => (popper.popperRef.value = el as HTMLElement)"
          :class="ns.e('panel')"
          :style="popper.style.value"
        >
          <div :class="ns.e('sv')" :style="{ backgroundColor: hueColor }" @pointerdown="drag($event, 'sv')">
            <span :class="ns.e('sv-white')" />
            <span :class="ns.e('sv-black')" />
            <span :class="ns.e('knob')" :style="{ left: `${hsv.s * 100}%`, top: `${(1 - hsv.v) * 100}%` }" />
          </div>
          <div :class="[ns.e('slider'), ns.e('hue')]" @pointerdown="drag($event, 'hue')">
            <span :class="ns.e('knob')" :style="{ left: `${(hsv.h / 360) * 100}%` }" />
          </div>
          <div v-if="showAlpha" :class="[ns.e('slider'), ns.e('alpha')]" @pointerdown="drag($event, 'alpha')">
            <span :class="ns.e('alpha-bar')" :style="{ backgroundImage: `linear-gradient(90deg, transparent, ${hueColor})` }" />
            <span :class="ns.e('knob')" :style="{ left: `${hsv.a * 100}%` }" />
          </div>
          <input :class="ns.e('hex')" :value="hex" aria-label="颜色值" @change="hex = ($event.target as HTMLInputElement).value; applyHex()" />
          <div v-if="presets.length" :class="ns.e('presets')">
            <button
              v-for="color in presets"
              :key="color"
              type="button"
              :class="ns.e('preset')"
              :style="{ backgroundColor: color }"
              :aria-label="color"
              @click="applyPreset(color)"
            />
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
