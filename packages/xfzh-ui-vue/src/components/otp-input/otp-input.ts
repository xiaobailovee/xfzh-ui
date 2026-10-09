import type { XfSize } from '../../composables/useConfig'

export type XfOtpInputType = 'text' | 'password'

export interface XfOtpInputProps {
  modelValue?: string
  length?: number
  size?: XfSize
  disabled?: boolean
  readonly?: boolean
  mask?: boolean
  gap?: number
  formatter?: (value: string) => string
}

export function normalizeOtp(value: string | undefined, length: number, formatter?: (value: string) => string) {
  const raw = formatter ? formatter(String(value ?? '')) : String(value ?? '').replace(/\s+/g, '')
  return raw.slice(0, Math.max(1, length))
}

export function splitOtp(value: string, length: number) {
  return Array.from({ length }, (_, index) => value[index] ?? '')
}
