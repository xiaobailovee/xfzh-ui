import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import XfMarkdownViewer from './MarkdownViewer.vue'
import { renderMarkdown, sanitizeUrl, slugifyHeading } from './markdown'

describe('markdown helpers', () => {
  it('sanitizes dangerous urls', () => {
    expect(sanitizeUrl('https://example.com')).toBe('https://example.com')
    expect(sanitizeUrl('mailto:a@b.c')).toBe('mailto:a@b.c')
    expect(sanitizeUrl('#section')).toBe('#section')
    expect(sanitizeUrl('/guide')).toBe('/guide')
    expect(sanitizeUrl('javascript:alert(1)')).toBe('')
    expect(sanitizeUrl('data:text/html,hi')).toBe('')
  })

  it('slugifies headings and removes inline marks', () => {
    expect(slugifyHeading('Hello **World**')).toBe('hello-world')
    expect(slugifyHeading('组件 文档')).toBe('组件-文档')
  })

  it('escapes raw html so scripts cannot execute', () => {
    const html = renderMarkdown('<script>alert(1)</script>')
    expect(html).toContain('&lt;script&gt;')
    expect(html).not.toContain('<script>')
  })

  it('renders headings, lists, tables and code fences', () => {
    const source = [
      '# 标题',
      '',
      '- 一',
      '- [x] 二',
      '',
      '| 名称 | 值 |',
      '| --- | ---: |',
      '| a | 1 |',
      '',
      '```ts',
      'const x = 1',
      '```',
    ].join('\n')
    const html = renderMarkdown(source)
    expect(html).toMatch(/<h1 id="md-[^"]+">标题<\/h1>/)
    expect(html).toContain('<li>一</li>')
    expect(html).toContain('<input type="checkbox" disabled checked />')
    expect(html).toContain('<th>名称</th>')
    expect(html).toContain('text-align:right')
    expect(html).toContain('xf-md-code')
    expect(html).toContain('xf-md-code__lang--typescript')
    expect(html).toContain('>typescript</span>')
    expect(html).not.toContain('TYPESCRIPT')
    expect(html).toContain('xf-md-tok--keyword')
  })

  it('renders inline emphasis, links and code', () => {
    const html = renderMarkdown('**bold** *italic* ~~del~~ `code` [link](https://example.com) [bad](javascript:alert(1))')
    expect(html).toContain('<strong>bold</strong>')
    expect(html).toContain('<em>italic</em>')
    expect(html).toContain('<del>del</del>')
    expect(html).toContain('<code>code</code>')
    expect(html).toContain('href="https://example.com"')
    expect(html).not.toContain('javascript:')
  })

  it('does not format inside code spans', () => {
    const html = renderMarkdown('`**not bold**`')
    expect(html).toContain('<code>**not bold**</code>')
    expect(html).not.toContain('<strong>')
  })
})

describe('XfMarkdownViewer', () => {
  it('renders source and copies code block on click', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    })
    const wrapper = mount(XfMarkdownViewer, {
      props: { source: '```js\nconst a = 1\n```' },
    })
    expect(wrapper.find('.xf-md-code').exists()).toBe(true)
    expect(wrapper.findAll('.xf-md-code__copy').length).toBe(1)
    await wrapper.find('.xf-md-code__copy').trigger('click')
    await vi.waitFor(() => expect(wrapper.emitted('copy')).toBeTruthy())
    expect(writeText).toHaveBeenCalledWith('const a = 1')
  })

  it('can hide code header and highlighting', () => {
    const wrapper = mount(XfMarkdownViewer, {
      props: { source: '```js\nconst a = 1\n```', codeHeader: false, highlight: false },
    })
    expect(wrapper.find('.xf-md-code__head').exists()).toBe(false)
    expect(wrapper.find('.xf-md-tok--keyword').exists()).toBe(false)
    expect(wrapper.text()).toContain('const a = 1')
  })
})
