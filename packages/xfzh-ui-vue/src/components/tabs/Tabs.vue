<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, provide, shallowRef, ref, watch } from 'vue'
import { useConfig } from '../../composables/useConfig'
import { useNamespace } from '../../composables/useNamespace'
import { toCssSize } from '../layout/layout'
import XfIcon from '../icon/Icon.vue'
import {
  enabledNames,
  neighborName,
  panelId,
  pickNextName,
  tabId,
  tabsContextKey,
  type XfTabItemData,
  type XfTabPaneState,
  type XfTabsContext,
  type XfTabsEditAction,
  type XfTabsProps,
} from './tabs'

defineOptions({ name: 'XfTabs' })

const props = withDefaults(defineProps<XfTabsProps>(), {
  type: 'line',
  tabPosition: 'top',
  closable: false,
  addable: false,
  editable: false,
  hideAdd: false,
  stretch: false,
  centered: false,
  animated: true,
  destroyOnHide: false,
  lazy: false,
})

const emit = defineEmits<{
  'update:modelValue': [name: string]
  'tab-click': [name: string, event?: Event]
  'tab-change': [name: string]
  change: [name: string]
  'tab-remove': [name: string]
  'tab-add': []
  edit: [name: string | undefined, action: XfTabsEditAction]
}>()

const ns = useNamespace('tabs')
const config = useConfig()
const slotPanes = shallowRef<XfTabPaneState[]>([])
const inner = ref(props.modelValue ?? '')
const visited = ref(new Set<string>())
const rootRef = ref<HTMLElement | null>(null)
const scrollRef = ref<HTMLElement | null>(null)
const navRef = ref<HTMLElement | null>(null)
const overflowing = ref(false)
const canPrev = ref(false)
const canNext = ref(false)
const ink = ref<Record<string, string>>({ opacity: '0' })

const size = computed(() => props.size ?? config.value.size)
const vertical = computed(() => props.tabPosition === 'left' || props.tabPosition === 'right')
const canAdd = computed(() => (props.addable || props.editable) && !props.hideAdd)

const navItems = computed(() => {
  if (props.items?.length) {
    return props.items.map((item) => ({
      name: item.name,
      label: item.label ?? item.name,
      icon: item.icon,
      disabled: Boolean(item.disabled),
      closable: item.closable,
      lazy: item.lazy,
      content: item.content,
      data: item,
    }))
  }
  return slotPanes.value.map((pane) => ({
    name: readValue(pane.name),
    label: readValue(pane.label),
    icon: readValue(pane.icon),
    disabled: Boolean(readValue(pane.disabled)),
    closable: readValue(pane.closable),
    lazy: Boolean(readValue(pane.lazy)),
    content: undefined,
    data: undefined as XfTabItemData | undefined,
  }))
})

const active = computed(() => {
  if (props.modelValue != null && props.modelValue !== '') return props.modelValue
  return inner.value
})

const classes = computed(() => [
  ns.b(),
  ns.m(props.type),
  ns.m(props.tabPosition),
  ns.m(size.value),
  ns.is('stretch', props.stretch),
  ns.is('centered', props.centered),
  ns.is('animated', props.animated),
  ns.is('overflow', overflowing.value),
])

const style = computed(() => ({
  '--xf-tabs-gutter': toCssSize(props.gutter, props.type === 'line' ? '0px' : '4px'),
}))

function readValue<T>(input: { value: T } | T): T {
  if (input && typeof input === 'object' && 'value' in (input as object)) {
    return (input as { value: T }).value
  }
  return input as T
}

function register(pane: XfTabPaneState) {
  const index = slotPanes.value.findIndex((item) => item.id === pane.id)
  if (index >= 0) {
    const next = slotPanes.value.slice()
    next[index] = pane
    slotPanes.value = next
    return
  }
  slotPanes.value = [...slotPanes.value, pane]
}

function unregister(id: string) {
  slotPanes.value = slotPanes.value.filter((item) => item.id !== id)
}

function markVisited(name: string) {
  if (visited.value.has(name)) return
  const next = new Set(visited.value)
  next.add(name)
  visited.value = next
}

function isClosable(item: { closable?: boolean }) {
  if (item.closable === false) return false
  if (item.closable === true) return true
  return props.closable || props.editable
}

function shouldMount(item: { name: string; lazy?: boolean }) {
  if (props.destroyOnHide) return active.value === item.name
  if (props.lazy || item.lazy) return visited.value.has(item.name)
  return true
}

async function select(name: string, event?: Event) {
  const item = navItems.value.find((entry) => entry.name === name)
  if (!item || item.disabled) return
  emit('tab-click', name, event)
  if (name === active.value) return
  if (props.beforeLeave) {
    const allowed = await props.beforeLeave(name, active.value)
    if (allowed === false) return
  }
  inner.value = name
  markVisited(name)
  emit('update:modelValue', name)
  emit('tab-change', name)
  emit('change', name)
}

function add() {
  emit('tab-add')
  emit('edit', undefined, 'add')
}

function remove(name: string, event?: Event) {
  event?.stopPropagation()
  event?.preventDefault()
  const item = navItems.value.find((entry) => entry.name === name)
  if (!item || item.disabled) return
  emit('tab-remove', name)
  emit('edit', name, 'remove')
  if (name !== active.value) return
  const rest = navItems.value.filter((entry) => entry.name !== name && !entry.disabled).map((entry) => entry.name)
  const next = pickNextName(
    navItems.value.filter((entry) => entry.name !== name).map((entry) => entry.name),
    name,
  )
  const fallback = rest.includes(next) ? next : rest[0]
  if (fallback) {
    inner.value = fallback
    markVisited(fallback)
    emit('update:modelValue', fallback)
    emit('tab-change', fallback)
    emit('change', fallback)
  }
}

function onKeydown(event: KeyboardEvent) {
  const keys = enabledNames(navItems.value)
  if (!keys.length) return
  const horizontal = !vertical.value
  let next: string | undefined
  if ((horizontal && event.key === 'ArrowRight') || (!horizontal && event.key === 'ArrowDown')) {
    next = neighborName(keys, active.value, 1)
  } else if ((horizontal && event.key === 'ArrowLeft') || (!horizontal && event.key === 'ArrowUp')) {
    next = neighborName(keys, active.value, -1)
  } else if (event.key === 'Home') {
    next = keys[0]
  } else if (event.key === 'End') {
    next = keys[keys.length - 1]
  } else if ((event.key === 'Delete' || event.key === 'Backspace') && isClosable(navItems.value.find((item) => item.name === active.value) ?? {})) {
    remove(active.value, event)
    return
  }
  if (!next || next === active.value) return
  event.preventDefault()
  void select(next, event)
}

function updateOverflow() {
  const scroller = scrollRef.value
  if (!scroller) {
    overflowing.value = false
    return
  }
  if (vertical.value) {
    overflowing.value = scroller.scrollHeight > scroller.clientHeight + 1
    canPrev.value = scroller.scrollTop > 1
    canNext.value = scroller.scrollTop + scroller.clientHeight < scroller.scrollHeight - 1
  } else {
    overflowing.value = scroller.scrollWidth > scroller.clientWidth + 1
    canPrev.value = scroller.scrollLeft > 1
    canNext.value = scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 1
  }
}

function updateInk() {
  const nav = navRef.value
  const current = nav?.querySelector<HTMLElement>('.xf-tabs__tab.is-active')
  if (!nav || !current) {
    ink.value = { opacity: '0' }
    return
  }
  if (props.type !== 'line') {
    ink.value = { opacity: '0' }
    return
  }
  if (vertical.value) {
    ink.value = {
      top: `${current.offsetTop}px`,
      height: `${current.offsetHeight}px`,
      opacity: '1',
    }
    return
  }
  ink.value = {
    left: `${current.offsetLeft}px`,
    width: `${current.offsetWidth}px`,
    opacity: '1',
  }
}

function scrollByDir(dir: -1 | 1) {
  const scroller = scrollRef.value
  if (!scroller) return
  if (vertical.value) {
    scroller.scrollBy({ top: dir * scroller.clientHeight * 0.7, behavior: 'smooth' })
  } else {
    scroller.scrollBy({ left: dir * scroller.clientWidth * 0.7, behavior: 'smooth' })
  }
}

function scrollActiveIntoView() {
  const scroller = scrollRef.value
  const current = navRef.value?.querySelector<HTMLElement>('.xf-tabs__tab.is-active')
  if (!scroller || !current) return

  const scrollerRect = scroller.getBoundingClientRect()
  const currentRect = current.getBoundingClientRect()

  if (vertical.value) {
    if (currentRect.top < scrollerRect.top) {
      scroller.scrollTop -= scrollerRect.top - currentRect.top
    } else if (currentRect.bottom > scrollerRect.bottom) {
      scroller.scrollTop += currentRect.bottom - scrollerRect.bottom
    }
    return
  }

  if (currentRect.left < scrollerRect.left) {
    scroller.scrollLeft -= scrollerRect.left - currentRect.left
  } else if (currentRect.right > scrollerRect.right) {
    scroller.scrollLeft += currentRect.right - scrollerRect.right
  }
}

async function refreshChrome() {
  await nextTick()
  updateOverflow()
  updateInk()
  scrollActiveIntoView()
}

let observer: ResizeObserver | undefined

onMounted(() => {
  if (typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(() => {
      updateOverflow()
      updateInk()
    })
    if (scrollRef.value) observer.observe(scrollRef.value)
    if (navRef.value) observer.observe(navRef.value)
  }
  void refreshChrome()
})

onBeforeUnmount(() => observer?.disconnect())

watch(
  () => [active.value, props.type, props.tabPosition, props.stretch, props.centered, props.gutter, navItems.value.map((item) => item.name).join(',')],
  () => {
    markVisited(active.value)
    void refreshChrome()
  },
)

watch(
  () => props.modelValue,
  (value) => {
    if (value) inner.value = value
  },
)

watch(
  navItems,
  (list) => {
    if (!list.length) return
    if (list.some((item) => item.name === active.value)) {
      markVisited(active.value)
      return
    }
    const fallback = list.find((item) => !item.disabled)?.name ?? list[0]?.name
    if (!fallback) return
    inner.value = fallback
    markVisited(fallback)
    emit('update:modelValue', fallback)
  },
  { immediate: true },
)

provide<XfTabsContext>(tabsContextKey, {
  active,
  animated: computed(() => props.animated),
  destroyOnHide: computed(() => props.destroyOnHide),
  lazy: computed(() => props.lazy),
  register,
  unregister,
})
</script>

<template>
  <div ref="rootRef" :class="classes" :style="style">
    <div :class="ns.e('header')">
      <div v-if="$slots['extra-left']" :class="[ns.e('extra'), ns.em('extra', 'left')]">
        <slot name="extra-left" />
      </div>
      <div :class="ns.e('nav-wrap')">
        <button
          v-if="overflowing"
          type="button"
          :class="[ns.e('arrow'), ns.is('disabled', !canPrev)]"
          :disabled="!canPrev"
          tabindex="-1"
          aria-label="上一批标签"
          @click="scrollByDir(-1)"
        >
          <XfIcon :name="vertical ? 'chevron-up' : 'chevron-left'" :size="14" />
        </button>
        <div ref="scrollRef" :class="ns.e('scroll')" @scroll="updateOverflow">
          <div
            ref="navRef"
            :class="ns.e('nav')"
            role="tablist"
            :aria-orientation="vertical ? 'vertical' : 'horizontal'"
            @keydown="onKeydown"
          >
            <div
              v-for="item in navItems"
              :id="tabId(item.name)"
              :key="item.name"
              :class="[
                ns.e('tab'),
                ns.is('active', active === item.name),
                ns.is('disabled', item.disabled),
                ns.is('closable', isClosable(item)),
              ]"
              role="tab"
              :aria-selected="active === item.name"
              :aria-controls="panelId(item.name)"
              :aria-disabled="item.disabled || undefined"
              :tabindex="item.disabled ? -1 : active === item.name ? 0 : -1"
              @click="select(item.name, $event)"
            >
              <XfIcon v-if="item.icon" :name="item.icon" :size="size === 'sm' ? 12 : 14" />
              <span :class="ns.e('label')">{{ item.label }}</span>
              <button
                v-if="isClosable(item)"
                type="button"
                :class="ns.e('close')"
                tabindex="-1"
                aria-label="关闭"
                @click="remove(item.name, $event)"
              >
                <XfIcon name="close" :size="12" />
              </button>
            </div>
            <span :class="ns.e('ink')" :style="ink" />
          </div>
        </div>
        <button
          v-if="overflowing"
          type="button"
          :class="[ns.e('arrow'), ns.is('disabled', !canNext)]"
          :disabled="!canNext"
          tabindex="-1"
          aria-label="下一批标签"
          @click="scrollByDir(1)"
        >
          <XfIcon :name="vertical ? 'chevron-down' : 'chevron-right'" :size="14" />
        </button>
        <button
          v-if="canAdd"
          type="button"
          :class="ns.e('add')"
          aria-label="新增标签"
          @click="add"
        >
          <slot name="add-icon">
            <XfIcon name="plus" :size="14" />
          </slot>
        </button>
      </div>
      <div v-if="$slots.extra" :class="ns.e('extra')">
        <slot name="extra" />
      </div>
    </div>

    <div :class="ns.e('body')">
      <slot />
      <template v-if="items?.length">
        <template v-for="item in navItems" :key="item.name">
          <div
            v-if="shouldMount(item)"
            v-show="active === item.name"
            :id="panelId(item.name)"
            :class="[ns.e('panel'), ns.is('active', active === item.name), ns.is('animated', animated)]"
            role="tabpanel"
            :aria-labelledby="tabId(item.name)"
          >
            <slot :name="item.name" :item="item.data">
              <slot name="panel" :item="item.data">{{ item.content }}</slot>
            </slot>
          </div>
        </template>
      </template>
    </div>
  </div>
</template>
