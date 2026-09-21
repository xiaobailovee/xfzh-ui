import { describe, expect, it } from 'vitest'
import { XfzhVueResolver } from './resolver'

describe('XfzhVueResolver', () => {
  it('resolves xf-prefixed components from subpaths', () => {
    const resolved = XfzhVueResolver().resolve('XfButton')
    expect(resolved).toMatchObject({
      name: 'XfButton',
      from: 'xfzh-ui-vue/components/button',
    })
    expect(resolved?.sideEffects).toEqual([
      'xfzh-theme/variables.css',
      'xfzh-theme/scrollbar.css',
      'xfzh-ui-vue/style.css',
    ])
  })

  it('resolves table, pagination and typography names', () => {
    const resolver = XfzhVueResolver()
    expect(resolver.resolve('XfTable')?.from).toBe('xfzh-ui-vue/components/table')
    expect(resolver.resolve('XfPagination')?.from).toBe('xfzh-ui-vue/components/pagination')
    expect(resolver.resolve('XfThemeToggle')?.from).toBe('xfzh-ui-vue/components/theme-toggle')
    expect(resolver.resolve('XfSwitch')?.from).toBe('xfzh-ui-vue/components/switch')
    expect(resolver.resolve('XfSlider')?.from).toBe('xfzh-ui-vue/components/slider')
    expect(resolver.resolve('XfParagraph')?.from).toBe('xfzh-ui-vue/components/typography')
    expect(resolver.resolve('XfParagraph')?.name).toBe('XfParagraph')
  })

  it('resolves message and XfMessage for auto-import', () => {
    const resolver = XfzhVueResolver()
    expect(resolver.resolve('message')).toMatchObject({
      name: 'message',
      from: 'xfzh-ui-vue/components/message',
    })
    expect(resolver.resolve('XfMessage')).toMatchObject({
      name: 'message',
      as: 'XfMessage',
      from: 'xfzh-ui-vue/components/message',
    })
  })

  it('skips unknown names and can disable style injection', () => {
    const resolver = XfzhVueResolver({ importStyle: false })
    expect(resolver.resolve('XfUnknown')).toBeUndefined()
    expect(resolver.resolve('Button')).toBeUndefined()
    expect(resolver.resolve('XfButton')?.sideEffects).toBeUndefined()
  })
})
