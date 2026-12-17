import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfInfiniteScroll from './InfiniteScroll.vue'
import { isNearBottom } from './infinite-scroll'

describe('infinite-scroll helpers', () => {
  it('detects near-bottom state', () => {
    expect(isNearBottom({ scrollTop: 950, clientHeight: 300, scrollHeight: 1300 }, 80)).toBe(true)
    expect(isNearBottom({ scrollTop: 100, clientHeight: 300, scrollHeight: 1300 }, 80)).toBe(false)
    // content shorter than viewport should not auto-trigger
    expect(isNearBottom({ scrollTop: 0, clientHeight: 300, scrollHeight: 200 }, 80)).toBe(false)
  })
})

describe('XfInfiniteScroll', () => {
  it('shows loading, finished and error states', () => {
    const loading = mount(XfInfiniteScroll, { props: { loading: true } })
    expect(loading.find('.xf-infinite-scroll__text').text()).toContain('加载中')

    const finished = mount(XfInfiniteScroll, { props: { finished: true } })
    expect(finished.find('.xf-infinite-scroll__text').text()).toContain('没有更多了')

    const error = mount(XfInfiniteScroll, { props: { error: '网络错误' } })
    expect(error.find('.xf-infinite-scroll__retry').text()).toContain('网络错误')
  })

  it('emits retry and load-more when retry clicked', async () => {
    const wrapper = mount(XfInfiniteScroll, { props: { error: 'boom' } })
    await wrapper.find('.xf-infinite-scroll__retry').trigger('click')
    expect(wrapper.emitted('retry')).toBeTruthy()
    expect(wrapper.emitted('load-more')).toBeTruthy()
  })

  it('emits load-more on scroll near bottom', async () => {
    const wrapper = mount(XfInfiniteScroll, { props: { height: 200 } })
    const el = wrapper.find('.xf-infinite-scroll').element as HTMLElement
    Object.defineProperty(el, 'scrollHeight', { value: 1000, configurable: true })
    Object.defineProperty(el, 'clientHeight', { value: 200, configurable: true })
    el.scrollTop = 750
    await wrapper.find('.xf-infinite-scroll').trigger('scroll')
    expect(wrapper.emitted('load-more')).toBeTruthy()
  })

  it('does not emit while loading or finished', async () => {
    const wrapper = mount(XfInfiniteScroll, { props: { height: 200, loading: true } })
    const el = wrapper.find('.xf-infinite-scroll').element as HTMLElement
    Object.defineProperty(el, 'scrollHeight', { value: 1000, configurable: true })
    Object.defineProperty(el, 'clientHeight', { value: 200, configurable: true })
    el.scrollTop = 750
    await wrapper.find('.xf-infinite-scroll').trigger('scroll')
    expect(wrapper.emitted('load-more')).toBeFalsy()
  })
})
