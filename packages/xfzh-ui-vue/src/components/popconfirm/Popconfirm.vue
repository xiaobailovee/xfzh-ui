<script setup lang="ts">
import { useNamespace } from '../../composables/useNamespace'
import XfButton from '../button/Button.vue'
import XfIcon from '../icon/Icon.vue'
import XfPopover from '../popover/Popover.vue'

defineOptions({ name: 'XfPopconfirm' })

const props = withDefaults(
  defineProps<{
    title?: string
    confirmText?: string
    cancelText?: string
    confirmType?: 'primary' | 'danger'
    placement?: 'top' | 'bottom' | 'left' | 'right'
    disabled?: boolean
  }>(),
  {
    title: '确认执行该操作吗',
    confirmText: '确认',
    cancelText: '取消',
    confirmType: 'danger',
    placement: 'top',
  },
)

const emit = defineEmits<{
  confirm: []
  cancel: []
}>()

const ns = useNamespace('popconfirm')

function onConfirm(close: () => void) {
  close()
  emit('confirm')
}

function onCancel(close: () => void) {
  close()
  emit('cancel')
}
</script>

<template>
  <xf-popover :placement="placement" :disabled="disabled" trigger="click" :width="232">
    <slot />
    <template #content="{ close }">
      <div :class="ns.b()">
        <div :class="ns.e('title')">
          <xf-icon name="circle-alert" :size="16" />
          <span>{{ title }}</span>
        </div>
        <div :class="ns.e('actions')">
          <xf-button size="sm" plain @click="onCancel(close)">{{ cancelText }}</xf-button>
          <xf-button size="sm" :type="confirmType" @click="onConfirm(close)">{{ confirmText }}</xf-button>
        </div>
      </div>
    </template>
  </xf-popover>
</template>
