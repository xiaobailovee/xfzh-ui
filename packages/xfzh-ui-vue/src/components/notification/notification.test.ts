import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { notification } from './index'

function items() {
  return Array.from(document.body.querySelectorAll<HTMLElement>('.xf-notification__item'))
}

function roots() {
  return Array.from(document.body.querySelectorAll<HTMLElement>('.xf-notification'))
}

async function openAndWait(options: Parameters<typeof notification.open>[0]) {
  const id = notification.open(options)
  await nextTick()
  return id
}

function frame() {
  return new Promise((resolve) => requestAnimationFrame(() => resolve(null)))
}

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(async () => {
  notification.closeAll()
  vi.useRealTimers()
  await nextTick()
  await frame()
  await frame()
})

describe('XfNotification', () => {
  it('opens a notification with title and content', async () => {
    await openAndWait({ title: '溪蓝备忘', content: '今晚整理素材' })
    const root = roots()[0]
    expect(root).toBeTruthy()
    expect(root.classList.contains('xf-notification--top-right')).toBe(true)
    expect(root.textContent).toContain('溪蓝备忘')
    expect(root.textContent).toContain('今晚整理素材')
    expect(items()[0].querySelector('.xf-notification__close')).toBeTruthy()
  })

  it('renders plain content when title is missing', async () => {
    await openAndWait({ content: '只有正文' })
    const item = items()[0]
    expect(item.querySelector('.xf-notification__title')).toBeNull()
    expect(item.querySelector('.xf-notification__content')?.classList.contains('is-plain')).toBe(
      true,
    )
  })

  it('applies the type modifier classes', async () => {
    await openAndWait({ title: '成功', content: '已保存', type: 'success' })
    await openAndWait({ title: '失败', content: '保存中断', type: 'danger' })
    const classes = items().map((item) => item.className)
    expect(classes.some((name) => name.includes('xf-notification__item--success'))).toBe(true)
    expect(classes.some((name) => name.includes('xf-notification__item--danger'))).toBe(true)
  })

  it('auto closes after duration and stays when duration is 0', async () => {
    await openAndWait({ content: '稍等', duration: 2000 })
    await openAndWait({ content: '常驻', duration: 0 })
    vi.advanceTimersByTime(2100)
    vi.useRealTimers()
    await nextTick()
    await frame()
    await frame()
    expect(items()).toHaveLength(1)
    expect(items()[0].textContent).toContain('常驻')
  })

  it('closes from the close button', async () => {
    await openAndWait({ title: '警告', content: '空间不足', duration: 0 })
    items()[0].querySelector<HTMLButtonElement>('.xf-notification__close')?.click()
    await nextTick()
    expect(items()).toHaveLength(0)
  })

  it('groups items by placement and reverses bottom corners', async () => {
    await openAndWait({ content: '右上', duration: 0 })
    await openAndWait({ content: '左下旧', duration: 0, placement: 'bottom-left' })
    await openAndWait({ content: '左下新', duration: 0, placement: 'bottom-left' })
    const all = roots()
    expect(all).toHaveLength(2)
    expect(all[0].classList.contains('xf-notification--top-right')).toBe(true)
    const bottom = all[1].textContent ?? ''
    expect(bottom.indexOf('左下新')).toBeGreaterThan(bottom.indexOf('左下旧'))
  })

  it('closeAll clears every notification', async () => {
    await openAndWait({ content: '一' })
    await openAndWait({ content: '二', duration: 0 })
    notification.closeAll()
    await nextTick()
    expect(items()).toHaveLength(0)
  })

  it('emits click through the configured callback', async () => {
    const seen: number[] = []
    await openAndWait({ content: '点我', duration: 0, onClick: (nid) => seen.push(nid) })
    items()[0].click()
    expect(seen.length).toBe(1)
  })
})
