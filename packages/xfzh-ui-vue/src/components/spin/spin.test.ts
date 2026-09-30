import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfSpin from './Spin.vue'

const Host = {
  components: { XfSpin },
  props: ['spinProps'],
  template: `
    <xf-spin v-bind="spinProps">
      <div class="inner">正文内容</div>
    </xf-spin>
  `,
}

describe('XfSpin', () => {
  it('covers wrapped content while loading and reveals it after', async () => {
    const wrapper = mount(Host, { props: { spinProps: { text: '加载中' } } })
    expect(wrapper.find('.xf-spin__mask').exists()).toBe(true)
    expect(wrapper.find('.xf-spin__text')?.text()).toBe('加载中')
    expect(wrapper.find('.xf-spin__content').classes()).toContain('is-masked')

    await wrapper.setProps({ spinProps: { loading: false } })
    expect(wrapper.find('.xf-spin__mask').exists()).toBe(false)
    expect(wrapper.find('.xf-spin__content').classes()).not.toContain('is-masked')
    expect(wrapper.find('.inner')?.text()).toContain('正文内容')
  })

  it('renders a standalone spinner without slot content', () => {
    const wrapper = mount(XfSpin, { props: { text: '稍候' } })
    expect(wrapper.find('.xf-spin__mask').classes()).toContain('is-standalone')
    expect(wrapper.find('.xf-spin__content').exists()).toBe(false)
  })

  it('renders nothing when not loading without slot', () => {
    const wrapper = mount(XfSpin, { props: { loading: false } })
    expect(wrapper.find('.xf-spin__mask').exists()).toBe(false)
    expect(wrapper.find('.xf-spin').exists()).toBe(false)
  })

  it('renders nothing when fullscreen spin stops loading', () => {
    const wrapper = mount(XfSpin, { props: { fullscreen: true, loading: false } })
    expect(wrapper.find('.xf-spin').exists()).toBe(false)
  })

  it('supports fullscreen and sizes', () => {
    const wrapper = mount(XfSpin, { props: { fullscreen: true, size: 'lg' } })
    expect(wrapper.find('.xf-spin').classes()).toContain('is-fullscreen')
    expect(wrapper.find('.xf-spin').classes()).toContain('xf-spin--lg')
  })
})
