<script setup lang="ts">
import { computed, nextTick, onMounted, provide, reactive, ref, watch } from 'vue'
import { useConfig } from '../../composables/useConfig'
import { useNamespace } from '../../composables/useNamespace'
import {
  formKey,
  snapshot,
  toCssSize,
  type FormField,
  type XfFormProps,
  type XfFormTrigger,
} from './form'

defineOptions({ name: 'XfForm' })

const props = withDefaults(defineProps<XfFormProps>(), {
  labelPosition: 'right',
  showMessage: true,
  requireAsteriskPosition: 'left',
  labelSuffix: '',
  validateOnRuleChange: true,
})

const emit = defineEmits<{
  submit: [model: Record<string, unknown> | undefined]
  validate: [prop: string, valid: boolean, message?: string]
}>()

const ns = useNamespace('form')
const config = useConfig()
const rootRef = ref<HTMLFormElement | null>(null)
const fields = reactive<FormField[]>([])
const initial = ref<Record<string, unknown>>({})

const size = computed(() => props.size ?? config.value.size)
const labelWidth = computed(() => toCssSize(props.labelWidth))

function addField(field: FormField) {
  const index = fields.findIndex((item) => item.prop === field.prop)
  if (index >= 0) fields.splice(index, 1, field)
  else fields.push(field)
}

function removeField(prop: string) {
  const index = fields.findIndex((item) => item.prop === prop)
  if (index >= 0) fields.splice(index, 1)
}

function scrollToField(prop: string) {
  const node = rootRef.value?.querySelector(`[data-prop="${CSS.escape(prop)}"]`)
  if (node && 'scrollIntoView' in node) {
    node.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
}

async function validateField(prop: string, trigger?: XfFormTrigger) {
  const field = fields.find((item) => item.prop === prop)
  if (!field) return undefined
  const message = await field.validate(trigger ?? 'submit')
  emit('validate', prop, !message, message)
  return message
}

async function validate() {
  const errors: Record<string, string> = {}
  for (const field of fields) {
    const message = await field.validate('submit')
    emit('validate', field.prop, !message, message)
    if (message) errors[field.prop] = message
  }
  if (Object.keys(errors).length) {
    if (props.scrollToError) {
      await nextTick()
      const first = Object.keys(errors)[0]
      if (first) scrollToField(first)
    }
    return Promise.reject(errors)
  }
  return true
}

function resetFields() {
  for (const field of fields) field.reset(initial.value)
}

function clearValidate(prop?: string | string[]) {
  const names = prop === undefined ? fields.map((item) => item.prop) : Array.isArray(prop) ? prop : [prop]
  for (const field of fields) {
    if (names.includes(field.prop)) field.clear()
  }
}

function onSubmit(event: Event) {
  event.preventDefault()
  emit('submit', props.model)
}

onMounted(() => {
  initial.value = (snapshot(props.model) as Record<string, unknown>) ?? {}
})

watch(
  () => props.rules,
  () => {
    if (!props.validateOnRuleChange) return
    void validate().catch(() => undefined)
  },
  { deep: true },
)

provide(formKey, {
  model: computed(() => props.model),
  rules: computed(() => props.rules),
  disabled: computed(() => !!props.disabled),
  size: computed(() => props.size),
  labelWidth,
  labelPosition: computed(() => props.labelPosition),
  showMessage: computed(() => props.showMessage),
  hideRequiredAsterisk: computed(() => !!props.hideRequiredAsterisk),
  requireAsteriskPosition: computed(() => props.requireAsteriskPosition),
  labelSuffix: computed(() => props.labelSuffix),
  statusIcon: computed(() => !!props.statusIcon),
  inlineMessage: computed(() => !!props.inlineMessage),
  addField,
  removeField,
})

defineExpose({ validate, validateField, resetFields, clearValidate, scrollToField })

const classes = computed(() => [
  ns.b(),
  ns.m(props.labelPosition),
  ns.m(size.value),
  ns.is('inline', props.inline),
])
</script>

<template>
  <form ref="rootRef" :class="classes" @submit="onSubmit">
    <slot />
  </form>
</template>
