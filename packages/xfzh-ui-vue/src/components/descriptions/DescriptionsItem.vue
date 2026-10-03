<script setup lang="ts">
import { inject, onBeforeUnmount, onMounted, useSlots } from 'vue'
import { descriptionsContextKey, type XfDescriptionsItemProps, type XfDescriptionsItemRecord } from './descriptions'

defineOptions({ name: 'XfDescriptionsItem' })

const props = withDefaults(defineProps<XfDescriptionsItemProps>(), {
  span: 1,
})

const slots = useSlots()
const context = inject(descriptionsContextKey)
if (!context) throw new Error('XfDescriptionsItem 必须放在 XfDescriptions 内使用')

const record: XfDescriptionsItemRecord = {
  id: 0,
  span: () => props.span ?? 1,
  label: () => props.label ?? '',
  labelAlign: () => props.labelAlign,
  align: () => props.align,
  labelNodes: () => slots.label?.(),
  valueNodes: () => slots.default?.(),
}

let unregister: (() => void) | undefined
onMounted(() => {
  unregister = context.register(record)
})
onBeforeUnmount(() => unregister?.())
</script>

<template>
  <span class="xf-descriptions-item" hidden>
    <slot name="label" />
    <slot />
  </span>
</template>
