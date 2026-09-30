import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import XfTour from './Tour.vue'

const STEPS = [
  { target: '#step-target', title: '第一步', description: '点这里开始' },
  { target: '#step-target', title: '第二步', description: '在这里输入' },
  { title: '完成', description: '引导结束' },
]

const mounted: Array<{ unmount: () => void }> = []

function mountTour(props: Record<string, unknown> = {}) {
  const wrapper = mount(XfTour, {
    props: { steps: STEPS, ...props },
    attachTo: document.body,
  })
  mounted.push(wrapper)
  return wrapper
}

function drop(wrapper: { unmount: () => void }) {
  wrapper.unmount()
  const index = mounted.indexOf(wrapper)
  if (index >= 0) mounted.splice(index, 1)
}

function card() {
  return document.body.querySelector('.xf-tour__card') as HTMLElement | null
}

function actionButton(label: string) {
  return [...document.body.querySelectorAll<HTMLButtonElement>('.xf-tour__actions .xf-button')].find(
    (button) => button.textContent?.includes(label),
  )
}

afterEach(() => {
  mounted.splice(0).forEach((wrapper) => wrapper.unmount())
})

describe('XfTour', () => {
  it('does not render when closed and shows the first step when opened', async () => {
    const wrapper = mountTour()
    expect(document.body.querySelector('.xf-tour')).toBeNull()
    await wrapper.setProps({ modelValue: true })
    await nextTick()
    expect(card()?.textContent).toContain('第一步')
    expect(card()?.textContent).toContain('1 / 3')
    expect(card()?.textContent).toContain('点这里开始')
  })

  it('navigates steps and emits change events', async () => {
    const wrapper = mountTour({ modelValue: true })
    await nextTick()
    actionButton('下一步')!.click()
    await nextTick()
    expect(card()?.textContent).toContain('第二步')
    expect(card()?.textContent).toContain('2 / 3')
    expect(wrapper.emitted('update:current')?.[0]).toEqual([1])
    expect(wrapper.emitted('change')?.[0]).toEqual([1])

    expect(actionButton('上一步')).toBeTruthy()
    actionButton('上一步')!.click()
    await nextTick()
    expect(card()?.textContent).toContain('第一步')
  })

  it('hides the prev button on the first step', async () => {
    mountTour({ modelValue: true })
    await nextTick()
    expect(actionButton('上一步')).toBeUndefined()
    expect(actionButton('下一步')).toBeTruthy()
  })

  it('finishes on the last step and closes', async () => {
    const wrapper = mountTour({ modelValue: true, current: 2 })
    await nextTick()
    expect(card()?.textContent).toContain('完成')
    actionButton('完成')!.click()
    await nextTick()
    expect(wrapper.emitted('finish') ?? []).toHaveLength(1)
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([false])
    expect(wrapper.emitted('close') ?? []).toHaveLength(1)
  })

  it('centers the card for steps without target', async () => {
    const wrapper = mountTour({ modelValue: true, current: 2 })
    await nextTick()
    expect(card()?.classList.contains('is-center')).toBe(true)
    expect(document.body.querySelector('.xf-tour__hole')).toBeNull()
    wrapper.unmount()

    // jsdom 里目标没有尺寸，挖孔降级为居中卡片，内容仍然正常
    const withTarget = mountTour({ modelValue: true })
    await nextTick()
    expect(document.body.querySelector('.xf-tour__hole')).toBeNull()
    expect(card()?.textContent).toContain('第一步')
    withTarget.unmount()
  })

  it('restarts from the first step when reopened uncontrolled', async () => {
    const wrapper = mountTour({ modelValue: true })
    await nextTick()
    actionButton('下一步')!.click()
    await nextTick()
    actionButton('下一步')!.click()
    await nextTick()
    expect(card()?.textContent).toContain('3 / 3')

    await wrapper.setProps({ modelValue: false })
    await nextTick()
    await wrapper.setProps({ modelValue: true })
    await nextTick()
    expect(card()?.textContent).toContain('1 / 3')
    expect(card()?.textContent).toContain('第一步')
  })

  it('renders without mask when mask is false', async () => {
    mountTour({ modelValue: true, mask: false })
    await nextTick()
    expect(document.body.querySelector('.xf-tour__mask')).toBeNull()
  })
})
