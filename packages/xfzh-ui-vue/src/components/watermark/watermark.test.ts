import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import XfWatermark from './Watermark.vue'
import { normalizeContent, tileMetrics } from './watermark'

describe('watermark helpers', () => {
  it('normalizes content lines', () => {
    expect(normalizeContent('溪浮札痕')).toEqual(['溪浮札痕'])
    expect(normalizeContent(['内部资料', ''])).toEqual(['内部资料'])
  })

  it('computes a tile larger than the text box', () => {
    const tile = tileMetrics({ width: 80, height: 32, rotate: -22, gap: [40, 40] })
    expect(tile.canvasW).toBeGreaterThan(80)
    expect(tile.canvasH).toBeGreaterThan(32)
    const tight = tileMetrics({ width: 80, height: 18, rotate: -22, gap: [24, 24] })
    expect(tight.canvasW).toBeLessThan(160)
    expect(tight.canvasH).toBeLessThan(120)
  })
})

describe('XfWatermark', () => {
  it('renders slotted content and a mark layer', async () => {
    HTMLCanvasElement.prototype.getContext = (() =>
      ({
        font: '',
        measureText: () => ({ width: 48 }),
        clearRect() {},
        translate() {},
        rotate() {},
        fillText() {},
        scale() {},
        drawImage() {},
      })) as unknown as typeof HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.toDataURL = () => 'data:image/png;base64,xx'
    const wrapper = mount(XfWatermark, {
      props: { content: '内部资料' },
      slots: { default: '<p>页面内容</p>' },
      attachTo: document.body,
    })
    await nextTick()
    expect(wrapper.text()).toContain('页面内容')
    expect(wrapper.find('.xf-watermark__mark').exists()).toBe(true)
    wrapper.unmount()
  })
})
