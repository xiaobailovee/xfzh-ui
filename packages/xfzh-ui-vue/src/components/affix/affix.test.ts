import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import XfAffix from './Affix.vue'
import { toOffsetPx } from './affix'

describe('affix helpers', () => {
  it('parses offset values', () => {
    expect(toOffsetPx(12)).toBe(12)
    expect(toOffsetPx('24px')).toBe(24)
    expect(toOffsetPx(undefined)).toBeUndefined()
  })
})

describe('XfAffix', () => {
  it('renders slot content', () => {
    const wrapper = mount(XfAffix, { slots: { default: '钉子' } })
    expect(wrapper.text()).toBe('钉子')
    expect(wrapper.classes()).toContain('xf-affix')
  })

  it('does not pin when disabled', async () => {
    const wrapper = mount(XfAffix, { props: { offsetTop: 0, disabled: true }, slots: { default: '内容' } })
    await nextTick()
    expect(wrapper.classes()).not.toContain('is-fixed')
  })
})
