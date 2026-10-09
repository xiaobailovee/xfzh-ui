import { describe, expect, it } from 'vitest'
import { iconOf, modalPropsOf } from './confirm'

describe('confirm helpers', () => {
  it('maps type to icons and danger ok button', () => {
    expect(iconOf('danger')).toBe('error')
    expect(iconOf('success')).toBe('success')
    expect(modalPropsOf({ type: 'danger' }).okType).toBe('danger')
    expect(modalPropsOf({ type: 'info' }).size).toBe('sm')
  })
})
