import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfImageCropper from './ImageCropper.vue'
import { clamp, clampOffset, computeSourceRect, coverScale, cropBoxSize, outputSize } from './image-cropper'

describe('image-cropper helpers', () => {
  it('computes cover scale', () => {
    expect(coverScale(1000, 500, 360, 240)).toBe(0.48)
    expect(coverScale(0, 0, 360, 240)).toBe(1)
  })

  it('computes centered crop box by aspect ratio', () => {
    const box = cropBoxSize(400, 300, 1, 0.72)
    expect(box.width).toBe(216)
    expect(box.height).toBe(216)
    expect(box.left).toBe(92)
    expect(box.top).toBe(42)
    const wide = cropBoxSize(400, 300, 16 / 9, 0.72)
    expect(wide.width).toBeGreaterThan(wide.height)
    expect(wide.width).toBeLessThanOrEqual(288)
  })

  it('maps crop box to source pixels', () => {
    const rect = computeSourceRect({
      imageWidth: 1000,
      imageHeight: 500,
      containerWidth: 400,
      containerHeight: 300,
      zoom: 1,
      offsetX: 0,
      offsetY: 0,
      crop: { left: 100, top: 50, width: 200, height: 200 },
    })
    // cover scale = max(400/1000, 300/500) = 0.6, display = 600x300, left offset = -100
    // sx = (100 - (-100)) / 0.6 = 333.33, sw = 200 / 0.6 = 333.33
    expect(rect.x).toBeCloseTo(333.33, 1)
    expect(rect.width).toBeCloseTo(333.33, 1)
    expect(rect.y).toBeCloseTo(50 / 0.6, 1)
  })

  it('clamps offset so the image covers the crop box', () => {
    const fixed = clampOffset(9999, 9999, 1000, 500, 400, 300, 1, { left: 100, top: 50, width: 200, height: 200 })
    expect(fixed.x).toBeLessThanOrEqual(200)
    expect(fixed.y).toBeLessThanOrEqual(50)
  })

  it('computes output size preserving ratio', () => {
    expect(outputSize({ width: 500, height: 250 }, 200, undefined)).toEqual({ width: 200, height: 100 })
    expect(outputSize({ width: 500, height: 250 }, undefined, 100)).toEqual({ width: 200, height: 100 })
    expect(outputSize({ width: 500, height: 250 }, 200, 200)).toEqual({ width: 200, height: 200 })
    expect(outputSize({ width: 500, height: 250 })).toEqual({ width: 500, height: 250 })
    expect(clamp(5, 0, 3)).toBe(3)
  })
})

describe('XfImageCropper', () => {
  it('renders placeholder without src', () => {
    const wrapper = mount(XfImageCropper)
    expect(wrapper.find('.xf-image-cropper__placeholder').text()).toContain('选择一张图片')
    expect(wrapper.find('.xf-image-cropper__image').exists()).toBe(false)
  })

  it('renders image and crop mask when src given', async () => {
    const wrapper = mount(XfImageCropper, { props: { src: 'data:image/png;base64,abc', shape: 'round' } })
    const img = wrapper.find('.xf-image-cropper__image')
    expect(img.exists()).toBe(true)
    await img.trigger('load')
    expect(wrapper.emitted('ready')).toBeTruthy()
    expect(wrapper.emitted('ready')?.[0]?.[0]).toMatchObject({ width: 1, height: 1 })
    expect(wrapper.find('.xf-image-cropper__crop.is-round').exists()).toBe(true)
  })

  it('zoom buttons and reset update zoom via expose', async () => {
    const wrapper = mount(XfImageCropper, { props: { src: 'x.png' } })
    await wrapper.find('.xf-image-cropper__image').trigger('load')
    const vm = wrapper.vm as unknown as { setZoom: (n: number) => void; reset: () => void }
    vm.setZoom(2)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.xf-image-cropper__zoom-value').text()).toBe('2.00×')
    vm.reset()
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.xf-image-cropper__zoom-value').text()).toBe('1.00×')
  })
})
