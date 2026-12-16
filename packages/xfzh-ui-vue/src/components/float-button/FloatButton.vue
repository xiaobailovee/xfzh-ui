<script setup lang="ts">
import { computed, inject, nextTick, onBeforeUnmount, ref, useSlots } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useZIndex } from '../../composables/useZIndex'
import XfBadge from '../badge/Badge.vue'
import XfIcon from '../icon/Icon.vue'
import { FLOAT_BUTTON_GROUP_KEY, type XfFloatButtonProps } from './float-button'

defineOptions({ name: 'XfFloatButton' })

const props = withDefaults(defineProps<XfFloatButtonProps>(), {
  type: 'default',
  right: 24,
  bottom: 24,
  inline: false,
  disabled: false,
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const ns = useNamespace('float-button')
const slots = useSlots()
const group = inject(FLOAT_BUTTON_GROUP_KEY, null)

const inGroup = computed(() => group !== null)
const shape = computed(() => group?.shape() ?? props.shape ?? 'circle')
const fixed = computed(() => !props.inline && !inGroup.value)
const iconName = computed(() => props.icon ?? 'file-text')

const triggerRef = ref<HTMLElement | null>(null)
const style = computed(() => (fixed.value ? { right: `${props.right}px`, bottom: `${props.bottom}px` } : undefined))

const ariaLabel = computed(() => props.description || props.tooltip || '悬浮按钮')

/* ---------------------------------------------------------------- 提示 */

const hasTooltip = computed(() => Boolean(props.tooltip || slots.tooltip))
const tooltipVisible = ref(false)
const popperRef = ref<HTMLElement | null>(null)
const tipPos = ref({ top: '0px', left: '0px', zIndex: 0 })
const { next } = useZIndex()
let tipTimer: number | undefined

function placeTip() {
  const trigger = triggerRef.value
  const popper = popperRef.value
  if (!trigger || !popper) return
  const t = trigger.getBoundingClientRect()
  const p = popper.getBoundingClientRect()
  tipPos.value = {
    top: `${Math.max(8, t.top + t.height / 2 - p.height / 2)}px`,
    left: `${Math.max(8, t.left - p.width - 8)}px`,
    zIndex: next(),
  }
}

function showTip() {
  if (!hasTooltip.value || props.disabled) return
  window.clearTimeout(tipTimer)
  tipTimer = window.setTimeout(async () => {
    tooltipVisible.value = true
    await nextTick()
    placeTip()
  }, 80)
}

function hideTip() {
  window.clearTimeout(tipTimer)
  tooltipVisible.value = false
}

onBeforeUnmount(() => window.clearTimeout(tipTimer))

function onClick(event: MouseEvent) {
  if (props.disabled) {
    event.preventDefault()
    event.stopPropagation()
    return
  }
  emit('click', event)
}
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    ref="triggerRef"
    :class="[
      ns.b(),
      ns.m(type),
      ns.m(shape),
      ns.is('fixed', fixed),
      ns.is('group', inGroup),
      ns.is('disabled', disabled),
    ]"
    :style="style"
    :href="href"
    :target="target"
    :type="href ? undefined : 'button'"
    :disabled="href ? undefined : disabled || undefined"
    :aria-disabled="disabled || undefined"
    :aria-label="ariaLabel"
    @click="onClick"
    @mouseenter="showTip"
    @mouseleave="hideTip"
    @focusin="showTip"
    @focusout="hideTip"
  >
    <span :class="ns.e('badge')">
      <xf-badge v-bind="badge ?? {}">
        <span :class="ns.e('body')">
          <span :class="ns.e('content')">
            <span :class="ns.e('icon')">
              <slot name="icon">
                <xf-icon :name="iconName" :size="20" />
              </slot>
            </span>
            <span v-if="description || $slots.description" :class="ns.e('description')">
              <slot name="description">{{ description }}</slot>
            </span>
          </span>
        </span>
      </xf-badge>
    </span>
    <Teleport to="body">
      <div
        v-if="tooltipVisible"
        ref="popperRef"
        :class="ns.e('tooltip')"
        role="tooltip"
        :style="tipPos"
      >
        <slot name="tooltip">{{ tooltip }}</slot>
      </div>
    </Teleport>
  </component>
</template>
