import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfOtpInput from './OtpInput.vue'
import { normalizeOtp, splitOtp } from './otp-input'

describe('otp helpers', () => {
  it('clips and splits values', () => {
    expect(normalizeOtp('123456789', 6)).toBe('123456')
    expect(splitOtp('12', 4)).toEqual(['1', '2', '', ''])
  })
})

describe('XfOtpInput', () => {
  it('renders the given length of cells', () => {
    const wrapper = mount(XfOtpInput, { props: { length: 4, modelValue: '12' } })
    expect(wrapper.findAll('input')).toHaveLength(4)
    expect((wrapper.findAll('input')[0].element as HTMLInputElement).value).toBe('1')
  })

  it('fills from paste and emits finish', async () => {
    const wrapper = mount(XfOtpInput, { props: { length: 4, modelValue: '' } })
    const first = wrapper.findAll('input')[0]
    await first.trigger('paste', { clipboardData: { getData: () => '9876' } })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['9876'])
    expect(wrapper.emitted('finish')?.[0]).toEqual(['9876'])
  })
})
