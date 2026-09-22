import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h, nextTick } from 'vue'
import XfSider from '../layout/Sider.vue'
import XfMenu from './Menu.vue'
import XfMenuItem from './MenuItem.vue'
import XfSubMenu from './SubMenu.vue'
import type { XfMenuItemData } from './menu'

const items: XfMenuItemData[] = [
  { key: 'home', label: '首页', icon: 'home' },
  {
    key: 'notes',
    label: '札记',
    icon: 'book',
    children: [
      { key: 'draft', label: '草稿' },
      { key: 'done', label: '已写' },
    ],
  },
  { key: 'ban', label: '禁用', disabled: true },
  { key: 'd1', type: 'divider' },
  {
    key: 'g1',
    type: 'group',
    label: '其他',
    children: [{ key: 'set', label: '设置' }],
  },
]

describe('XfMenu', () => {
  it('renders items and selects on click', async () => {
    const wrapper = mount(XfMenu, {
      props: { items, defaultSelectedKeys: ['home'] },
    })
    expect(wrapper.get('[role="menuitem"].is-selected').text()).toContain('首页')
    const setting = wrapper.findAll('[role="menuitem"]').find((node) => node.text().includes('设置'))
    await setting!.trigger('click')
    expect(wrapper.emitted('update:selectedKeys')?.[0]).toEqual([['set']])
    expect(wrapper.emitted('select')?.[0]?.[0]).toMatchObject({ index: 'set', path: ['set'] })
  })

  it('does not select a disabled item', async () => {
    const wrapper = mount(XfMenu, { props: { items } })
    const disabled = wrapper.findAll('[role="menuitem"]').find((node) => node.text().includes('禁用'))
    await disabled!.trigger('click')
    expect(wrapper.emitted('update:selectedKeys')).toBeFalsy()
  })

  it('opens an inline submenu on click', async () => {
    const wrapper = mount(XfMenu, { props: { items, mode: 'inline' } })
    const title = wrapper.get('.xf-menu__submenu-title')
    expect(wrapper.get('.xf-menu__submenu').classes()).not.toContain('is-open')
    await title.trigger('click')
    expect(wrapper.emitted('update:openKeys')?.[0]).toEqual([['notes']])
    expect(wrapper.get('.xf-menu__submenu').classes()).toContain('is-open')
  })

  it('keeps a single open submenu when accordion', async () => {
    const nested: XfMenuItemData[] = [
      { key: 'a', label: '甲', children: [{ key: 'a1', label: '甲一' }] },
      { key: 'b', label: '乙', children: [{ key: 'b1', label: '乙一' }] },
    ]
    const wrapper = mount(XfMenu, {
      props: { items: nested, accordion: true, defaultOpenKeys: ['a'] },
    })
    const titles = wrapper.findAll('.xf-menu__submenu-title')
    await titles[1].trigger('click')
    expect(wrapper.emitted('update:openKeys')?.at(-1)).toEqual([['b']])
  })

  it('renders slot items', async () => {
    const wrapper = mount(XfMenu, {
      slots: {
        default: () => [h(XfMenuItem, { index: 'alpha' }, () => '甲')],
      },
    })
    await wrapper.get('[role="menuitem"]').trigger('click')
    expect(wrapper.emitted('update:selectedKeys')?.[0]).toEqual([['alpha']])
  })

  it('renders href items as links', () => {
    const wrapper = mount(XfMenu, {
      props: { items: [{ key: 'docs', label: '文档', href: '/guide' }] },
    })
    expect(wrapper.get('a').attributes('href')).toBe('/guide')
  })

  it('inherits collapse and theme from sider', () => {
    const Comp = defineComponent({
      setup() {
        return () =>
          h(XfSider, { collapsed: true, theme: 'dark' }, () => h(XfMenu, { items }))
      },
    })
    const menu = mount(Comp).get('.xf-menu')
    expect(menu.classes()).toContain('is-collapse')
    expect(menu.classes()).toContain('is-dark')
  })

  it('opens a popup submenu when collapsed', async () => {
    const wrapper = mount(XfMenu, {
      props: { items, collapse: true },
      attachTo: document.body,
    })
    expect(wrapper.classes()).toContain('is-collapse')
    await wrapper.get('.xf-menu__submenu').trigger('mouseenter')
    await nextTick()
    expect(document.body.querySelector('.xf-menu__popup')).toBeTruthy()
    wrapper.unmount()
  })

  it('uses popup submenus in vertical mode', async () => {
    const wrapper = mount(XfMenu, {
      props: { items, mode: 'vertical' },
      attachTo: document.body,
    })
    expect(wrapper.classes()).toContain('xf-menu--vertical')
    await wrapper.get('.xf-menu__submenu').trigger('mouseenter')
    await nextTick()
    expect(document.body.querySelector('.xf-menu__popup')).toBeTruthy()
    wrapper.unmount()
  })

  it('closes open keys after selecting in popup mode', async () => {
    const wrapper = mount(XfMenu, {
      props: { items, mode: 'vertical', defaultOpenKeys: ['notes'] },
      attachTo: document.body,
    })
    await wrapper.get('.xf-menu__submenu-title').trigger('mouseenter')
    await nextTick()
    const leaf = Array.from(document.body.querySelectorAll('.xf-menu__popup [role="menuitem"]')).find(
      (node) => node.textContent?.includes('草稿'),
    ) as HTMLElement
    leaf.click()
    await nextTick()
    expect(wrapper.emitted('update:openKeys')?.at(-1)).toEqual([[]])
    wrapper.unmount()
  })

  it('writes color props onto the menu and its popup', async () => {
    const wrapper = mount(XfMenu, {
      props: {
        items,
        mode: 'horizontal',
        backgroundColor: '#111111',
        submenuColor: '#222222',
        itemColor: '#333333',
        hoverBackgroundColor: '#666666',
        hoverTextColor: '#777777',
        activeBackgroundColor: '#444444',
        activeTextColor: '#555555',
      },
      attachTo: document.body,
    })
    expect(wrapper.attributes('style')).toContain('--xf-menu-bg: #111111')
    expect(wrapper.attributes('style')).toContain('--xf-menu-item-color: #333333')
    expect(wrapper.attributes('style')).toContain('--xf-menu-hover-bg: #666666')
    expect(wrapper.attributes('style')).toContain('--xf-menu-hover-color: #777777')
    expect(wrapper.attributes('style')).toContain('--xf-menu-active-bg: #444444')
    expect(wrapper.attributes('style')).toContain('--xf-menu-active-color: #555555')
    await wrapper.get('.xf-menu__submenu').trigger('mouseenter')
    await nextTick()
    const popup = document.body.querySelector<HTMLElement>('.xf-menu__popup')
    expect(popup?.style.getPropertyValue('--xf-menu-submenu-bg').trim()).toBe('#222222')
    wrapper.unmount()
  })
})

describe('XfSubMenu slots', () => {
  it('renders nested slot children', async () => {
    const wrapper = mount(XfMenu, {
      slots: {
        default: () =>
          h(XfSubMenu, { index: 'root', title: '根' }, {
            default: () => h(XfMenuItem, { index: 'child' }, () => '子项'),
          }),
      },
    })
    await wrapper.get('.xf-menu__submenu-title').trigger('click')
    const child = wrapper.findAll('[role="menuitem"]').find((node) => node.text().includes('子项'))
    await child!.trigger('click')
    expect(wrapper.emitted('select')?.[0]?.[0]).toMatchObject({ index: 'child', path: ['root', 'child'] })
  })
})
