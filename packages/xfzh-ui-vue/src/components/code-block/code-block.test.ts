import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import XfCodeBlock from './CodeBlock.vue'
import { CODE_LANGUAGES, highlightLines, languageKey, languageLabel, normalizeLanguage } from './code-block'

describe('code-block helpers', () => {
  it('normalizes language aliases', () => {
    expect(normalizeLanguage('TS')).toBe('js')
    expect(normalizeLanguage('vue')).toBe('js')
    expect(normalizeLanguage('scss')).toBe('css')
    expect(normalizeLanguage('unknown-lang')).toBe('plain')
    expect(languageLabel('ts')).toBe('typescript')
    expect(languageLabel('')).toBe('text')
    expect(languageLabel('unknown-lang')).toBe('unknown-lang')
    expect(languageKey('TS')).toBe('typescript')
    expect(languageKey('unknown-lang')).toBe('')
    expect(CODE_LANGUAGES.every((item) => item.label === item.label.toLowerCase())).toBe(true)
  })

  it('splits code into lines keeping tokens per line', () => {
    const lines = highlightLines("const a = 1 // note\nconst b = 'hi'", 'ts')
    expect(lines.length).toBe(2)
    expect(lines[0].some((token) => token.type === 'keyword' && token.text === 'const')).toBe(true)
    expect(lines[0].some((token) => token.type === 'comment')).toBe(true)
    expect(lines[1].some((token) => token.type === 'string')).toBe(true)
  })

  it('keeps multi-line comments across lines', () => {
    const lines = highlightLines('/* one\n two */\nconst x = 1', 'js')
    expect(lines.length).toBe(3)
    expect(lines[0][0].type).toBe('comment')
    expect(lines[1][0].type).toBe('comment')
    expect(lines[2][0].type).toBe('keyword')
  })

  it('highlights json keys as properties', () => {
    const lines = highlightLines('{\n  "name": "xfzh",\n  "n": 1\n}', 'json')
    expect(lines[1].some((token) => token.type === 'property' && token.text.includes('name'))).toBe(true)
  })
})

describe('XfCodeBlock', () => {
  it('renders line numbers and token spans', () => {
    const wrapper = mount(XfCodeBlock, {
      props: { code: 'const a = 1\nconst b = 2', language: 'ts', title: 'demo.ts' },
    })
    expect(wrapper.find('.xf-code-block__title').text()).toBe('demo.ts')
    expect(wrapper.find('.xf-code-block__lang').text()).toBe('typescript')
    expect(wrapper.find('.xf-code-block__lang--typescript').exists()).toBe(true)
    expect(wrapper.findAll('.xf-code-block__line').length).toBe(2)
    expect(wrapper.findAll('.xf-code-block__ln').map((node) => node.text())).toEqual(['1', '2'])
    expect(wrapper.findAll('.xf-code-block__tok--keyword').length).toBe(2)
  })

  it('copies code and emits copy', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    })
    const wrapper = mount(XfCodeBlock, { props: { code: 'hello', copyable: true } })
    await wrapper.find('.xf-code-block__copy').trigger('click')
    await nextTick()
    expect(writeText).toHaveBeenCalledWith('hello')
    expect(wrapper.emitted('copy')?.[0]).toEqual(['hello'])
    expect(wrapper.find('.xf-code-block__copy').text()).toContain('已复制')
  })

  it('collapses long code and expands on click', async () => {
    const code = Array.from({ length: 12 }, (_, index) => `line ${index + 1}`).join('\n')
    const wrapper = mount(XfCodeBlock, {
      props: { code, collapsible: true, collapseLines: 5, defaultCollapsed: true },
    })
    expect(wrapper.findAll('.xf-code-block__line').length).toBe(5)
    expect(wrapper.find('.xf-code-block__collapse-btn').text()).toContain('共 12 行')
    await wrapper.find('.xf-code-block__collapse-btn').trigger('click')
    expect(wrapper.findAll('.xf-code-block__line').length).toBe(12)
  })
})
