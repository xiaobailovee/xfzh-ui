import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import XfAnchor from './Anchor.vue'
import { flattenLinks, hashOf } from './anchor'

describe('anchor helpers', () => {
  it('reads hashes and flattens nested links', () => {
    expect(hashOf('#intro')).toBe('intro')
    expect(flattenLinks([{ href: '#a', children: [{ href: '#b' }] }]).map((item) => item.href)).toEqual(['#a', '#b'])
  })
})

describe('XfAnchor', () => {
  it('renders link titles and activates the first item', async () => {
    const wrapper = mount(XfAnchor, {
      props: {
        items: [
          { href: '#one', title: '第一节' },
          { href: '#two', title: '第二节' },
        ],
      },
    })
    await nextTick()
    expect(wrapper.text()).toContain('第一节')
    expect(wrapper.findAll('.xf-anchor-link')[0].classes()).toContain('is-active')
  })
})
