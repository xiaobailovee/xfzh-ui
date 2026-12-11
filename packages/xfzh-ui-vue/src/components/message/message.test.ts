import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { message } from './index'

/**
 * A removed message stays in the DOM until its leave animation ends, and jsdom never
 * runs one. So a closed item is recognised by carrying the leave class rather than by
 * disappearing — which is also what a browser shows while the animation plays.
 */
const LEAVE = /-leave/

const items = () => Array.from(document.body.querySelectorAll('.xf-message__item')) as HTMLElement[]
const visible = () => items().filter((item) => !LEAVE.test(item.className))
const last = () => visible()[visible().length - 1]
const ticks = async () => {
  await nextTick()
  await nextTick()
}

describe('message', () => {
  afterEach(() => {
    message.closeAll()
    document.body.innerHTML = ''
    vi.useRealTimers()
  })

  it('renders a message into the body', async () => {
    message.info('保存成功')
    await ticks()
    expect(visible()).toHaveLength(1)
    expect(last().textContent).toContain('保存成功')
    expect(last().getAttribute('role')).toBe('status')
  })

  it('accepts options instead of a bare string', async () => {
    message.open({ content: '自定义', type: 'success', duration: 0 })
    await ticks()
    expect(last().textContent).toContain('自定义')
    expect(last().className).toContain('xf-message__item--success')
  })

  it('gives each message its own type class and icon', async () => {
    const cases = [
      ['info', 'info'],
      ['success', 'success'],
      ['warning', 'warning'],
      ['danger', 'error'],
    ] as const
    for (const [type, icon] of cases) {
      message.closeAll()
      await ticks()
      message[type]('x')
      await ticks()
      expect(last().className).toContain(`xf-message__item--${type}`)
      expect(last().querySelector('.xf-icon')?.getAttribute('aria-label')).toBe(icon)
    }
  })

  it('stacks several messages in order', async () => {
    message.info('第一条')
    message.info('第二条')
    await ticks()
    expect(visible().map((item) => item.textContent)).toEqual(['第一条', '第二条'])
  })

  it('closes a message by its id', async () => {
    const id = message.info('会被关掉')
    await ticks()
    expect(visible()).toHaveLength(1)
    message.close(id)
    await ticks()
    expect(visible()).toHaveLength(0)
  })

  it('clears every message at once', async () => {
    message.info('a')
    message.info('b')
    await ticks()
    expect(visible().length).toBeGreaterThanOrEqual(2)
    message.closeAll()
    await ticks()
    expect(visible()).toHaveLength(0)
  })

  it('closes itself after the duration', async () => {
    vi.useFakeTimers()
    message.info('短暂提示', 1000)
    await nextTick()
    expect(visible()).toHaveLength(1)
    vi.advanceTimersByTime(1100)
    await ticks()
    expect(visible()).toHaveLength(0)
  })

  it('stays until closed when the duration is zero', async () => {
    vi.useFakeTimers()
    message.open({ content: '常驻', duration: 0 })
    await nextTick()
    vi.advanceTimersByTime(60_000)
    await ticks()
    expect(visible()).toHaveLength(1)
  })

  it('offers a close button only for a message that does not time out', async () => {
    message.open({ content: '可关闭', duration: 0 })
    await ticks()
    expect(last().querySelector('.xf-message__close')).not.toBeNull()

    message.info('无按钮')
    await ticks()
    expect(last().querySelector('.xf-message__close')).toBeNull()
  })

  it('closes from its own button', async () => {
    message.open({ content: '点我关闭', duration: 0 })
    await ticks()
    ;(last().querySelector('.xf-message__close') as HTMLElement).click()
    await ticks()
    expect(visible()).toHaveLength(0)
  })

  it('takes an explicit colour', async () => {
    message.open({ content: '染色', color: 'rgb(255, 0, 0)', duration: 0 })
    await ticks()
    // The colour now lands on the inner box, which is the visible card.
    expect(last().querySelector('.xf-message__box')?.getAttribute('style') ?? '').toContain('color')
  })

  it('mounts again after the host element is gone', async () => {
    // A page that wipes body content, or a hot reload, detaches the host. Later messages
    // must not vanish into a detached node.
    message.info('先来一条')
    await ticks()
    expect(visible()).toHaveLength(1)

    message.closeAll()
    document.body.innerHTML = ''
    await ticks()

    message.info('再来一条')
    await ticks()
    expect(visible().map((item) => item.textContent)).toEqual(['再来一条'])
  })
})
