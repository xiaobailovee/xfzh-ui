import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import XfQrcode from './Qrcode.vue'
import { fallbackMatrix } from './matrix'

HTMLCanvasElement.prototype.getContext = (() =>
  ({
    setTransform() {},
    fillRect() {},
    beginPath() {},
    arc() {},
    fill() {},
    moveTo() {},
    arcTo() {},
    closePath() {},
  })) as unknown as typeof HTMLCanvasElement.prototype.getContext

describe('qrcode matrix fallback', () => {
  it('always paints finder patterns', () => {
    const matrix = fallbackMatrix('hello', 'M')
    expect(matrix.size).toBe(21)
    expect(matrix.get(0, 0)).toBe(true)
    expect(matrix.get(3, 3)).toBe(true)
  })
})

describe('XfQrcode', () => {
  it('renders a canvas for the value', async () => {
    const wrapper = mount(XfQrcode, { props: { value: 'https://xfzh.ui', size: 128 } })
    await nextTick()
    expect(wrapper.find('canvas').exists()).toBe(true)
  })

  it('shows expired mask and emits refresh', async () => {
    const wrapper = mount(XfQrcode, { props: { value: 'token', status: 'expired' } })
    await nextTick()
    expect(wrapper.find('.xf-qrcode__mask').text()).toContain('已过期')
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('refresh')).toHaveLength(1)
  })

  it('exposes toDataURL', async () => {
    HTMLCanvasElement.prototype.toDataURL = vi.fn(() => 'data:image/png;base64,xx')
    const wrapper = mount(XfQrcode, { props: { value: 'a' } })
    await nextTick()
    expect(wrapper.vm.toDataURL()).toContain('data:image')
  })
})
