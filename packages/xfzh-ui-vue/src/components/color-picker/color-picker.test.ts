import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, describe, expect, it } from 'vitest'
import XfColorPicker from './ColorPicker.vue'
import { formatColor, hsvToRgb, parseColor, rgbToHsv } from './color'

describe('color conversion helpers', () => {
  it('parses #rgb, #rrggbb and #rrggbbaa', () => {
    expect(parseColor('#fff')).toEqual({ r: 255, g: 255, b: 255, a: 1 })
    expect(parseColor('#2e8ba8')).toEqual({ r: 46, g: 139, b: 168, a: 1 })
    expect(parseColor('2e8ba8')).toEqual({ r: 46, g: 139, b: 168, a: 1 })
    const withAlpha = parseColor('#2e8ba880')
    expect(withAlpha.a).toBeCloseTo(128 / 255, 2)
  })

  it('falls back to the theme blue for junk', () => {
    for (const bad of ['', 'not-a-color', '#12', null, undefined]) {
      expect(parseColor(bad as string)).toEqual({ r: 46, g: 139, b: 168, a: 1 })
    }
  })

  it('round-trips a colour through HSV', () => {
    const rgb = { r: 203, g: 87, b: 83, a: 1 }
    const back = hsvToRgb(rgbToHsv(rgb))
    expect([back.r, back.g, back.b, back.a]).toEqual([203, 87, 83, 1])
  })

  it('handles grey, black and white without dividing by zero', () => {
    expect(rgbToHsv({ r: 0, g: 0, b: 0, a: 1 })).toMatchObject({ s: 0, v: 0 })
    expect(rgbToHsv({ r: 255, g: 255, b: 255, a: 1 })).toMatchObject({ s: 0, v: 1 })
    const grey = rgbToHsv({ r: 128, g: 128, b: 128, a: 1 })
    expect(grey.s).toBe(0)
  })

  it('formats back to hex, with alpha when asked', () => {
    expect(formatColor({ r: 46, g: 139, b: 168, a: 1 }, false)).toBe('#2e8ba8')
    expect(formatColor({ r: 46, g: 139, b: 168, a: 1 }, true)).toMatch(/^#2e8ba8[0-9a-f]{2}$/)
  })

  it('clamps and rounds out-of-range channels', () => {
    expect(formatColor({ r: 300, g: -20, b: 12.6, a: 1 }, false)).toBe('#ff000d')
  })
})

const mountPicker = (props: Record<string, unknown> = {}) =>
  mount(XfColorPicker, { props, attachTo: document.body })

const panel = () => document.body.querySelector('.xf-color-picker__panel') as HTMLElement | null

describe('XfColorPicker', () => {
  afterEach(() => {
    // Only after every component is unmounted: wiping the body under a live teleport
    // leaves Vue patching into a detached container.
    document.body.innerHTML = ''
  })

  it('shows the current colour on the trigger', () => {
    const wrapper = mountPicker({ modelValue: '#cb5753' })
    expect(wrapper.get('.xf-color-picker__text').text()).toBe('#cb5753')
    expect(wrapper.get('.xf-color-picker__swatch').attributes('style')).toContain('rgb(203, 87, 83)')
  })

  it('opens and closes on the trigger', async () => {
    const wrapper = mountPicker()
    const trigger = wrapper.get('.xf-color-picker__trigger')
    await trigger.trigger('click')
    await nextTick()
    expect(panel()).not.toBeNull()
    await trigger.trigger('click')
    await nextTick()
    expect(panel()).toBeNull()
  })

  it('renders the preset swatches', async () => {
    const wrapper = mountPicker({ presets: ['#000000', '#ffffff'] })
    await wrapper.get('.xf-color-picker__trigger').trigger('click')
    await nextTick()
    expect(panel()!.querySelectorAll('.xf-color-picker__preset')).toHaveLength(2)
    expect(panel()!.querySelectorAll('.xf-color-picker__preset')[0].getAttribute('aria-label')).toBe('#000000')
  })

  it('applies a preset and closes', async () => {
    const wrapper = mountPicker()
    await wrapper.get('.xf-color-picker__trigger').trigger('click')
    await nextTick()
    ;(panel()!.querySelectorAll('.xf-color-picker__preset')[5] as HTMLElement).click()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['#ffffff'])
    expect(panel()).toBeNull()
  })

  it('applies a typed hex value', async () => {
    const wrapper = mountPicker()
    await wrapper.get('.xf-color-picker__trigger').trigger('click')
    await nextTick()
    const input = panel()!.querySelector('.xf-color-picker__hex') as HTMLInputElement
    input.value = '#488b67'
    input.dispatchEvent(new Event('change'))
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['#488b67'])
  })

  it('ignores junk in the hex field', async () => {
    const wrapper = mountPicker({ modelValue: '#488b67' })
    await wrapper.get('.xf-color-picker__trigger').trigger('click')
    await nextTick()
    const input = panel()!.querySelector('.xf-color-picker__hex') as HTMLInputElement
    input.value = 'zzz'
    input.dispatchEvent(new Event('change'))
    await nextTick()
    // parseColor falls back to the theme blue, which is a valid colour — never a crash.
    const emitted = wrapper.emitted('update:modelValue')?.[0]?.[0] as string
    expect(emitted).toMatch(/^#[0-9a-f]{6}$/)
  })

  it('shows the alpha slider only when asked', async () => {
    const plain = mountPicker()
    await plain.get('.xf-color-picker__trigger').trigger('click')
    await nextTick()
    expect(panel()!.querySelector('.xf-color-picker__alpha')).toBeNull()
    plain.unmount()

    const withAlpha = mountPicker({ showAlpha: true })
    await withAlpha.get('.xf-color-picker__trigger').trigger('click')
    await nextTick()
    expect(document.body.querySelectorAll('.xf-color-picker__alpha')).toHaveLength(1)
    withAlpha.unmount()
  })

  it('keeps the knob and the trigger in step with the value', async () => {
    // The hue/sv drag handlers need pointer capture, which jsdom lacks; what they feed
    // into is `commit`, and that shows up as the knob position and the trigger text.
    const wrapper = mountPicker({ modelValue: '#ff0000' })
    await wrapper.get('.xf-color-picker__trigger').trigger('click')
    await nextTick()
    const knobs = panel()!.querySelectorAll('.xf-color-picker__knob')
    expect(knobs.length).toBeGreaterThanOrEqual(2)
    // Pure red: the hue knob sits at 0%, the sv knob at the top-right.
    expect(knobs[1].getAttribute('style')).toContain('left: 0%')
    expect(wrapper.get('.xf-color-picker__text').text()).toBe('#ff0000')

    await wrapper.setProps({ modelValue: '#00ff00' })
    await nextTick()
    expect(wrapper.get('.xf-color-picker__text').text()).toBe('#00ff00')
    expect(panel()!.querySelectorAll('.xf-color-picker__knob')[1].getAttribute('style')).toContain('left: 33.3333')
    wrapper.unmount()
  })

  it('does not open when disabled', async () => {
    const wrapper = mountPicker({ disabled: true })
    await wrapper.get('.xf-color-picker__trigger').trigger('click')
    await nextTick()
    expect(panel()).toBeNull()
    expect(wrapper.get('.xf-color-picker__trigger').attributes('disabled')).toBeDefined()
  })

  it('follows an outside change of the model value', async () => {
    const wrapper = mountPicker({ modelValue: '#cb5753' })
    await wrapper.setProps({ modelValue: '#2e8ba8' })
    await nextTick()
    expect(wrapper.get('.xf-color-picker__text').text()).toBe('#2e8ba8')
  })

  it('marks status and size modifiers', () => {
    const wrapper = mountPicker({ status: 'error', size: 'small' })
    expect(wrapper.classes()).toContain('is-error')
    expect(wrapper.classes()).toContain('xf-color-picker--small')
  })

  it('labels the trigger for screen readers', () => {
    expect(mountPicker().get('.xf-color-picker__trigger').attributes('aria-label')).toBe('选择颜色')
  })
})
