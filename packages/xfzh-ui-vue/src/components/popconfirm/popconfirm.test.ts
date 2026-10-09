import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, describe, expect, it } from 'vitest'
import XfPopconfirm from './Popconfirm.vue'

describe('XfPopconfirm', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  function mountPopconfirm(props = {}) {
    return mount(XfPopconfirm, {
      props,
      slots: { default: '<button>删除</button>' },
      attachTo: document.body,
    })
  }

  it('shows the title and default buttons on click', async () => {
    const wrapper = mountPopconfirm()
    await wrapper.get('.xf-popover').trigger('click')
    const popper = document.body.querySelector('.xf-popconfirm')!
    expect(popper.textContent).toContain('确认执行该操作吗')
    expect(Array.from(popper.querySelectorAll('button')).map((b) => b.textContent)).toEqual(['取消', '确认'])
    wrapper.unmount()
  })

  it('emits confirm and closes', async () => {
    const wrapper = mountPopconfirm()
    await wrapper.get('.xf-popover').trigger('click')
    const buttons = Array.from(document.body.querySelectorAll<HTMLButtonElement>('.xf-popconfirm button'))
    buttons.find((b) => b.textContent === '确认')!.click()
    await nextTick()
    expect(wrapper.emitted('confirm')).toHaveLength(1)
    expect(document.body.querySelector('.xf-popover__popper')).toBeNull()
    wrapper.unmount()
  })

  it('emits cancel and closes', async () => {
    const wrapper = mountPopconfirm()
    await wrapper.get('.xf-popover').trigger('click')
    const buttons = Array.from(document.body.querySelectorAll<HTMLButtonElement>('.xf-popconfirm button'))
    buttons.find((b) => b.textContent === '取消')!.click()
    await nextTick()
    expect(wrapper.emitted('cancel')).toHaveLength(1)
    expect(document.body.querySelector('.xf-popover__popper')).toBeNull()
    wrapper.unmount()
  })

  it('supports custom texts and placement', async () => {
    const wrapper = mountPopconfirm({ title: '要删除这条会话吗', confirmText: '删除', cancelText: '再想想', placement: 'bottom' })
    await wrapper.get('.xf-popover').trigger('click')
    const popper = document.body.querySelector('.xf-popconfirm')!
    expect(popper.textContent).toContain('要删除这条会话吗')
    expect(Array.from(popper.querySelectorAll('button')).map((b) => b.textContent)).toEqual(['再想想', '删除'])
    expect(document.body.querySelector('.xf-popover__popper')?.className).toContain('xf-popover--bottom')
    wrapper.unmount()
  })
})
