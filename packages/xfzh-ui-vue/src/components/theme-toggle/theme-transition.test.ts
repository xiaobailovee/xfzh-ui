import { afterEach, describe, expect, it } from 'vitest'
import {
  XF_THEME_TRANSITION_META,
  XF_THEME_TRANSITIONS,
  themeTransitionKeyframes,
  transitionTheme,
} from '../../composables/theme-transition'

describe('themeTransitionKeyframes', () => {
  const viewport = { width: 100, height: 100 }

  it('expands a circle from the given origin', () => {
    const frames = themeTransitionKeyframes('circle-click', { x: 0, y: 0 }, viewport)
    expect(frames?.[0]).toEqual({ clipPath: 'circle(0px at 0px 0px)' })
    expect(frames?.[1]).toEqual({ clipPath: `circle(${Math.hypot(100, 100)}px at 0px 0px)` })
  })

  it('wipes from top, bottom, left and right', () => {
    expect(themeTransitionKeyframes('wipe-down', { x: 0, y: 0 }, viewport)?.[0]).toEqual({
      clipPath: 'inset(0 0 100% 0)',
    })
    expect(themeTransitionKeyframes('wipe-up', { x: 0, y: 0 }, viewport)?.[0]).toEqual({
      clipPath: 'inset(100% 0 0 0)',
    })
    expect(themeTransitionKeyframes('wipe-right', { x: 0, y: 0 }, viewport)?.[0]).toEqual({
      clipPath: 'inset(0 100% 0 0)',
    })
    expect(themeTransitionKeyframes('wipe-left', { x: 0, y: 0 }, viewport)?.[0]).toEqual({
      clipPath: 'inset(0 0 0 100%)',
    })
  })

  it('uses a diagonal polygon from the top-left corner', () => {
    const frames = themeTransitionKeyframes('wipe-diagonal', { x: 0, y: 0 }, viewport)
    expect(frames?.[0]).toEqual({ clipPath: 'polygon(0 0, 0 0, 0 0)' })
    expect(frames?.[1]).toEqual({ clipPath: 'polygon(0 0, 220% 0, 0 220%)' })
  })

  it('covers the other three diagonal corners', () => {
    expect(themeTransitionKeyframes('wipe-diagonal-tr', { x: 0, y: 0 }, viewport)?.[1]).toEqual({
      clipPath: 'polygon(100% 0, -120% 0, 100% 220%)',
    })
    expect(themeTransitionKeyframes('wipe-diagonal-bl', { x: 0, y: 0 }, viewport)?.[1]).toEqual({
      clipPath: 'polygon(0 100%, 0 -120%, 220% 100%)',
    })
    expect(themeTransitionKeyframes('wipe-diagonal-br', { x: 0, y: 0 }, viewport)?.[1]).toEqual({
      clipPath: 'polygon(100% 100%, -120% 100%, 100% -120%)',
    })
  })

  it('opens from the center like doors, a diamond, a rectangle and a cross', () => {
    expect(themeTransitionKeyframes('doors', { x: 0, y: 0 }, viewport)?.[0]).toEqual({
      clipPath: 'inset(0 50% 0 50%)',
    })
    expect(themeTransitionKeyframes('doors-y', { x: 0, y: 0 }, viewport)?.[0]).toEqual({
      clipPath: 'inset(50% 0 50% 0)',
    })
    expect(themeTransitionKeyframes('diamond', { x: 0, y: 0 }, viewport)?.[0]).toEqual({
      clipPath: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)',
    })
    expect(themeTransitionKeyframes('rect', { x: 0, y: 0 }, viewport)?.[0]).toEqual({
      clipPath: 'inset(50%)',
    })
    expect(themeTransitionKeyframes('cross', { x: 0, y: 0 }, viewport)?.[1]).toEqual({
      clipPath: 'polygon(0 0, 100% 0, 100% 0, 100% 0, 100% 100%, 100% 100%, 100% 100%, 0 100%, 0 100%, 0 100%, 0 0, 0 0)',
    })
  })

  it('spins a circle for vortex and leaves mask modes to CSS', () => {
    const frames = themeTransitionKeyframes('vortex', { x: 50, y: 50 }, viewport)
    expect(frames?.[0]).toEqual({ clipPath: 'circle(0px at 50px 50px)', transform: 'rotate(-90deg)' })
    expect(themeTransitionKeyframes('grid', { x: 0, y: 0 }, viewport)).toBeNull()
    expect(themeTransitionKeyframes('pinwheel', { x: 0, y: 0 }, viewport)).toBeNull()
    expect(themeTransitionKeyframes('sweep', { x: 0, y: 0 }, viewport)).toBeNull()
    expect(themeTransitionKeyframes('corners', { x: 0, y: 0 }, viewport)).toBeNull()
  })

  it('opens horizontal blinds with a matching polygon', () => {
    const frames = themeTransitionKeyframes('blinds', { x: 0, y: 0 }, viewport)
    expect(frames?.[0]?.clipPath).toMatch(/^polygon\(/)
    expect(frames?.[1]?.clipPath).toContain('100% 100%')
  })

  it('fades by opacity and skips none', () => {
    expect(themeTransitionKeyframes('fade', { x: 0, y: 0 }, viewport)?.[0]).toEqual({ opacity: 0 })
    expect(themeTransitionKeyframes('none', { x: 0, y: 0 }, viewport)).toBeNull()
  })
})

describe('XF_THEME_TRANSITION_META', () => {
  it('lists every transition with a label and description', () => {
    expect(XF_THEME_TRANSITION_META.map((item) => item.mode)).toEqual(XF_THEME_TRANSITIONS)
    expect(XF_THEME_TRANSITION_META.every((item) => item.label && item.desc)).toBe(true)
  })
})

describe('transitionTheme', () => {
  afterEach(() => {
    document.documentElement.removeAttribute('data-theme')
  })

  it('applies theme immediately when view transitions are unavailable', async () => {
    document.documentElement.setAttribute('data-theme', 'light')
    await transitionTheme('dark', { mode: 'circle-click' })
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
  })
})
