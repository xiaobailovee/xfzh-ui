import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'
import XfContent from './Content.vue'
import XfFooter from './Footer.vue'
import XfHeader from './Header.vue'
import XfLayout from './Layout.vue'
import XfSider from './Sider.vue'
import { sizeToNumber, toCssSize } from './layout'

describe('layout helpers', () => {
  it('normalizes css sizes', () => {
    expect(toCssSize(56)).toBe('56px')
    expect(toCssSize('24%')).toBe('24%')
    expect(sizeToNumber('64px')).toBe(64)
  })
})

describe('XfLayout', () => {
  it('becomes vertical when it contains a header', () => {
    const Comp = defineComponent({
      setup() {
        return () =>
          h(XfLayout, {}, () => [h(XfHeader, () => '页头'), h(XfContent, () => '内容')])
      },
    })
    expect(mount(Comp).get('.xf-layout').classes()).toContain('is-vertical')
  })

  it('keeps a sider row layout', () => {
    const Comp = defineComponent({
      setup() {
        return () =>
          h(XfLayout, {}, () => [h(XfSider, () => '侧栏'), h(XfContent, () => '内容')])
      },
    })
    const row = mount(Comp).get('.xf-layout')
    expect(row.classes()).toContain('is-has-sider')
    expect(row.classes()).not.toContain('is-vertical')
  })

  it('can force direction', () => {
    const wrapper = mount(XfLayout, { props: { direction: 'horizontal', fill: true } })
    expect(wrapper.classes()).not.toContain('is-vertical')
    expect(wrapper.classes()).toContain('is-fill')
  })

  it('can declare a sider without a sider child', () => {
    const wrapper = mount(XfLayout, { props: { hasSider: true } })
    expect(wrapper.classes()).toContain('is-has-sider')
    expect(wrapper.classes()).not.toContain('is-vertical')
  })
})

describe('XfHeader / XfFooter / XfContent', () => {
  it('applies height and sticky header', () => {
    const wrapper = mount(XfHeader, { props: { height: 48, sticky: true } })
    expect(wrapper.classes()).toContain('is-sticky')
    expect(wrapper.attributes('style')).toContain('--xf-layout-header-height: 48px')
  })

  it('applies content padding', () => {
    const wrapper = mount(XfContent, { props: { padding: 24 } })
    expect(wrapper.attributes('style')).toContain('--xf-layout-content-padding: 24px')
  })

  it('renders footer as footer tag', () => {
    expect(mount(XfFooter).element.tagName.toLowerCase()).toBe('footer')
  })
})

describe('XfSider', () => {
  it('collapses to the collapsed width', async () => {
    const wrapper = mount(XfSider, { props: { collapsible: true, width: 220, collapsedWidth: 64 } })
    expect(wrapper.attributes('style')).toContain('--xf-sider-width: 220px')
    await wrapper.get('.xf-sider__trigger').trigger('click')
    expect(wrapper.emitted('update:collapsed')?.[0]).toEqual([true])
    expect(wrapper.classes()).toContain('is-collapsed')
    expect(wrapper.attributes('style')).toContain('--xf-sider-width: 64px')
  })

  it('hides the bar trigger when showTrigger is false', () => {
    const wrapper = mount(XfSider, { props: { collapsible: true, showTrigger: false } })
    expect(wrapper.find('.xf-sider__trigger').exists()).toBe(false)
  })

  it('places a right sider at the end', () => {
    const wrapper = mount(XfSider, { props: { placement: 'end' } })
    expect(wrapper.classes()).toContain('is-end')
  })

  it('renders overlay and dark themes', () => {
    const wrapper = mount(XfSider, { props: { overlay: true, theme: 'dark' } })
    expect(wrapper.classes()).toContain('is-overlay')
    expect(wrapper.classes()).toContain('is-dark')
  })

  it('starts collapsed when defaultCollapsed is set', () => {
    const wrapper = mount(XfSider, { props: { defaultCollapsed: true, collapsedWidth: 64 } })
    expect(wrapper.classes()).toContain('is-collapsed')
    expect(wrapper.attributes('style')).toContain('--xf-sider-width: 64px')
  })

  it('shows a zero-width trigger after collapsing to 0', async () => {
    const wrapper = mount(XfSider, { props: { collapsible: true, collapsedWidth: 0 } })
    await wrapper.get('.xf-sider__trigger').trigger('click')
    expect(wrapper.classes()).toContain('is-zero')
    expect(wrapper.find('.xf-sider__zero-trigger').exists()).toBe(true)
  })

  it('renders as aside by default', () => {
    expect(mount(XfSider).element.tagName.toLowerCase()).toBe('aside')
  })
})
