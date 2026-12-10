import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfParagraph from './Paragraph.vue'
import XfText from './Text.vue'
import XfTitle from './Title.vue'

describe('XfTitle', () => {
  it('is an h2 by default', () => {
    const wrapper = mount(XfTitle, { slots: { default: '标题' } })
    expect(wrapper.element.tagName).toBe('H2')
    expect(wrapper.classes()).toContain('xf-title--2')
    expect(wrapper.text()).toBe('标题')
  })

  it('maps each level to the matching heading tag', () => {
    for (const level of [1, 2, 3, 4, 5] as const) {
      const wrapper = mount(XfTitle, { props: { level }, slots: { default: `h${level}` } })
      expect(wrapper.element.tagName).toBe(`H${level}`)
      expect(wrapper.classes()).toContain(`xf-title--${level}`)
    }
  })
})

describe('XfText', () => {
  it('renders plain text with the base class', () => {
    const wrapper = mount(XfText, { slots: { default: '正文' } })
    expect(wrapper.element.tagName).toBe('SPAN')
    expect(wrapper.text()).toBe('正文')
    expect(wrapper.classes()).toContain('xf-text')
    expect(wrapper.find('mark').exists()).toBe(false)
  })

  it('wraps the text in a semantic element for each style', () => {
    // XfText keeps its span root; the meaning is carried by a child element.
    const cases = [
      [{ mark: true }, 'MARK'],
      [{ code: true }, 'CODE'],
      [{ underline: true }, 'U'],
      [{ deleted: true }, 'DEL'],
    ] as const
    for (const [props, tag] of cases) {
      const wrapper = mount(XfText, { props: { ...props }, slots: { default: '样式' } })
      expect(wrapper.element.tagName).toBe('SPAN')
      expect(wrapper.find(tag.toLowerCase()).exists()).toBe(true)
      expect(wrapper.text()).toBe('样式')
    }
  })

  it('prefers mark when several styles are set', () => {
    // The template is an if/else chain, so the first match wins.
    const wrapper = mount(XfText, { props: { mark: true, code: true }, slots: { default: 'x' } })
    expect(wrapper.find('mark').exists()).toBe(true)
    expect(wrapper.find('code').exists()).toBe(false)
  })

  it('applies size, type and strong modifiers', () => {
    const wrapper = mount(XfText, { props: { size: 'l', type: 'primary', strong: true } })
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['xf-text--l', 'xf-text--primary', 'is-strong']))
  })

  it('leaves out the default type modifier', () => {
    expect(mount(XfText, { props: { type: 'default' } }).classes()).not.toContain('xf-text--default')
  })

  it('marks ellipsis on text and paragraphs', () => {
    expect(mount(XfText, { props: { ellipsis: true } }).classes()).toContain('is-ellipsis')
    expect(mount(XfParagraph, { props: { ellipsis: true } }).classes()).toContain('is-ellipsis')
  })
})

describe('XfParagraph', () => {
  it('is a paragraph', () => {
    const wrapper = mount(XfParagraph, { slots: { default: '一段话' } })
    expect(wrapper.element.tagName).toBe('P')
    expect(wrapper.classes()).toContain('xf-paragraph')
    expect(wrapper.text()).toBe('一段话')
  })
})
