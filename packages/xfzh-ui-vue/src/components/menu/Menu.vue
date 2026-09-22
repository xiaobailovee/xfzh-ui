<script setup lang="ts">
import { computed, inject, provide, ref, watch } from 'vue'
import { siderContextKey } from '../layout/layout'
import { useNamespace } from '../../composables/useNamespace'
import MenuNodes from './MenuNodes.vue'
import {
  menuContextKey,
  menuLevelKey,
  menuParentKey,
  type XfMenuClickInfo,
  type XfMenuContext,
  type XfMenuProps,
} from './menu'

defineOptions({ name: 'XfMenu' })

const props = withDefaults(defineProps<XfMenuProps>(), {
  mode: 'inline',
  collapse: undefined,
  theme: undefined,
  defaultSelectedKeys: () => [],
  defaultOpenKeys: () => [],
  accordion: false,
  multiple: false,
  selectable: true,
  indent: 20,
  tag: 'nav',
})

const emit = defineEmits<{
  'update:selectedKeys': [keys: string[]]
  'update:openKeys': [keys: string[]]
  select: [info: XfMenuClickInfo]
  click: [info: XfMenuClickInfo]
  openChange: [keys: string[]]
}>()

const ns = useNamespace('menu')
const sider = inject(siderContextKey, null)
const selectedUncontrolled = ref([...props.defaultSelectedKeys])
const openUncontrolled = ref([...props.defaultOpenKeys])
const parents = new Map<string, string | null>()

const mode = computed(() => props.mode)
const collapse = computed(() => props.collapse ?? sider?.collapsed.value ?? false)
const theme = computed(() => props.theme ?? sider?.theme.value ?? 'light')
const selectedKeys = computed(() => props.selectedKeys ?? selectedUncontrolled.value)
const openKeys = computed(() => props.openKeys ?? openUncontrolled.value)
const popup = computed(() => collapse.value || mode.value !== 'inline')
const trigger = computed(() => props.trigger ?? (mode.value === 'inline' && !collapse.value ? 'click' : 'hover'))

const rootParent = ref<string | null>(null)
const rootLevel = computed(() => 0)

function setSelected(keys: string[]) {
  selectedUncontrolled.value = keys
  emit('update:selectedKeys', keys)
}

function setOpenKeys(keys: string[]) {
  openUncontrolled.value = keys
  emit('update:openKeys', keys)
  emit('openChange', keys)
}

function pathOf(index: string): string[] {
  const path = [index]
  let current = parents.get(index) ?? null
  while (current) {
    path.unshift(current)
    current = parents.get(current) ?? null
  }
  return path
}

function isDescendant(index: string, ancestor: string): boolean {
  let current = parents.get(index) ?? null
  while (current) {
    if (current === ancestor) return true
    current = parents.get(current) ?? null
  }
  return false
}

function select(index: string, event: Event) {
  const path = pathOf(index)
  const info = { index, path, event }
  emit('click', info)
  if (!props.selectable) return
  let next: string[]
  if (props.multiple) {
    next = selectedKeys.value.includes(index)
      ? selectedKeys.value.filter((key) => key !== index)
      : [...selectedKeys.value, index]
  } else {
    next = [index]
  }
  setSelected(next)
  emit('select', info)
  if (popup.value) setOpenKeys([])
}

function toggleOpen(index: string) {
  setOpen(index, !openKeys.value.includes(index))
}

function setOpen(index: string, open: boolean) {
  if (open) {
    if (openKeys.value.includes(index)) return
    if (props.accordion) {
      setOpenKeys(pathOf(index))
      return
    }
    setOpenKeys([...openKeys.value, index])
    return
  }
  setOpenKeys(openKeys.value.filter((key) => key !== index && !isDescendant(key, index)))
}

function registerParent(index: string, parent: string | null) {
  parents.set(index, parent)
}

const colors = computed(() => {
  const style: Record<string, string> = {}
  if (props.backgroundColor) style['--xf-menu-bg'] = props.backgroundColor
  if (props.submenuColor) style['--xf-menu-submenu-bg'] = props.submenuColor
  if (props.itemColor) style['--xf-menu-item-color'] = props.itemColor
  if (props.hoverBackgroundColor) style['--xf-menu-hover-bg'] = props.hoverBackgroundColor
  if (props.hoverTextColor) style['--xf-menu-hover-color'] = props.hoverTextColor
  if (props.activeBackgroundColor) style['--xf-menu-active-bg'] = props.activeBackgroundColor
  if (props.activeTextColor) style['--xf-menu-active-color'] = props.activeTextColor
  return style
})

const ctx: XfMenuContext = {
  mode,
  theme,
  collapse,
  selectedKeys,
  openKeys,
  accordion: computed(() => props.accordion),
  multiple: computed(() => props.multiple),
  selectable: computed(() => props.selectable),
  trigger,
  indent: computed(() => props.indent),
  popup,
  select,
  toggleOpen,
  setOpen,
  isSelected: (index) => selectedKeys.value.includes(index),
  isOpen: (index) => openKeys.value.includes(index),
  registerParent,
  pathOf,
  colors,
}

provide(menuContextKey, ctx)
provide(menuParentKey, rootParent)
provide(menuLevelKey, rootLevel)

watch(collapse, (next, prev) => {
  if (next && prev === false) setOpenKeys([])
})

const classes = computed(() => [
  ns.b(),
  ns.m(mode.value),
  ns.is('dark', theme.value === 'dark'),
  ns.is('collapse', collapse.value),
])

const style = computed(() => ({
  '--xf-menu-indent': `${props.indent}px`,
  ...colors.value,
}))
</script>

<template>
  <component :is="tag" :class="classes" :style="style" role="menu">
    <menu-nodes v-if="items?.length" :items="items" />
    <slot />
  </component>
</template>
