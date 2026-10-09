<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, useId, useSlots, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useZIndex } from '../../composables/useZIndex'
import XfIcon from '../icon/Icon.vue'
import {
  isTopModal,
  lockBodyScroll,
  nextModalId,
  popModalStack,
  pushModalStack,
  trapFocus,
  unlockBodyScroll,
} from '../modal/modal'
import { drawerSizeOf, type XfDrawerCloseReason, type XfDrawerProps } from './drawer'

defineOptions({ name: 'XfDrawer' })

const props = withDefaults(defineProps<XfDrawerProps>(), {
  title: undefined,
  placement: 'right',
  size: undefined,
  mask: true,
  maskClosable: true,
  closable: true,
  keyboard: true,
  lockScroll: true,
  destroyOnClose: false,
  zIndex: undefined,
  appendTo: undefined,
  header: undefined,
  bodyStyle: undefined,
  beforeClose: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  open: []
  opened: []
  close: [reason: XfDrawerCloseReason]
  closed: []
}>()

const slots = useSlots()
const ns = useNamespace('drawer')
const { next } = useZIndex()
const uid = useId()
const instanceId = nextModalId()
const panelRef = ref<HTMLElement | null>(null)
const rendered = ref(false)
const layer = ref(0)
const closing = ref(false)
let previousFocus: HTMLElement | null = null
let locked = false
let stacked = false
let enterSettled = false
let leaveSettled = false

const open = computed(() => Boolean(props.modelValue))
const titleId = `${uid}-title`
const bodyId = `${uid}-body`

const teleportTo = computed(() => props.appendTo ?? 'body')

const rootStyle = computed(() => {
  const style: Record<string, string> = {
    zIndex: String(props.zIndex ?? layer.value),
  }
  const size = drawerSizeOf(props.size)
  if (size) style['--xf-drawer-size'] = size
  return style
})

const hasTitle = computed(() => Boolean(props.title || slots.title || slots.header))
const showHeader = computed(() => props.header !== false && (hasTitle.value || props.closable))

async function requestClose(reason: XfDrawerCloseReason) {
  if (!open.value || closing.value) return
  closing.value = true
  try {
    if (props.beforeClose) {
      const result = await props.beforeClose(reason)
      if (result === false) return
    }
    emit('update:modelValue', false)
    emit('close', reason)
  } finally {
    closing.value = false
  }
}

function closeFromSlot() {
  void requestClose('close')
}

function onMask() {
  if (!props.mask || !props.maskClosable) return
  requestClose('mask')
}

function onKeydown(event: KeyboardEvent) {
  if (!open.value || !isTopModal(instanceId)) return
  if (event.key === 'Escape' && props.keyboard) {
    event.preventDefault()
    event.stopPropagation()
    requestClose('esc')
    return
  }
  if (event.key === 'Tab' && panelRef.value) trapFocus(panelRef.value, event)
}

function bindLayer(active: boolean) {
  if (active) {
    if (!stacked) {
      pushModalStack(instanceId)
      stacked = true
    }
    if (props.lockScroll && !locked) {
      lockBodyScroll()
      locked = true
    }
    window.addEventListener('keydown', onKeydown, true)
  } else {
    window.removeEventListener('keydown', onKeydown, true)
    if (stacked) {
      popModalStack(instanceId)
      stacked = false
    }
    if (locked) {
      unlockBodyScroll()
      locked = false
    }
  }
}

function focusPanel() {
  const autofocus = panelRef.value?.querySelector<HTMLElement>('[data-xf-autofocus]')
  ;(autofocus ?? panelRef.value)?.focus()
}

function onAfterEnter() {
  if (enterSettled) return
  enterSettled = true
  focusPanel()
  emit('opened')
}

function onAfterLeave() {
  if (leaveSettled) return
  leaveSettled = true
  if (props.destroyOnClose) rendered.value = false
  const target = previousFocus
  previousFocus = null
  if (target && typeof target.focus === 'function' && document.contains(target)) target.focus()
  emit('closed')
}

watch(
  open,
  async (value) => {
    if (value) {
      if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
        previousFocus = document.activeElement
      }
      enterSettled = false
      leaveSettled = false
      rendered.value = true
      layer.value = props.zIndex ?? next()
      bindLayer(true)
      emit('open')
      await nextTick()
      focusPanel()
      return
    }
    bindLayer(false)
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  bindLayer(false)
})
</script>

<template>
  <Teleport :to="teleportTo">
    <div v-if="rendered">
      <Transition appear :name="ns.b()" @after-enter="onAfterEnter" @after-leave="onAfterLeave">
        <div
          v-show="open"
          :class="[ns.b(), ns.m(placement), ns.is('maskless', mask === false)]"
          :style="rootStyle"
        >
          <div v-if="mask" :class="ns.e('mask')" @click="onMask" />
          <div
            ref="panelRef"
            :class="ns.e('panel')"
            role="dialog"
            aria-modal="true"
            :aria-labelledby="hasTitle ? titleId : undefined"
            :aria-describedby="bodyId"
            tabindex="-1"
          >
            <header v-if="showHeader" :class="[ns.e('header'), ns.is('bordered', true)]">
              <div :id="titleId" :class="ns.e('title')">
                <slot name="header">
                  <slot name="title">{{ title }}</slot>
                </slot>
              </div>
              <button
                v-if="closable"
                type="button"
                :class="ns.e('close')"
                aria-label="关闭"
                @click="requestClose('close')"
              >
                <xf-icon name="close" :size="14" />
              </button>
            </header>
            <div :id="bodyId" :class="ns.e('body')" :style="bodyStyle">
              <slot />
            </div>
            <footer v-if="slots.footer" :class="ns.e('footer')">
              <slot name="footer" :close="closeFromSlot" />
            </footer>
          </div>
        </div>
      </Transition>
    </div>
  </Teleport>
</template>
