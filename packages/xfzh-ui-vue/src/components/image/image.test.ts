import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import XfImage from './Image.vue'
import ImageViewer from './ImageViewer.vue'

describe('XfImage', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    document.body.innerHTML = ''
  })

  it('emits load and opens a preview, closing after the leave animation', async () => {
    const wrapper = mount(XfImage, {
      props: { src: '/images/background.png', alt: '店铺', width: 120, height: 80 },
      attachTo: document.body,
    })
    const image = wrapper.get('.xf-image')
    await image.get('img').trigger('load')
    expect(image.classes()).toContain('is-preview')
    await image.trigger('click')
    const viewer = document.body.querySelector('.xf-image-viewer')
    expect(viewer).toBeTruthy()
    expect(viewer?.querySelector('img')?.getAttribute('src')).toBe('/images/background.png')
    expect(wrapper.emitted('show')).toHaveLength(1)
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await nextTick()
    expect(document.body.querySelector('.xf-image-viewer')).toBeTruthy()
    expect(document.body.querySelector('.xf-image-viewer')?.className).toContain('is-leaving')
    await vi.runAllTimers()
    await nextTick()
    expect(document.body.querySelector('.xf-image-viewer')).toBeNull()
    expect(wrapper.emitted('close')).toHaveLength(1)
    wrapper.unmount()
  })

  it('does not preview when preview is off', async () => {
    const wrapper = mount(XfImage, {
      props: { src: '/images/background.png', preview: false },
      attachTo: document.body,
    })
    const image = wrapper.get('.xf-image')
    await image.get('img').trigger('load')
    await image.trigger('click')
    expect(document.body.querySelector('.xf-image-viewer')).toBeNull()
    wrapper.unmount()
  })

  it('switches to the fallback after an error', async () => {
    const wrapper = mount(XfImage, {
      props: { src: '/missing.png', fallback: '/images/background.png' },
    })
    await wrapper.get('img').trigger('error')
    expect(wrapper.get('img').attributes('src')).toBe('/images/background.png')
    expect(wrapper.emitted('error')).toBeUndefined()
    await wrapper.get('img').trigger('error')
    expect(wrapper.emitted('error')).toHaveLength(1)
    expect(wrapper.find('img').exists()).toBe(false)
  })

  it('steps through the preview list', async () => {
    const wrapper = mount(XfImage, {
      props: {
        src: '/images/background.png',
        previewList: ['/images/background.png', '/images/avatar.jpg'],
      },
      attachTo: document.body,
    })
    const image = wrapper.get('.xf-image')
    await image.get('img').trigger('load')
    await image.trigger('click')
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
    await nextTick()
    expect(document.body.querySelector('.xf-image-viewer img')?.getAttribute('src')).toBe('/images/avatar.jpg')
    wrapper.unmount()
  })

  it('keeps a lazy image unloaded until observed', () => {
    const wrapper = mount(XfImage, { props: { src: '/images/background.png', lazy: true } })
    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.find('.xf-image__placeholder').exists()).toBe(true)
  })

  it('zooms, rotates and switches from the toolbar', async () => {
    const wrapper = mount(ImageViewer, {
      props: { list: ['/images/background.png', '/images/avatar.jpg'], index: 0, zIndex: 20 },
      attachTo: document.body,
    })
    await wrapper.get('[aria-label="放大"]').trigger('click')
    expect(wrapper.get('img').attributes('style')).toContain('scale(1.2)')
    await wrapper.get('[aria-label="向右旋转"]').trigger('click')
    expect(wrapper.get('img').attributes('style')).toContain('rotate(90deg)')
    await wrapper.get('[aria-label="下一张"]').trigger('click')
    expect(wrapper.get('img').attributes('src')).toBe('/images/avatar.jpg')
    expect(wrapper.get('img').attributes('style')).toContain('scale(1)')
    wrapper.unmount()
  })

  it('shows the zoom percent and resets the size', async () => {
    const wrapper = mount(ImageViewer, {
      props: { list: ['/images/background.png'], index: 0, zIndex: 20 },
      attachTo: document.body,
    })
    const percent = wrapper.get('.xf-image-viewer__percent')
    expect(percent.text()).toBe('100%')
    await wrapper.get('[aria-label="放大"]').trigger('click')
    expect(percent.text()).toBe('120%')
    await wrapper.get('[aria-label="放大"]').trigger('click')
    expect(percent.text()).toBe('140%')
    await wrapper.get('[aria-label="重置大小"]').trigger('click')
    expect(percent.text()).toBe('100%')
    expect(wrapper.get('img').attributes('style')).toContain('translate(0px, 0px) scale(1)')
    wrapper.unmount()
  })

  it('auto-fits the rotated image to the viewport', async () => {
    const wrapper = mount(ImageViewer, {
      props: { list: ['/images/background.png'], index: 0, zIndex: 20 },
      attachTo: document.body,
    })
    const img = wrapper.get('img').element as HTMLImageElement
    Object.defineProperty(img, 'naturalWidth', { value: 1600 })
    Object.defineProperty(img, 'naturalHeight', { value: 900 })
    await wrapper.get('[aria-label="向右旋转"]').trigger('click')
    expect(wrapper.get('.xf-image-viewer__percent').text()).toBe('75%')
    expect(wrapper.get('img').attributes('style')).toContain('scale(0.75)')
    expect(wrapper.get('img').attributes('style')).toContain('rotate(90deg)')
    await wrapper.get('[aria-label="重置大小"]').trigger('click')
    expect(wrapper.get('.xf-image-viewer__percent').text()).toBe('75%')
    await wrapper.get('[aria-label="向左旋转"]').trigger('click')
    expect(wrapper.get('.xf-image-viewer__percent').text()).toBe('100%')
    wrapper.unmount()
  })

  it('degrades without origin and still emits closed', async () => {
    const wrapper = mount(ImageViewer, {
      props: { list: ['/images/background.png'], index: 0, zIndex: 20, origin: { left: 0, top: 0, width: 0, height: 0 } },
      attachTo: document.body,
    })
    expect(wrapper.emitted('closed')).toBeUndefined()
    await wrapper.setProps({ leaving: true })
    await vi.runAllTimers()
    expect(wrapper.emitted('closed')).toHaveLength(1)
    wrapper.unmount()
  })
})
