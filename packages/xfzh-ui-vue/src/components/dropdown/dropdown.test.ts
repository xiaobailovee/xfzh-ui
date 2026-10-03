import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import XfDropdown from './Dropdown.vue'
import { placeDropdown } from './dropdown'

describe('dropdown helpers', () => {
  it('places the menu below the trigger by default', () => {
    const next = placeDropdown(
      { top: 10, bottom: 40, left: 20, right: 80, width: 60, height: 30 } as DOMRect,
      { width: 120, height: 80 } as DOMRect,
      'bottom-start',
    )
    expect(next.top).toContain('46')
    expect(next.left).toContain('20')
  })
})

describe('XfDropdown', () => {
  it('opens on click and emits command', async () => {
    const wrapper = mount(XfDropdown, {
      props: {
        trigger: 'click',
        items: [
          { key: 'edit', label: '编辑' },
          { key: 'remove', label: '删除', danger: true },
        ],
      },
      slots: { default: '<button type="button">操作</button>' },
      attachTo: document.body,
    })
    await wrapper.trigger('click')
    await nextTick()
    const items = document.body.querySelectorAll('.xf-dropdown-item')
    expect(items.length).toBe(2)
    ;(items[1] as HTMLElement).click()
    await nextTick()
    expect(wrapper.emitted('command')?.[0]).toEqual(['remove'])
    wrapper.unmount()
  })
})
