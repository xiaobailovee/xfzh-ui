import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it } from 'vitest'
import { defineComponent, h, inject } from 'vue'
import ConfigProvider from './ConfigProvider.vue'
import { configKey, defaultConfig, useConfig } from '../../composables/useConfig'
import { localeKey, useLocale, zhCN } from '../locale/locale'

/** jsdom ships no matchMedia; the provider subscribes to it on mount. */
const schemeListeners = new Set<() => void>()
let prefersDark = false

function mockScheme(dark: boolean) {
  prefersDark = dark
  window.matchMedia = ((query: string) => ({
    matches: prefersDark,
    media: query,
    onchange: null,
    addEventListener: (_type: string, listener: () => void) => schemeListeners.add(listener),
    removeEventListener: (_type: string, listener: () => void) => schemeListeners.delete(listener),
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia
}

/** A probe child that reads whatever the provider injected, or the fallback. */
const Probe = defineComponent({
  setup() {
    const config = useConfig()
    const { t } = useLocale()
    const raw = inject(configKey, null)
    const rawLocale = inject(localeKey, null)
    return () =>
      h('div', {
        'data-config': JSON.stringify(config.value),
        'data-provided': raw ? 'yes' : 'no',
        'data-locale': rawLocale ? 'yes' : 'no',
        'data-modal-ok': t('modal.ok'),
        'data-total': t('pagination.total', { total: 12 }),
        'data-missing': t('no.such.key'),
      })
  },
})

const mountProvided = (props: Record<string, unknown> = {}) =>
  mount(ConfigProvider, { props, slots: { default: () => h(Probe) } })

const read = (wrapper: ReturnType<typeof mountProvided>) => wrapper.get('[data-config]').attributes()

describe('XfConfigProvider', () => {
  beforeEach(() => {
    document.documentElement.removeAttribute('data-theme')
    schemeListeners.clear()
    mockScheme(false)
  })

  it('renders its slot inside the wrapper', () => {
    const wrapper = mount(ConfigProvider, { slots: { default: () => h('p', '内容') } })
    expect(wrapper.classes()).toContain('xf-config-provider')
    expect(wrapper.get('p').text()).toBe('内容')
  })

  it('falls back to the defaults when nothing is passed', () => {
    const attributes = read(mountProvided())
    expect(JSON.parse(attributes['data-config']!)).toEqual({ ...defaultConfig })
  })

  it('passes its props down through the config key', () => {
    const attributes = read(mountProvided({ prefix: 'xz', size: 'lg', zIndex: 3000 }))
    expect(JSON.parse(attributes['data-config']!)).toMatchObject({ prefix: 'xz', size: 'lg', zIndex: 3000 })
  })

  it('provides both the config and the locale', () => {
    const attributes = read(mountProvided())
    expect(attributes['data-provided']).toBe('yes')
    expect(attributes['data-locale']).toBe('yes')
  })

  it('defaults to zh-CN', () => {
    expect(read(mountProvided())['data-modal-ok']).toBe('确定')
  })

  it('switches the whole subtree to another locale', () => {
    const attributes = read(mountProvided({ locale: 'en' }))
    expect(attributes['data-modal-ok']).toBe('OK')
    expect(attributes['data-total']).toBe('12 in total')
  })

  it('accepts a locale object as well as a name', () => {
    const attributes = read(
      mountProvided({ locale: { ...zhCN, modal: { ok: '好', cancel: '算了' } } }),
    )
    expect(attributes['data-modal-ok']).toBe('好')
  })

  it('falls back to zh-CN for an unknown locale name', () => {
    expect(read(mountProvided({ locale: 'fr' as never }))['data-modal-ok']).toBe('确定')
  })

  it('returns the key itself for a missing translation', () => {
    expect(read(mountProvided())['data-missing']).toBe('no.such.key')
  })

  it('writes the resolved theme onto the document', () => {
    mountProvided({ theme: 'dark' })
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
  })

  it('resolves the system theme from the media query', () => {
    mockScheme(true)
    mountProvided({ theme: 'system' })
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
  })

  it('re-applies the system theme when the OS preference flips', () => {
    const wrapper = mountProvided({ theme: 'system' })
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')

    mockScheme(true)
    for (const listener of schemeListeners) listener()
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
    wrapper.unmount()
  })

  it('unsubscribes from the media query on unmount', () => {
    const wrapper = mountProvided({ theme: 'system' })
    expect(schemeListeners.size).toBe(1)
    wrapper.unmount()
    expect(schemeListeners.size).toBe(0)
  })

  it('follows a change of the theme prop', async () => {
    const wrapper = mountProvided({ theme: 'light' })
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
    await wrapper.setProps({ theme: 'dark' })
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
  })
})

