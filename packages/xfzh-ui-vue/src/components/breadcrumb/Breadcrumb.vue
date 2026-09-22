<script setup lang="ts">
import { computed, provide, ref, useSlots } from 'vue'
import { useConfig } from '../../composables/useConfig'
import { useNamespace } from '../../composables/useNamespace'
import {
  breadcrumbContextKey,
  collapseItems,
  itemKey,
  type XfBreadcrumbClickInfo,
  type XfBreadcrumbContext,
  type XfBreadcrumbProps,
} from './breadcrumb'
import XfBreadcrumbItem from './BreadcrumbItem.vue'

defineOptions({ name: 'XfBreadcrumb' })

const props = withDefaults(defineProps<XfBreadcrumbProps>(), {
  separator: '/',
  tag: 'nav',
})

const emit = defineEmits<{
  click: [info: XfBreadcrumbClickInfo]
}>()

const slots = useSlots()
const ns = useNamespace('breadcrumb')
const config = useConfig()
const order = ref<string[]>([])

const size = computed(() => props.size ?? config.value.size)
const collapsed = computed(() => collapseItems(props.items ?? [], props.maxCount))
const usingItems = computed(() => (props.items?.length ?? 0) > 0)

const classes = computed(() => [ns.b(), ns.m(size.value)])

function register(id: string) {
  if (!order.value.includes(id)) order.value = [...order.value, id]
}

function unregister(id: string) {
  order.value = order.value.filter((item) => item !== id)
}

const lastId = computed(() => order.value[order.value.length - 1] ?? '')

function emitClick(info: XfBreadcrumbClickInfo) {
  emit('click', info)
}

provide<XfBreadcrumbContext>(breadcrumbContextKey, {
  separator: computed(() => props.separator),
  separatorIcon: computed(() => props.separatorIcon),
  separatorSlot: slots.separator,
  size,
  lastId,
  register,
  unregister,
  emitClick,
})
</script>

<template>
  <component :is="tag" :class="classes" aria-label="面包屑">
    <ol :class="ns.e('list')">
      <template v-if="usingItems">
        <XfBreadcrumbItem
          v-for="(item, index) in collapsed.head"
          :key="itemKey(item, index)"
          :href="item.href"
          :to="item.to"
          :replace="item.replace"
          :target="item.target"
          :icon="item.icon"
          :disabled="item.disabled"
          :children="item.children"
          :data="item"
          :is-last="collapsed.collapsed.length === 0 && collapsed.tail.length === 0 && index === collapsed.head.length - 1"
        >
          {{ item.label }}
        </XfBreadcrumbItem>
        <XfBreadcrumbItem
          v-if="collapsed.collapsed.length"
          icon="more"
          :children="collapsed.collapsed"
          :is-last="false"
        />
        <XfBreadcrumbItem
          v-for="(item, index) in collapsed.tail"
          :key="itemKey(item, index + collapsed.head.length + 1)"
          :href="item.href"
          :to="item.to"
          :replace="item.replace"
          :target="item.target"
          :icon="item.icon"
          :disabled="item.disabled"
          :children="item.children"
          :data="item"
          :is-last="index === collapsed.tail.length - 1"
        >
          {{ item.label }}
        </XfBreadcrumbItem>
      </template>
      <slot v-else />
    </ol>
  </component>
</template>
