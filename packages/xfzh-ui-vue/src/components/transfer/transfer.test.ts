import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { describe, expect, it } from 'vitest'
import XfTransfer from './Transfer.vue'

const data = [
  { key: 'a', label: '苹果', description: '红色' },
  { key: 'b', label: '香蕉' },
  { key: 'c', label: '橙子' },
  { key: 'd', label: '葡萄', disabled: true },
]

const mountTransfer = (props: Record<string, unknown> = {}) =>
  mount(XfTransfer, { props: { data, ...props } })

const panels = (wrapper: ReturnType<typeof mountTransfer>) => wrapper.findAll('.xf-transfer__panel')
const itemsIn = (wrapper: ReturnType<typeof mountTransfer>, side: number) =>
  Array.from(panels(wrapper)[side].element.querySelectorAll('.xf-transfer__item')) as HTMLElement[]
const moveButtons = (wrapper: ReturnType<typeof mountTransfer>) =>
  Array.from(wrapper.element.querySelectorAll('.xf-transfer__ops button')) as HTMLButtonElement[]

describe('XfTransfer', () => {
  it('splits the data into the two panels by the model value', () => {
    const wrapper = mountTransfer({ modelValue: ['b'] })
    expect(itemsIn(wrapper, 0).map((item) => item.textContent)).toEqual(['苹果红色', '橙子', '葡萄'])
    expect(itemsIn(wrapper, 1).map((item) => item.textContent)).toEqual(['香蕉'])
  })

  it('shows the default titles and the checked counts', () => {
    const wrapper = mountTransfer({ modelValue: ['b'] })
    const headers = wrapper.findAll('.xf-transfer__head')
    expect(headers[0].text()).toContain('可选项')
    expect(headers[1].text()).toContain('已选项')
    expect(headers[0].text()).toContain('0/3')
    expect(headers[1].text()).toContain('0/1')
  })

  it('honours custom titles', () => {
    const wrapper = mountTransfer({ titles: ['待选', '已选'] })
    expect(panels(wrapper)[0].text()).toContain('待选')
    expect(panels(wrapper)[1].text()).toContain('已选')
  })

  it('moves checked items to the right and reports the direction', async () => {
    const wrapper = mountTransfer()
    await wrapper.vm.$nextTick()
    itemsIn(wrapper, 0)[0].click()          // 苹果
    await nextTick()
    expect(panels(wrapper)[0].text()).toContain('1/4')

    moveButtons(wrapper)[0].click()         // →
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['a']])
    expect(wrapper.emitted('change')?.[0]).toEqual([['a'], 'right', ['a']])
  })

  it('moves checked items back to the left', async () => {
    const wrapper = mountTransfer({ modelValue: ['a', 'b'] })
    itemsIn(wrapper, 1)[0].click()          // 苹果
    await nextTick()
    moveButtons(wrapper)[1].click()         // ←
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['b']])
    expect(wrapper.emitted('change')?.[0]).toEqual([['b'], 'left', ['a']])
  })

  it('disables the arrows when nothing is checked', async () => {
    const wrapper = mountTransfer({ modelValue: ['a'] })
    await nextTick()
    expect(moveButtons(wrapper)[0].disabled).toBe(true)
    expect(moveButtons(wrapper)[1].disabled).toBe(true)

    itemsIn(wrapper, 0)[0].click()
    await nextTick()
    expect(moveButtons(wrapper)[0].disabled).toBe(false)
  })

  it('hides the left arrow in one-way mode and locks the right panel', () => {
    const wrapper = mountTransfer({ modelValue: ['a'], oneWay: true })
    expect(moveButtons(wrapper)).toHaveLength(1)
    expect(itemsIn(wrapper, 1)[0].disabled).toBe(true)
  })

  it('never checks a disabled item', async () => {
    const wrapper = mountTransfer()
    const grape = itemsIn(wrapper, 0).find((item) => item.textContent?.includes('葡萄'))!
    expect(grape.disabled).toBe(true)
    grape.click()
    await nextTick()
    expect(panels(wrapper)[0].text()).toContain('0/4')
  })

  it('filters each panel independently', async () => {
    const wrapper = mountTransfer({ modelValue: ['b'], showSearch: true })
    const [leftSearch, rightSearch] = wrapper.findAll('.xf-transfer__search')
    expect(leftSearch.attributes('placeholder')).toBe('搜索')

    await leftSearch.setValue('橙')
    await nextTick()
    expect(itemsIn(wrapper, 0).map((item) => item.textContent)).toEqual(['橙子'])

    await rightSearch.setValue('苹')
    await nextTick()
    expect(itemsIn(wrapper, 1)).toHaveLength(0)      // 苹果 is on the left
  })

  it('matches the description as well as the label', async () => {
    const wrapper = mountTransfer({ showSearch: true })
    await wrapper.findAll('.xf-transfer__search')[0].setValue('红色')
    await nextTick()
    expect(itemsIn(wrapper, 0).map((item) => item.textContent)).toEqual(['苹果红色'])
  })

  it('says 无数据 when a panel is empty or filtered out', async () => {
    const wrapper = mountTransfer({ showSearch: true })
    await wrapper.findAll('.xf-transfer__search')[1].setValue('zzz')
    await nextTick()
    expect(panels(wrapper)[1].text()).toContain('无数据')
  })

  it('does nothing at all when disabled', async () => {
    const wrapper = mountTransfer({ disabled: true })
    itemsIn(wrapper, 0)[0].click()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
    expect(wrapper.classes()).toContain('is-disabled')
    expect(moveButtons(wrapper).every((button) => button.disabled)).toBe(true)
  })

  it('does not move a disabled item even if it were checked', async () => {
    // 葡萄 is disabled, so it can never enter the checked bucket; the guard is repeated
    // on the move itself, which this covers by checking nothing leaves.
    const wrapper = mountTransfer()
    itemsIn(wrapper, 0).find((item) => item.textContent?.includes('葡萄'))!.click()
    await nextTick()
    moveButtons(wrapper)[0].click()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
  })

  it('keeps the order of the model value on the right', () => {
    const wrapper = mountTransfer({ modelValue: ['c', 'a'] })
    expect(itemsIn(wrapper, 1).map((item) => item.textContent)).toEqual(['橙子', '苹果红色'])
  })
})
