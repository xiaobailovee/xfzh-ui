<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useZIndex } from '../../composables/useZIndex'

defineOptions({ name: 'XfPopover' })

const props = withDefaults(
  defineProps<{
    content?: string
    placement?: 'top' | 'bottom' | 'left' | 'right'
    trigger?: 'hover' | 'click' | 'focus'
    disabled?: boolean
    width?: number | string
  }>(),
  {
    placement: 'top',
    trigger: 'click',
  },
)

const emit = defineEmits<{
  show: []
  hide: []
}>()

const ns = useNamespace('popover')
const { next } = useZIndex()
const visible = ref(false)
const triggerRef = ref<HTMLElement | null>(null)
const popperRef = ref<HTMLElement | null>(null)
const pos = ref({ top: '0px', left: '0px', zIndex: 0 })
let timer: number | undefined

const popperStyle = computed(() => {
  const width = props.width == null || props.width === '' ? undefined : typeof props.width === 'number' ? `${props.width}px` : props.width
  return {
    top: pos.value.top,
    left: pos.value.left,
    zIndex: pos.value.zIndex,
    width,
  }
})

function place() {
  const trigger = triggerRef.value
  const popper = popperRef.value
  if (!trigger || !popper) return
  const t = trigger.getBoundingClientRect()
  const p = popper.getBoundingClientRect()
  const gap = 8
  let top = 0
  let left = 0
  if (props.placement === 'bottom') {
    top = t.bottom + gap
    left = t.left + t.width / 2 - p.width / 2
  } else if (props.placement === 'left') {
    top = t.top + t.height / 2 - p.height / 2
    left = t.left - p.width - gap
  } else if (props.placement === 'right') {
    top = t.top + t.height / 2 - p.height / 2
    left = t.right + gap
  } else {
    top = t.top - p.height - gap
    left = t.left + t.width / 2 - p.width / 2
  }
  pos.value = {
    top: `${Math.max(8, top + window.scrollY)}px`,
    left: `${Math.max(8, left + window.scrollX)}px`,
    zIndex: next(),
  }
}

async function open() {
  if (props.disabled || visible.value) return
  window.clearTimeout(timer)
  visible.value = true
  await nextTick()
  place()
  emit('show')
}

function close() {
  window.clearTimeout(timer)
  if (!visible.value) return
  visible.value = false
  emit('hide')
}

function onEnter() {
  if (props.trigger === 'hover') {
    window.clearTimeout(timer)
    open()
  }
}

function onLeave() {
  if (props.trigger === 'hover') close()
}

function onToggle() {
  if (props.trigger === 'click') {
    if (visible.value) close()
    else open()
  }
}

function onDocumentPointerDown(event: PointerEvent) {
  if (!visible.value) return
  const target = event.target as Node | null
  if (target && (triggerRef.value?.contains(target) || popperRef.value?.contains(target))) return
  close()
}

watch(
  () => props.trigger,
  (value, previous) => {
    if (value === 'click' && previous !== 'click') {
      document.addEventListener('pointerdown', onDocumentPointerDown, true)
    } else if (previous === 'click' && value !== 'click') {
      document.removeEventListener('pointerdown', onDocumentPointerDown, true)
      close()
    }
  },
)

watch(visible, (value) => {
  if (value && props.trigger === 'click') {
    document.addEventListener('pointerdown', onDocumentPointerDown, true)
  } else if (!value) {
    document.removeEventListener('pointerdown', onDocumentPointerDown, true)
  }
})

onBeforeUnmount(() => {
  window.clearTimeout(timer)
  document.removeEventListener('pointerdown', onDocumentPointerDown, true)
})
</script>

<template>
  <span
    ref="triggerRef"
    :class="ns.b()"
    @mouseenter="onEnter"
    @mouseleave="onLeave"
    @focusin="trigger === 'focus' && open()"
    @focusout="trigger === 'focus' && close()"
    @click="onToggle"
  >
    <slot />
    <Teleport to="body">
      <div
        v-if="visible"
        ref="popperRef"
        :class="[ns.e('popper'), ns.m(placement)]"
        role="dialog"
        :style="popperStyle"
      >
        <slot name="content" :close="close">{{ content }}</slot>
      </div>
    </Teleport>
  </span>
</template>
