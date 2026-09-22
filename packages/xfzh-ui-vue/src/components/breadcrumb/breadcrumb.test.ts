import { h, nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfBreadcrumb from './Breadcrumb.vue'
import XfBreadcrumbItem from './BreadcrumbItem.vue'
import type { XfBreadcrumbItemData } from './breadcrumb'

const items: XfBreadcrumbItemData[] = [
  { key: 'home', label: '首页', href: '/', icon: 'home' },
  { key: 'notes', label: '札记', href: '/notes' },
  { key: 'draft', label: '草稿' },
]

describe('XfBreadcrumb', () => {
  it('renders items and marks the last as current', () => {
    const wrapper = mount(XfBreadcrumb, { props: { items } })
    const links = wrapper.findAll('.xf-breadcrumb__link')
    expect(links).toHaveLength(3)
    expect(links[0].attributes('href')).toBe('/')
    expect(links[2].classes()).toContain('is-current')
    expect(links[2].attributes('href')).toBeUndefined()
    expect(links[2].attributes('aria-current')).toBe('page')
  })

  it('uses a custom separator', () => {
    const wrapper = mount(XfBreadcrumb, { props: { items, separator: '>' } })
    expect(wrapper.find('.xf-breadcrumb__separator').text()).toBe('>')
  })

  it('emits click for a non-current item', async () => {
    const wrapper = mount(XfBreadcrumb, { props: { items } })
    await wrapper.findAll('.xf-breadcrumb__link')[0].trigger('click')
    expect(wrapper.emitted('click')?.[0]?.[0]).toMatchObject({ href: '/' })
  })

  it('collapses middle items when maxCount is set', async () => {
    const long: XfBreadcrumbItemData[] = [
      { key: 'a', label: '首页' },
      { key: 'b', label: '文库' },
      { key: 'c', label: '青墨' },
      { key: 'd', label: '宣纸' },
      { key: 'e', label: '当前' },
    ]
    const wrapper = mount(XfBreadcrumb, { props: { items: long, maxCount: 3 } })
    expect(wrapper.text()).toContain('首页')
    expect(wrapper.text()).toContain('当前')
    expect(wrapper.text()).not.toContain('青墨')
    await wrapper.get('.xf-breadcrumb__item:nth-child(2)').trigger('mouseenter')
    await nextTick()
    expect(document.body.querySelector('.xf-breadcrumb__overlay')).toBeTruthy()
    document.body.querySelector('.xf-breadcrumb__overlay')?.remove()
  })

  it('renders slot items', async () => {
    const wrapper = mount(XfBreadcrumb, {
      slots: {
        default: () => [
          h(XfBreadcrumbItem, { href: '/' }, () => '首页'),
          h(XfBreadcrumbItem, {}, () => '当前'),
        ],
      },
    })
    await nextTick()
    const links = wrapper.findAll('.xf-breadcrumb__link')
    expect(links[0].text()).toBe('首页')
    expect(links[1].classes()).toContain('is-current')
  })
})
