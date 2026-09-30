import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import XfSkeleton from './Skeleton.vue'

describe('XfSkeleton', () => {
  it('renders placeholder blocks while loading', () => {
    const wrapper = mount(XfSkeleton, { props: { rows: 3 } })
    const root = wrapper.find('.xf-skeleton')
    expect(root.classes()).toContain('is-animated')
    expect(root.find('.xf-skeleton__avatar').exists()).toBe(false)
    expect(root.find('.xf-skeleton__title').exists()).toBe(true)
    expect(root.findAll('.xf-skeleton__paragraph')).toHaveLength(3)
    expect(root.attributes('aria-busy')).toBe('true')
  })

  it('renders content after loading finishes', async () => {
    const wrapper = mount(XfSkeleton, {
      props: { loading: false },
      slots: { default: '<p>真实内容</p>' },
    })
    expect(wrapper.find('.xf-skeleton').exists()).toBe(false)
    expect(wrapper.text()).toContain('真实内容')
    expect(wrapper.find('.xf-skeleton__content').attributes('aria-busy')).toBe('false')
    await nextTick()
  })

  it('supports avatar and title off', () => {
    const wrapper = mount(XfSkeleton, { props: { avatar: true, title: false, rows: 2 } })
    expect(wrapper.find('.xf-skeleton__avatar').exists()).toBe(true)
    expect(wrapper.find('.xf-skeleton__title').exists()).toBe(false)
    expect(wrapper.findAll('.xf-skeleton__paragraph')).toHaveLength(2)
  })

  it('can disable the wave animation', () => {
    const wrapper = mount(XfSkeleton, { props: { animated: false } })
    expect(wrapper.find('.xf-skeleton').classes()).not.toContain('is-animated')
  })

  it('applies size class', () => {
    const wrapper = mount(XfSkeleton, { props: { size: 'lg' } })
    expect(wrapper.find('.xf-skeleton').classes()).toContain('xf-skeleton--lg')
  })
})
