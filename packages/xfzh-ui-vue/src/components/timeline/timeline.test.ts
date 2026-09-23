import { h, nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfTimeline from './Timeline.vue'
import XfTimelineItem from './TimelineItem.vue'
import type { XfTimelineItemData } from './timeline'

const items: XfTimelineItemData[] = [
  { key: 'a', time: '2026-09-15', title: '初稿', content: '写下第一行' },
  { key: 'b', time: '2026-09-22', title: '定稿', content: '收束成篇', type: 'success', hollow: true },
]

describe('XfTimeline', () => {
  it('renders items in order with time and content', () => {
    const wrapper = mount(XfTimeline, { props: { items } })
    const nodes = wrapper.findAll('.xf-timeline__item')
    expect(wrapper.classes()).toContain('xf-timeline--left')
    expect(wrapper.classes()).toContain('xf-timeline--vertical')
    expect(nodes).toHaveLength(2)
    expect(nodes[0].find('time').text()).toBe('2026-09-15')
    expect(nodes[0].text()).toContain('初稿')
    expect(nodes[0].text()).toContain('写下第一行')
    expect(nodes[1].classes()).toContain('is-hollow')
    expect(nodes[1].classes()).toContain('xf-timeline__item--success')
  })

  it('reverses data items and keeps the pending node at the end', () => {
    const wrapper = mount(XfTimeline, { props: { items, reverse: true, pending: '待补一笔' } })
    const nodes = wrapper.findAll('.xf-timeline__item')
    expect(nodes).toHaveLength(3)
    expect(nodes[0].text()).toContain('定稿')
    expect(nodes[1].text()).toContain('初稿')
    expect(nodes[2].classes()).toContain('is-pending')
    expect(nodes[2].text()).toContain('待补一笔')
  })

  it('uses a default pending label and applies mode, direction and size', () => {
    const wrapper = mount(XfTimeline, {
      props: { items, pending: true, mode: 'alternate', direction: 'horizontal', size: 'lg' },
    })
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['xf-timeline--alternate', 'xf-timeline--horizontal', 'xf-timeline--lg']),
    )
    expect(wrapper.find('.is-pending').text()).toContain('进行中')
  })

  it('renders slot items and a custom dot', async () => {
    const wrapper = mount(XfTimeline, {
      slots: {
        default: () =>
          h(XfTimelineItem, { time: '2026-09-23', title: '刊出', color: '#c4976a', icon: 'check' }, () => '见刊'),
      },
    })
    await nextTick()
    const item = wrapper.get('.xf-timeline__item')
    expect(item.text()).toContain('刊出')
    expect(item.text()).toContain('见刊')
    expect(item.find('.xf-timeline__node--icon').exists()).toBe(true)
    expect(item.attributes('style')).toContain('--xf-timeline-node')
  })
})
