import { computed, inject } from 'vue'
import { useConfig, type XfSize } from '../../composables/useConfig'
import { formItemKey, formKey, type XfFieldStatus } from './form'

export function useFormControl(props: { disabled?: boolean; size?: XfSize; status?: XfFieldStatus }) {
  const config = useConfig()
  const form = inject(formKey, null)
  const item = inject(formItemKey, null)
  const disabled = computed(() => !!props.disabled || !!form?.disabled.value)
  const size = computed(() => props.size ?? form?.size.value ?? config.value.size)
  const status = computed(() => props.status || (item?.status.value === 'error' ? 'error' : item?.status.value === 'success' ? 'success' : ''))

  function notify(trigger: 'blur' | 'change') {
    item?.onControl(trigger)
  }

  return { disabled, size, status, notify }
}
