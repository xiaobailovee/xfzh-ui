import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'
import XfSteps from './Steps.vue'
import XfStep from './Step.vue'
import { resolveStepStatus } from './steps'

describe('steps helpers', () => {
  it('resolves wait / process / finish', () => {
    expect(resolveStepStatus(0, 1, undefined, 'process')).toBe('finish')
    expect(resolveStepStatus(1, 1, undefined, 'process')).toBe('process')
    expect(resolveStepStatus(2, 1, undefined, 'process')).toBe('wait')
    expect(resolveStepStatus(1, 1, 'error', 'process')).toBe('error')
  })
})

describe('XfSteps', () => {
  it('renders items and marks the current step', () => {
    const wrapper = mount(XfSteps, {
      props: {
        current: 1,
        items: [
          { title: '填写' },
          { title: '确认' },
          { title: '完成' },
        ],
      },
    })
    const steps = wrapper.findAll('.xf-step')
    expect(steps).toHaveLength(3)
    expect(steps[0].classes()).toContain('xf-step--finish')
    expect(steps[1].classes()).toContain('xf-step--process')
    expect(steps[2].classes()).toContain('xf-step--wait')
  })

  it('emits change when a clickable step is selected', async () => {
    const Comp = defineComponent({
      setup() {
        return () =>
          h(XfSteps, { modelValue: 0 }, () => [
            h(XfStep, { title: '一' }),
            h(XfStep, { title: '二' }),
          ])
      },
    })
    const wrapper = mount(Comp)
    await wrapper.findAll('.xf-step')[1].trigger('click')
    expect(wrapper.findComponent(XfSteps).emitted('change')?.[0]).toEqual([1])
  })
})
