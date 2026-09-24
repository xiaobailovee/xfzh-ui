<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, provide, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import {
  formItemKey,
  formKey,
  getByPath,
  normalizeRules,
  runRules,
  setByPath,
  toCssSize,
  type XfFormItemProps,
  type XfFormRule,
  type XfFormTrigger,
  type XfFormValidateStatus,
} from './form'

defineOptions({ name: 'XfFormItem' })

const props = withDefaults(defineProps<XfFormItemProps>(), {
  showMessage: undefined,
})

const ns = useNamespace('form')
const form = inject(formKey, null)
const status = ref<XfFormValidateStatus>('')
const message = ref('')

const rules = computed(() => {
  const own = normalizeRules(props.rules)
  const shared = props.prop ? normalizeRules(form?.rules.value?.[props.prop]) : []
  return [...shared, ...own]
})

const required = computed(() => props.required || rules.value.some((rule) => rule.required))

const labelWidth = computed(() => toCssSize(props.labelWidth) ?? form?.labelWidth.value)
const position = computed(() => props.labelPosition ?? form?.labelPosition.value ?? 'right')
const showMessage = computed(() => props.showMessage ?? form?.showMessage.value ?? true)
const shownError = computed(() => props.error || (showMessage.value ? message.value : ''))
const suffix = computed(() => form?.labelSuffix.value ?? '')

const displayStatus = computed<XfFormValidateStatus>(() => {
  if (props.error) return 'error'
  if (props.validateStatus) return props.validateStatus
  return status.value
})

const statusIcon = computed(() => {
  if (!form?.statusIcon.value || !displayStatus.value) return ''
  if (displayStatus.value === 'success') return 'check'
  if (displayStatus.value === 'error') return 'close'
  return 'loading'
})

const labelStyle = computed(() => {
  if (!labelWidth.value || position.value === 'top') return undefined
  return { width: labelWidth.value, flexBasis: labelWidth.value }
})

async function validate(trigger?: XfFormTrigger) {
  if (props.error) {
    status.value = 'error'
    message.value = props.error
    return props.error
  }
  if (!props.prop) return undefined
  const value = getByPath(form?.model.value, props.prop)
  const matched = rulesFor(trigger)
  if (!matched.length) return message.value || undefined
  status.value = 'validating'
  const error = await runRules(value, matched, form?.model.value ?? {}, trigger)
  status.value = error ? 'error' : form?.statusIcon.value ? 'success' : ''
  message.value = error ?? ''
  return error
}

function rulesFor(trigger?: XfFormTrigger): XfFormRule[] {
  if (!trigger || trigger === 'submit') return rules.value
  return rules.value.filter((rule) => {
    if (!rule.trigger) return true
    const list = Array.isArray(rule.trigger) ? rule.trigger : [rule.trigger]
    return list.includes(trigger)
  })
}

function clear() {
  status.value = ''
  message.value = ''
}

function reset(initial: Record<string, unknown>) {
  if (props.prop && form?.model.value) {
    setByPath(form.model.value, props.prop, getByPath(initial, props.prop))
  }
  clear()
}

function onControl(trigger: 'blur' | 'change') {
  void validate(trigger)
}

onMounted(() => {
  if (props.prop) form?.addField({ prop: props.prop, validate, reset, clear })
})

onBeforeUnmount(() => {
  if (props.prop) form?.removeField(props.prop)
})

watch(
  () => props.error,
  (error) => {
    if (error) {
      status.value = 'error'
      message.value = error
    } else {
      clear()
    }
  },
)

provide(formItemKey, {
  status: computed(() => (displayStatus.value === 'validating' ? '' : displayStatus.value)),
  onControl,
})

const classes = computed(() => [
  ns.e('item'),
  ns.is(position.value, true),
  ns.is('error', displayStatus.value === 'error'),
  ns.is('success', displayStatus.value === 'success'),
  ns.is('validating', displayStatus.value === 'validating'),
  ns.is('required', required.value && !form?.hideRequiredAsterisk.value),
  ns.is('asterisk-right', form?.requireAsteriskPosition.value === 'right'),
  ns.is('inline-message', !!form?.inlineMessage.value),
])
</script>

<template>
  <div :class="classes" :data-prop="prop || undefined">
    <label v-if="label || $slots.label" :class="ns.e('label')" :style="labelStyle">
      <slot name="label">
        {{ label }}<span v-if="suffix" :class="ns.e('suffix')">{{ suffix }}</span>
      </slot>
    </label>
    <div :class="ns.e('content')">
      <div :class="ns.e('main')">
        <div :class="ns.e('control')"><slot /></div>
        <span v-if="statusIcon" :class="ns.e('status')">
          <xf-icon :name="statusIcon" :size="16" :spin="statusIcon === 'loading'" />
        </span>
        <div v-if="shownError && form?.inlineMessage.value" :class="ns.e('error')" role="alert">{{ shownError }}</div>
      </div>
      <div v-if="shownError && !form?.inlineMessage.value" :class="ns.e('error')" role="alert">{{ shownError }}</div>
      <div v-else-if="help" :class="ns.e('help')">{{ help }}</div>
      <div v-if="extra || $slots.extra" :class="ns.e('extra')">
        <slot name="extra">{{ extra }}</slot>
      </div>
    </div>
  </div>
</template>
