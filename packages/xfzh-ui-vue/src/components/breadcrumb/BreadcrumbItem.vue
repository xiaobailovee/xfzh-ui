<script setup lang="ts">
import { computed, getCurrentInstance, inject, onBeforeUnmount, onMounted, ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import {
  breadcrumbContextKey,
  XfNodes,
  type XfBreadcrumbItemData,
  type XfBreadcrumbItemProps,
  type XfBreadcrumbTo,
} from './breadcrumb'
import BreadcrumbOverlay from './BreadcrumbOverlay.vue'

defineOptions({ name: 'XfBreadcrumbItem' })

const props = withDefaults(
  defineProps<XfBreadcrumbItemProps & { children?: XfBreadcrumbItemData[]; data?: XfBreadcrumbItemData }>(),
  {
    replace: false,
    disabled: false,
    isLast: undefined,
  },
)

const ns = useNamespace('breadcrumb')
const ctx = inject(breadcrumbContextKey, null)
const instance = getCurrentInstance()
const rootRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLElement | null>(null)
const open = ref(false)
const uid = `crumb-${Math.random().toString(36).slice(2, 9)}`
let leaveTimer = 0

if (ctx && props.isLast === undefined) {
  ctx.register(uid)
  onBeforeUnmount(() => ctx.unregister(uid))
}
const isLast = computed(() => props.isLast ?? (ctx ? ctx.lastId.value === uid : false))
const size = computed(() => ctx?.size.value ?? 'md')
const iconSize = computed(() => (size.value === 'sm' ? 12 : size.value === 'lg' ? 16 : 14))
const children = computed(() => props.children ?? [])
const hasOverlay = computed(() => children.value.length > 0)
const hrefValue = computed(() => {
  if (props.disabled || isLast.value) return undefined
  if (props.href) return props.href
  return typeof props.to === 'string' ? props.to : undefined
})

const classes = computed(() => [
  ns.e('item'),
  ns.is('last', isLast.value),
  ns.is('disabled', props.disabled),
  ns.is('open', open.value),
])
const linkClasses = computed(() => [ns.e('link'), ns.is('current', isLast.value)])

function routerOf() {
  return instance?.appContext.config.globalProperties.$router as
    | { push: (to: XfBreadcrumbTo) => void; replace: (to: XfBreadcrumbTo) => void }
    | undefined
}

function navigate(event: MouseEvent, href?: string, to?: XfBreadcrumbTo, replace?: boolean) {
  if (props.disabled) {
    event.preventDefault()
    return
  }
  ctx?.emitClick({ item: props.data, href, to, event })
  if (isLast.value) {
    event.preventDefault()
    return
  }
  const router = routerOf()
  if (to && router) {
    event.preventDefault()
    if (replace) router.replace(to)
    else router.push(to)
  }
}

function onInnerClick(event: MouseEvent) {
  navigate(event, props.href, props.to, props.replace)
}

function onChildClick(item: XfBreadcrumbItemData, event: MouseEvent) {
  if (item.disabled) {
    event.preventDefault()
    return
  }
  ctx?.emitClick({ item, href: item.href, to: item.to, event })
  const router = routerOf()
  if (item.to && router) {
    event.preventDefault()
    if (item.replace) router.replace(item.to)
    else router.push(item.to)
  }
  open.value = false
}

function childHref(item: XfBreadcrumbItemData) {
  if (item.disabled) return undefined
  if (item.href) return item.href
  return typeof item.to === 'string' ? item.to : undefined
}

function openOverlay() {
  if (!hasOverlay.value || props.disabled) return
  window.clearTimeout(leaveTimer)
  open.value = true
}

function scheduleClose() {
  window.clearTimeout(leaveTimer)
  leaveTimer = window.setTimeout(() => {
    open.value = false
  }, 120)
}

onMounted(() => {
  if (hasOverlay.value) triggerRef.value = rootRef.value
})

onBeforeUnmount(() => window.clearTimeout(leaveTimer))
</script>

<template>
  <li
    ref="rootRef"
    :class="classes"
    @mouseenter="openOverlay"
    @mouseleave="scheduleClose"
  >
    <component
      :is="hrefValue ? 'a' : 'span'"
      :class="linkClasses"
      :href="hrefValue"
      :target="hrefValue ? target : undefined"
      :rel="target === '_blank' ? 'noopener noreferrer' : undefined"
      :aria-current="isLast ? 'page' : undefined"
      :aria-disabled="disabled || undefined"
      :aria-expanded="hasOverlay ? open : undefined"
      :aria-haspopup="hasOverlay ? 'menu' : undefined"
      @click="onInnerClick"
    >
      <XfIcon v-if="icon" :name="icon" :size="iconSize" />
      <span :class="ns.e('label')"><slot /></span>
      <XfIcon v-if="hasOverlay" name="chevron-down" :size="12" :class="ns.e('caret')" />
    </component>
    <span :class="ns.e('separator')" aria-hidden="true">
      <slot name="separator">
        <XfNodes v-if="ctx?.separatorSlot" :nodes="ctx.separatorSlot()" />
        <XfIcon v-else-if="ctx?.separatorIcon.value" :name="ctx.separatorIcon.value" :size="iconSize" />
        <template v-else>{{ ctx?.separator.value ?? '/' }}</template>
      </slot>
    </span>
    <BreadcrumbOverlay
      :visible="open"
      :trigger-el="rootRef"
      @enter="openOverlay"
      @leave="scheduleClose"
    >
      <a
        v-for="(child, index) in children"
        :key="child.key ?? childHref(child) ?? index"
        :class="[ns.e('overlay-item'), ns.is('disabled', child.disabled)]"
        :href="childHref(child)"
        :target="child.target"
        role="menuitem"
        @click="onChildClick(child, $event)"
      >
        <XfIcon v-if="child.icon" :name="child.icon" :size="14" />
        <span>{{ child.label }}</span>
      </a>
    </BreadcrumbOverlay>
  </li>
</template>
