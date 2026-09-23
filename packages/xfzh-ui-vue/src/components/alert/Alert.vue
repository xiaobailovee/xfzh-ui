<script setup lang="ts">
import { computed, ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import type { XfAlertType } from './alert'

defineOptions({ name: 'XfAlert' })

const props = withDefaults(
  defineProps<{
    type?: XfAlertType
    title?: string
    closable?: boolean
    banner?: boolean
  }>(),
  {
    type: 'info',
    closable: false,
  },
)

const emit = defineEmits<{
  close: [event: MouseEvent]
}>()

const ns = useNamespace('alert')
const rootRef = ref<HTMLElement | null>(null)
const visible = ref(true)

const iconName = computed(() => {
  if (props.type === 'success') return 'success'
  if (props.type === 'warning') return 'warning'
  if (props.type === 'danger') return 'error'
  return 'info'
})

function onClose(event: MouseEvent) {
  visible.value = false
  emit('close', event)
}
</script>

<template>
  <div
    v-if="visible"
    ref="rootRef"
    :class="[ns.b(), ns.m(type), ns.is('banner', banner)]"
    role="alert"
  >
    <xf-icon :class="ns.e('icon')" :name="iconName" :size="18" />
    <div :class="ns.e('body')">
      <div v-if="title || $slots.title" :class="ns.e('title')">
        <slot name="title">{{ title }}</slot>
      </div>
      <div v-if="$slots.default" :class="ns.e('content')">
        <slot />
      </div>
    </div>
    <button
      v-if="closable"
      type="button"
      :class="ns.e('close')"
      aria-label="关闭"
      @click="onClose"
    >
      <xf-icon name="close" :size="14" />
    </button>
  </div>
</template>
