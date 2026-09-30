import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import XfCarousel from './Carousel.vue'
import XfCarouselItem from './CarouselItem.vue'

const Slides = {
  components: { XfCarouselItem },
  template: `
    <xf-carousel-item><div class="slide">第一张</div></xf-carousel-item>
    <xf-carousel-item><div class="slide">第二张</div></xf-carousel-item>
    <xf-carousel-item><div class="slide">第三张</div></xf-carousel-item>
  `,
}

const mounted: Array<{ unmount: () => void }> = []

function mountCarousel(props: Record<string, unknown> = {}) {
  const wrapper = mount(XfCarousel, {
    props: { height: 120, ...props },
    slots: { default: Slides },
    attachTo: document.body,
  })
  mounted.push(wrapper)
  return wrapper
}

async function mountedCarousel(props: Record<string, unknown> = {}) {
  const wrapper = mountCarousel(props)
  await nextTick()
  return wrapper
}

/** seamless 用真实的子组件写法挂载，保证插槽里是幻灯片 vnode 数组 */
const SeamlessHost = {
  components: { XfCarousel, XfCarouselItem },
  props: ['carouselProps'],
  emits: ['change', 'update:activeIndex'],
  template: `
    <xf-carousel v-bind="carouselProps" :height="120"
      @change="$emit('change', $event)"
      @update:active-index="$emit('update:activeIndex', $event)">
      <xf-carousel-item><div class="slide">第一张</div></xf-carousel-item>
      <xf-carousel-item><div class="slide">第二张</div></xf-carousel-item>
      <xf-carousel-item><div class="slide">第三张</div></xf-carousel-item>
    </xf-carousel>
  `,
}

async function mountedSeamless(props: Record<string, unknown> = {}) {
  const wrapper = mount(SeamlessHost, {
    props: { carouselProps: { seamless: true, ...props } },
    attachTo: document.body,
  })
  mounted.push(wrapper)
  await nextTick()
  return wrapper
}

function items() {
  return Array.from(
    document.body.querySelectorAll<HTMLElement>('.xf-carousel__item:not([data-xf-carousel-clone])'),
  )
}

function activeIndex() {
  return items().findIndex((item) => item.classList.contains('is-active'))
}

function track() {
  return document.body.querySelector<HTMLElement>('.xf-carousel__track')!
}

function indicators() {
  return Array.from(document.body.querySelectorAll<HTMLElement>('.xf-carousel__indicator'))
}

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  mounted.splice(0).forEach((wrapper) => wrapper.unmount())
  vi.useRealTimers()
})

describe('XfCarousel', () => {
  it('renders items and marks the first as active', async () => {
    await mountedCarousel()
    expect(items()).toHaveLength(3)
    expect(activeIndex()).toBe(0)
    expect(track()?.style.transform).toContain('translateX(calc(0%')
    expect(document.body.querySelector<HTMLElement>('.xf-carousel')?.style.height).toBe('120px')
  })

  it('switches slides via indicators and emits change', async () => {
    const wrapper = await mountedCarousel()
    indicators()[2].click()
    await nextTick()
    expect(activeIndex()).toBe(2)
    expect(track()?.style.transform).toContain('-200%')
    expect(wrapper.emitted('update:activeIndex')?.[0]).toEqual([2])
    expect(wrapper.emitted('change')?.[0]).toEqual([2])
  })

  it('navigates with arrows and wraps with loop', async () => {
    const wrapper = await mountedCarousel()
    const next = document.body.querySelector<HTMLButtonElement>('[data-direction="next"]')!
    next.click()
    await nextTick()
    expect(activeIndex()).toBe(1)
    next.click()
    await nextTick()
    next.click()
    await nextTick()
    expect(activeIndex()).toBe(0)
    const prev = document.body.querySelector<HTMLButtonElement>('[data-direction="prev"]')!
    prev.click()
    await nextTick()
    expect(activeIndex()).toBe(2)
    expect(wrapper.emitted('change')?.length).toBe(4)
  })

  it('stops at the edge when loop is false', async () => {
    await mountedCarousel({ loop: false })
    const prev = document.body.querySelector<HTMLButtonElement>('[data-direction="prev"]')!
    prev.click()
    await nextTick()
    expect(activeIndex()).toBe(0)
  })

  it('advances automatically and pauses on hover', async () => {
    await mountedCarousel({ autoplay: true, interval: 1000 })
    vi.advanceTimersByTime(1000)
    await nextTick()
    expect(activeIndex()).toBe(1)
    vi.advanceTimersByTime(2000)
    await nextTick()
    expect(activeIndex()).toBe(0)

    const root = document.body.querySelector<HTMLElement>('.xf-carousel')!
    root.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }))
    vi.advanceTimersByTime(3000)
    await nextTick()
    expect(activeIndex()).toBe(0)
  })

  it('supports controlled activeIndex', async () => {
    const wrapper = await mountedCarousel({ activeIndex: 1 })
    expect(activeIndex()).toBe(1)
    await wrapper.setProps({ activeIndex: 2 })
    await nextTick()
    expect(activeIndex()).toBe(2)
    expect(track()?.style.transform).toContain('-200%')
  })

  it('hides arrows when arrow is never', async () => {
    await mountedCarousel({ arrow: 'never' })
    expect(document.body.querySelector('.xf-carousel__arrow')).toBeNull()
  })

  it('applies fade effect classes', async () => {
    await mountedCarousel({ effect: 'fade' })
    const root = document.body.querySelector('.xf-carousel')!
    expect(root.classList.contains('xf-carousel--fade')).toBe(true)
    const actives = items().filter((item) => item.classList.contains('is-active'))
    expect(actives).toHaveLength(1)
    expect(actives[0].textContent).toContain('第一张')
  })

  it('marks neighbours in cover effect', async () => {
    await mountedCarousel({ effect: 'cover' })
    const root = document.body.querySelector('.xf-carousel')!
    expect(root.classList.contains('xf-carousel--cover')).toBe(true)
    expect(items()[1].classList.contains('is-next')).toBe(true)
    indicators()[1].click()
    await nextTick()
    expect(items()[0].classList.contains('is-prev')).toBe(true)
    expect(items()[2].classList.contains('is-next')).toBe(true)
    expect(items()[1].classList.contains('is-active')).toBe(true)
  })

  it('rotates items in card effect', async () => {
    await mountedCarousel({ effect: 'card' })
    const root = document.body.querySelector('.xf-carousel')!
    expect(root.classList.contains('xf-carousel--card')).toBe(true)
    const first = items()[0]
    expect(first.style.transform).toContain('rotateY(0.000deg)')
    expect(items()[1].style.transform).toContain('rotateY(120.000deg)')
    expect(track()?.style.transform).toBe('rotateY(0.000deg)')
    indicators()[1].click()
    await nextTick()
    expect(track()?.style.transform).toBe('rotateY(-120.000deg)')
  })

  it('switches indicator shape classes', async () => {
    const drop = (wrapper: { unmount: () => void }) => {
      wrapper.unmount()
      const index = mounted.indexOf(wrapper)
      if (index >= 0) mounted.splice(index, 1)
    }
    const dotWrapper = await mountedCarousel({ indicatorShape: 'dot' })
    expect(dotWrapper.element.classList.contains('xf-carousel--indicator-dot')).toBe(true)
    drop(dotWrapper)

    const numberWrapper = await mountedCarousel({ indicatorShape: 'number' })
    expect(numberWrapper.element.classList.contains('xf-carousel--indicator-number')).toBe(true)
    expect(indicators()[0].textContent).toBe('1')
    drop(numberWrapper)

    const noneWrapper = await mountedCarousel({ indicatorShape: 'none' })
    expect(noneWrapper.element.querySelector('.xf-carousel__indicators')).toBeNull()
    drop(noneWrapper)
  })

  it('renders head and tail clones in seamless mode', async () => {
    await mountedSeamless()
    const clones = [...document.querySelectorAll('[data-xf-carousel-clone]')]
    expect(clones).toHaveLength(2)
    expect(clones.map((el) => el.textContent?.trim())).toEqual(['第三张', '第一张'])
  })

  it('wraps seamlessly from last to first', async () => {
    const wrapper = await mountedSeamless()
    const next = document.body.querySelector<HTMLButtonElement>('[data-direction="next"]')!
    next.click()
    await nextTick()
    next.click()
    await nextTick()
    expect(activeIndex()).toBe(2)
    expect(track()?.style.transform).toContain('-200%')

    next.click()
    await nextTick()
    expect(wrapper.emitted('update:activeIndex')?.at(-1)).toEqual([0])
    expect(track()?.style.transform).toContain('-300%')

    vi.advanceTimersByTime(400)
    await nextTick()
    expect(track()?.style.transform).toBe('translateX(calc(0% + 0px))')
    expect(activeIndex()).toBe(0)
  })

  it('wraps seamlessly backwards from first to last', async () => {
    const wrapper = await mountedSeamless()
    const prev = document.body.querySelector<HTMLButtonElement>('[data-direction="prev"]')!
    prev.click()
    await nextTick()
    expect(wrapper.emitted('update:activeIndex')?.[0]).toEqual([2])
    expect(track()?.style.transform).toContain('100%')

    vi.advanceTimersByTime(400)
    await nextTick()
    expect(track()?.style.transform).toContain('-200%')
    expect(activeIndex()).toBe(2)
  })
})
