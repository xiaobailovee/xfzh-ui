import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h, nextTick } from 'vue'
import XfDescriptions from './Descriptions.vue'
import XfDescriptionsItem from './DescriptionsItem.vue'
import { toRows } from './descriptions'

describe('descriptions helpers', () => {
  it('wraps cells into rows and fills leftover span', () => {
    const rows = toRows(
      [
        { key: '1', label: '姓名', span: 1 },
        { key: '2', label: '手机', span: 1 },
        { key: '3', label: '地址', span: 2 },
      ],
      3,
    )
    expect(rows).toHaveLength(2)
    expect(rows[0].map((cell) => cell.span)).toEqual([1, 2])
    expect(rows[1][0].span).toBe(3)
  })
})

describe('XfDescriptions', () => {
  it('renders data items', () => {
    const wrapper = mount(XfDescriptions, {
      props: {
        title: '用户信息',
        column: 3,
        items: [
          { label: '姓名', value: '林风' },
          { label: '手机', value: '13800000000' },
          { label: '地址', value: '杭州' },
        ],
      },
    })
    expect(wrapper.text()).toContain('用户信息')
    expect(wrapper.text()).toContain('林风')
    expect(wrapper.findAll('tr')).toHaveLength(1)
  })

  it('renders slotted items', async () => {
    const Comp = defineComponent({
      setup() {
        return () =>
          h(XfDescriptions, { title: '详情', column: 2 }, () => [
            h(XfDescriptionsItem, { label: '账号' }, () => 'xf'),
            h(XfDescriptionsItem, { label: '状态' }, () => '正常'),
          ])
      },
    })
    const wrapper = mount(Comp)
    await nextTick()
    expect(wrapper.text()).toContain('账号')
    expect(wrapper.text()).toContain('xf')
  })

  it('can hide colon and enable border', () => {
    const wrapper = mount(XfDescriptions, {
      props: {
        bordered: true,
        colon: false,
        items: [{ label: '城市', value: '杭州' }],
      },
    })
    expect(wrapper.classes()).toContain('is-bordered')
    expect(wrapper.find('.xf-descriptions__colon').exists()).toBe(false)
  })
})
