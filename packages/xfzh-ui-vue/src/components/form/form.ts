import type { ComputedRef, InjectionKey } from 'vue'
import type { XfSize } from '../../composables/useConfig'

export type XfFormLabelPosition = 'left' | 'right' | 'top'
export type XfFormTrigger = 'blur' | 'change' | 'submit'
export type XfFormValidateStatus = '' | 'success' | 'error' | 'validating'
export type XfFieldStatus = '' | 'error' | 'success'
export type XfAsteriskPosition = 'left' | 'right'

export interface XfFormRule {
  required?: boolean
  message?: string
  trigger?: XfFormTrigger | XfFormTrigger[]
  type?: 'string' | 'number' | 'email' | 'url' | 'array'
  min?: number
  max?: number
  len?: number
  pattern?: RegExp
  validator?: (
    value: unknown,
    model: Record<string, unknown>,
  ) => boolean | string | Promise<boolean | string>
}

export interface XfFormProps {
  model?: Record<string, unknown>
  rules?: Record<string, XfFormRule | XfFormRule[]>
  labelWidth?: string | number
  labelPosition?: XfFormLabelPosition
  inline?: boolean
  disabled?: boolean
  size?: XfSize
  showMessage?: boolean
  hideRequiredAsterisk?: boolean
  requireAsteriskPosition?: XfAsteriskPosition
  labelSuffix?: string
  statusIcon?: boolean
  inlineMessage?: boolean
  scrollToError?: boolean
  validateOnRuleChange?: boolean
}

export interface XfFormItemProps {
  label?: string
  prop?: string
  required?: boolean
  rules?: XfFormRule | XfFormRule[]
  help?: string
  extra?: string
  error?: string
  labelWidth?: string | number
  labelPosition?: XfFormLabelPosition
  validateStatus?: XfFormValidateStatus
  showMessage?: boolean
}

export interface FormField {
  prop: string
  validate: (trigger?: XfFormTrigger) => Promise<string | undefined>
  reset: (initial: Record<string, unknown>) => void
  clear: () => void
}

export interface FormContext {
  model: ComputedRef<Record<string, unknown> | undefined>
  rules: ComputedRef<Record<string, XfFormRule | XfFormRule[]> | undefined>
  disabled: ComputedRef<boolean>
  size: ComputedRef<XfSize | undefined>
  labelWidth: ComputedRef<string | undefined>
  labelPosition: ComputedRef<XfFormLabelPosition>
  showMessage: ComputedRef<boolean>
  hideRequiredAsterisk: ComputedRef<boolean>
  requireAsteriskPosition: ComputedRef<XfAsteriskPosition>
  labelSuffix: ComputedRef<string>
  statusIcon: ComputedRef<boolean>
  inlineMessage: ComputedRef<boolean>
  addField: (field: FormField) => void
  removeField: (prop: string) => void
}

export interface FormItemContext {
  status: ComputedRef<XfFormValidateStatus>
  onControl: (trigger: 'blur' | 'change') => void
}

export const formKey: InjectionKey<FormContext> = Symbol('xf-form')
export const formItemKey: InjectionKey<FormItemContext> = Symbol('xf-form-item')

export function toCssSize(value?: string | number) {
  if (value === undefined || value === '') return undefined
  return typeof value === 'number' ? `${value}px` : value
}

export function getByPath(model: Record<string, unknown> | undefined, path?: string) {
  if (!model || !path) return undefined
  return path.split('.').reduce<unknown>((acc, key) => {
    if (acc && typeof acc === 'object') return (acc as Record<string, unknown>)[key]
    return undefined
  }, model)
}

export function setByPath(model: Record<string, unknown>, path: string, value: unknown) {
  const keys = path.split('.')
  let cursor: Record<string, unknown> = model
  for (let i = 0; i < keys.length - 1; i += 1) {
    const key = keys[i]!
    const next = cursor[key]
    if (!next || typeof next !== 'object') cursor[key] = {}
    cursor = cursor[key] as Record<string, unknown>
  }
  cursor[keys[keys.length - 1]!] = value
}

export function snapshot(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(snapshot)
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {}
    for (const [key, item] of Object.entries(value as Record<string, unknown>)) out[key] = snapshot(item)
    return out
  }
  return value
}

export function isEmpty(value: unknown) {
  return value === undefined || value === null || value === '' || (Array.isArray(value) && value.length === 0)
}

function ruleTriggers(rule: XfFormRule) {
  if (!rule.trigger) return null
  return Array.isArray(rule.trigger) ? rule.trigger : [rule.trigger]
}

function defaultMessage(rule: XfFormRule, fallback: string) {
  return rule.message || fallback
}

async function runRule(value: unknown, rule: XfFormRule, model: Record<string, unknown>) {
  if (rule.required && isEmpty(value)) return defaultMessage(rule, '此项为必填')
  if (isEmpty(value)) return undefined

  if (rule.type === 'email' && (typeof value !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) {
    return defaultMessage(rule, '请输入有效的邮箱')
  }
  if (rule.type === 'url' && (typeof value !== 'string' || !/^https?:\/\/\S+$/.test(value))) {
    return defaultMessage(rule, '请输入有效的链接')
  }
  if (rule.type === 'number' && typeof value !== 'number') return defaultMessage(rule, '请输入数字')
  if (rule.type === 'array' && !Array.isArray(value)) return defaultMessage(rule, '请选择')
  if (rule.type === 'string' && typeof value !== 'string') return defaultMessage(rule, '请输入文本')

  const length = typeof value === 'string' || Array.isArray(value) ? value.length : undefined
  if (rule.len !== undefined && length !== undefined && length !== rule.len) {
    return defaultMessage(rule, `长度需要为 ${rule.len}`)
  }
  if (typeof value === 'number') {
    if (rule.min !== undefined && value < rule.min) return defaultMessage(rule, `不能小于 ${rule.min}`)
    if (rule.max !== undefined && value > rule.max) return defaultMessage(rule, `不能大于 ${rule.max}`)
  } else if (length !== undefined) {
    if (rule.min !== undefined && length < rule.min) return defaultMessage(rule, `不能少于 ${rule.min}`)
    if (rule.max !== undefined && length > rule.max) return defaultMessage(rule, `不能多于 ${rule.max}`)
  }
  if (rule.pattern && typeof value === 'string' && !rule.pattern.test(value)) {
    return defaultMessage(rule, '格式不正确')
  }
  if (rule.validator) {
    const result = await rule.validator(value, model)
    if (result === false) return defaultMessage(rule, '校验未通过')
    if (typeof result === 'string' && result) return result
  }
  return undefined
}

export async function runRules(
  value: unknown,
  rules: XfFormRule[],
  model: Record<string, unknown>,
  trigger?: XfFormTrigger,
) {
  for (const rule of rules) {
    const triggers = ruleTriggers(rule)
    if (trigger && trigger !== 'submit' && triggers && !triggers.includes(trigger)) continue
    const message = await runRule(value, rule, model)
    if (message) return message
  }
  return undefined
}

export function normalizeRules(rules?: XfFormRule | XfFormRule[]) {
  if (!rules) return []
  return Array.isArray(rules) ? rules : [rules]
}
