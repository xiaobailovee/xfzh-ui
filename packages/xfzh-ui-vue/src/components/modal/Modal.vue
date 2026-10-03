<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, useId, useSlots, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useZIndex } from '../../composables/useZIndex'
import { useLocale } from '../locale'
import XfButton from '../button/Button.vue'
import XfIcon from '../icon/Icon.vue'
import {
  isTopModal,
  lockBodyScroll,
  modalWidthOf,
  nextModalId,
  popModalStack,
  pushModalStack,
  toCssSize,
  trapFocus,
  unlockBodyScroll,
  type XfModalAction,
  type XfModalCloseReason,
  type XfModalProps,
  type XfModalSize,
} from './modal'
import type { XfButtonType } from '../button/button'

defineOptions({ name: 'XfModal' })

const props = withDefaults(defineProps<XfModalProps>(), {
  size: 'md',
  align: 'center',
  fullscreen: false,
  mask: true,
  maskClosable: true,
  closable: true,
  keyboard: true,
  lockScroll: true,
  destroyOnClose: false,
  draggable: false,
  footer: undefined,
  okType: 'primary',
  closeOnOk: true,
  footerAlign: 'end',
  bordered: true,
  loading: false,
  showOk: undefined,
  showCancel: undefined,
  header: undefined,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  open: []
  opened: []
  close: [reason: XfModalCloseReason]
  closed: []
  ok: []
  cancel: []
  action: [action: XfModalAction]
}>()

const slots = useSlots()
const ns = useNamespace('modal')
const { next } = useZIndex()
const { t } = useLocale()
const uid = useId()
const instanceId = nextModalId()
const panelRef = ref<HTMLElement | null>(null)
const rendered = ref(false)
const layer = ref(0)
const drag = ref({ x: 0, y: 0 })
const closing = ref(false)
let previousFocus: HTMLElement | null = null
let locked = false
let stacked = false
let enterSettled = false
let leaveSettled = false

const open = computed(() => Boolean(props.modelValue))
const titleId = `${uid}-title`
const bodyId = `${uid}-body`

const resolvedActions = computed(() => {
  if (props.footer === false) return [] as XfModalAction[]
  if (props.actions?.length) {
    return props.actions.map((action) => ({
      ...action,
      loading: action.loading || (action.key === 'ok' && props.okLoading),
      disabled:
        action.disabled ||
        (action.key === 'ok' && props.okDisabled) ||
        (action.key === 'cancel' && props.cancelDisabled),
    }))
  }
  const inferFooter =
    props.footer === true ||
    props.showOk === true ||
    props.showCancel === true ||
    Boolean(props.okText) ||
    Boolean(props.cancelText)
  if (!inferFooter) return [] as XfModalAction[]
  const list: XfModalAction[] = []
  if (props.showCancel !== false) {
    list.push({
      key: 'cancel',
      label: props.cancelText ?? t('modal.cancel'),
      disabled: props.cancelDisabled,
    })
  }
  if (props.showOk !== false) {
    list.push({
      key: 'ok',
      label: props.okText ?? t('modal.ok'),
      type: props.okType,
      loading: props.okLoading,
      disabled: props.okDisabled,
    })
  }
  return list
})

const hasFooter = computed(
  () => props.footer !== false && (Boolean(slots.footer) || resolvedActions.value.length > 0),
)
const hasTitle = computed(() => Boolean(props.title || slots.title || slots.header))
const showHeader = computed(() => {
  if (props.header === false) return false
  const content = hasTitle.value || Boolean(props.subtitle || props.icon || slots.extra)
  if (props.header === true) return true
  return content
})
const showFloatClose = computed(() => props.closable && !showHeader.value)

const teleportTo = computed(() => props.appendTo ?? 'body')

const rootStyle = computed(() => {
  const style: Record<string, string> = {
    zIndex: String(props.zIndex ?? layer.value),
  }
  if (props.maskColor) style['--xf-modal-mask'] = props.maskColor
  return style
})

const wrapStyle = computed(() => {
  if (props.fullscreen || props.align !== 'top') return undefined
  const top = toCssSize(props.top) ?? '12vh'
  return { paddingTop: top, alignItems: 'flex-start' }
})

const panelStyle = computed(() => {
  const style: Record<string, string> = {
    '--xf-modal-x': `${drag.value.x}px`,
    '--xf-modal-y': `${drag.value.y}px`,
  }
  if (!props.fullscreen) style.width = modalWidthOf(props.size as XfModalSize, props.width)
  return style
})

function shouldCloseOnAction(action: XfModalAction) {
  if (action.close != null) return action.close
  if (action.key === 'cancel') return true
  if (action.key === 'ok') return props.closeOnOk
  return false
}

async function requestClose(reason: XfModalCloseReason) {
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

function onMask() {
  if (!props.mask || !props.maskClosable) return
  requestClose('mask')
}

function onAction(action: XfModalAction) {
  if (action.disabled || action.loading) return
  emit('action', action)
  if (action.key === 'ok') emit('ok')
  if (action.key === 'cancel') emit('cancel')
  if (shouldCloseOnAction(action)) requestClose(action.key)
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
  drag.value = { x: 0, y: 0 }
  if (props.destroyOnClose) rendered.value = false
  const target = previousFocus
  previousFocus = null
  if (target && typeof target.focus === 'function' && document.contains(target)) target.focus()
  emit('closed')
}

function onDragStart(event: PointerEvent) {
  if (!props.draggable || props.fullscreen || event.button !== 0) return
  const origin = { ...drag.value }
  const startX = event.clientX
  const startY = event.clientY
  const move = (ev: PointerEvent) => {
    drag.value = { x: origin.x + ev.clientX - startX, y: origin.y + ev.clientY - startY }
  }
  const up = () => {
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerup', up)
  }
  window.addEventListener('pointermove', move)
  window.addEventListener('pointerup', up)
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
      drag.value = { x: 0, y: 0 }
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
          :class="[
            ns.b(),
            ns.m(size),
            ns.is('fullscreen', fullscreen),
            ns.is('top', align === 'top' && !fullscreen),
            ns.is('bordered', bordered),
            ns.is('maskless', mask === false),
          ]"
          :style="rootStyle"
        >
        <div v-if="mask" :class="ns.e('mask')" />
        <div :class="ns.e('wrap')" :style="wrapStyle" @click.self="onMask">
          <div
            ref="panelRef"
            :class="[ns.e('panel'), panelClass]"
            :style="panelStyle"
            role="dialog"
            aria-modal="true"
            :aria-labelledby="hasTitle ? titleId : undefined"
            :aria-describedby="bodyId"
            tabindex="-1"
            @click.stop
          >
            <header
              v-if="showHeader"
              :class="[ns.e('header'), ns.is('draggable', draggable && !fullscreen)]"
              @pointerdown="onDragStart"
            >
              <div :class="ns.e('heading')">
                <xf-icon v-if="icon" :class="ns.e('icon')" :name="icon" :size="18" />
                <div :class="ns.e('titles')">
                  <div :id="titleId" :class="ns.e('title')">
                    <slot name="header">
                      <slot name="title">{{ title }}</slot>
                    </slot>
                  </div>
                  <div v-if="subtitle || $slots.subtitle" :class="ns.e('subtitle')">
                    <slot name="subtitle">{{ subtitle }}</slot>
                  </div>
                </div>
              </div>
              <div :class="ns.e('header-side')">
                <div v-if="$slots.extra" :class="ns.e('extra')" @pointerdown.stop>
                  <slot name="extra" />
                </div>
                <button
                  v-if="closable"
                  type="button"
                  :class="ns.e('close')"
                  aria-label="关闭"
                  @click="requestClose('close')"
                  @pointerdown.stop
                >
                  <slot name="close-icon">
                    <xf-icon :name="closeIcon ?? 'close'" :size="14" />
                  </slot>
                </button>
              </div>
            </header>
            <button
              v-if="showFloatClose"
              type="button"
              :class="[ns.e('close'), ns.em('close', 'float')]"
              aria-label="关闭"
              @click="requestClose('close')"
            >
              <xf-icon :name="closeIcon ?? 'close'" :size="14" />
            </button>
            <div :id="bodyId" :class="ns.e('body')" :style="bodyStyle">
              <div v-if="loading" :class="ns.e('loading')">
                <xf-icon name="loading" :size="22" spin />
              </div>
              <slot />
            </div>
            <footer v-if="hasFooter" :class="[ns.e('footer'), ns.is(footerAlign)]">
              <slot name="footer" :actions="resolvedActions" :close="requestClose">
                <xf-button
                  v-for="action in resolvedActions"
                  :key="action.key"
                  :type="(action.type ?? 'default') as XfButtonType"
                  :plain="action.plain === true"
                  :text="action.text === true"
                  :dashed="action.dashed === true"
                  :round="action.round === true"
                  :disabled="action.disabled === true"
                  :loading="action.loading === true"
                  :icon="action.icon"
                  :data-xf-autofocus="action.autofocus ? '' : undefined"
                  @click="onAction(action)"
                >
                  {{ action.label }}
                </xf-button>
              </slot>
            </footer>
          </div>
        </div>
        </div>
      </Transition>
    </div>
  </Teleport>
</template>
