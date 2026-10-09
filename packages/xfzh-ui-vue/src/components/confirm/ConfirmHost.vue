<script setup lang="ts">
import { computed } from 'vue'
import { useLocale } from '../locale'
import XfModal from '../modal/Modal.vue'
import { iconOf, type XfConfirmOptions } from './confirm'

defineOptions({ name: 'XfConfirmHost' })

const props = defineProps<{
  modelValue: boolean
  options: XfConfirmOptions
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  ok: []
  cancel: []
  close: []
}>()

const { t } = useLocale()
const title = computed(() => props.options.title ?? (props.options.showCancel === false ? t('confirm.alertTitle') : t('confirm.title')))
const okText = computed(() => props.options.okText ?? t('modal.ok'))
const cancelText = computed(() => props.options.cancelText ?? t('modal.cancel'))
</script>

<template>
  <xf-modal
    :model-value="modelValue"
    :title="title"
    :icon="iconOf(options.type)"
    :ok-text="okText"
    :cancel-text="cancelText"
    :ok-type="options.okType ?? (options.type === 'danger' ? 'danger' : 'primary')"
    :show-cancel="options.showCancel !== false"
    :closable="options.closable !== false"
    size="sm"
    footer
    align="center"
    @update:model-value="emit('update:modelValue', $event)"
    @ok="emit('ok')"
    @cancel="emit('cancel')"
    @close="emit('close')"
  >
    <p class="xf-confirm__content">{{ options.content }}</p>
  </xf-modal>
</template>
