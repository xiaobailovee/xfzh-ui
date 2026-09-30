import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfCollapse from './Collapse.vue'
import XfCollapseItem from './CollapseItem.vue'

function mountCollapse(props = {}, items = 3) {
  return mount(
    {
      components: { XfCollapse, XfCollapseItem },
      data: () => ({ active: [1], cfg: props }),
      template: `
        <xf-collapse v-model="active" v-bind="cfg">
          <xf-collapse-item v-for="i in ${items}" :key="i" :name="i" :title="'标题' + i" :disabled="i === 3">
            内容{{ i }}
          </xf-collapse-item>
        </xf-collapse>
      `,
    },
    { attachTo: document.body },
  )
}

describe('XfCollapse', () => {
  it('opens the item listed in modelValue', () => {
    const wrapper = mountCollapse()
    const open = wrapper.find('.xf-collapse__wrap.is-open')
    expect(open.exists()).toBe(true)
    expect(open.text()).toContain('内容1')
    wrapper.unmount()
  })

  it('toggles items and emits change', async () => {
    const wrapper = mountCollapse()
    await wrapper.findAll('.xf-collapse__header')[1].trigger('click')
    expect(wrapper.vm.active).toEqual([1, 2])
    await wrapper.findAll('.xf-collapse__header')[0].trigger('click')
    expect(wrapper.vm.active).toEqual([2])
    wrapper.unmount()
  })

  it('keeps a single open item in accordion mode', async () => {
    const wrapper = mountCollapse({ accordion: true })
    const headers = wrapper.findAll('.xf-collapse__header')
    await headers[1].trigger('click')
    expect(wrapper.vm.active).toEqual([2])
    await headers[0].trigger('click')
    expect(wrapper.vm.active).toEqual([1])
    await headers[0].trigger('click')
    expect(wrapper.vm.active).toEqual([])
    wrapper.unmount()
  })

  it('does not toggle a disabled item', async () => {
    const wrapper = mountCollapse()
    await wrapper.findAll('.xf-collapse__header')[2].trigger('click')
    expect(wrapper.vm.active).toEqual([1])
    wrapper.unmount()
  })

  it('renders the title slot', () => {
    const wrapper = mount(XfCollapse, {
      slots: {
        default: `
          <xf-collapse-item name="a">
            <template #title><b>自定义标题</b></template>
            内容
          </xf-collapse-item>
        `,
      },
      global: { components: { XfCollapseItem } },
    })
    expect(wrapper.get('.xf-collapse__title').text()).toBe('自定义标题')
    wrapper.unmount()
  })
})
