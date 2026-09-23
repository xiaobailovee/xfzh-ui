import { useConfig } from './useConfig'

export function useNamespace(block: string) {
  const config = useConfig()

  const b = () => `${config.value.prefix}-${block}`
  const e = (element: string) => `${b()}__${element}`
  const m = (modifier: string) => `${b()}--${modifier}`
  const em = (element: string, modifier: string) => `${e(element)}--${modifier}`
  function is(name: string, state?: boolean) {
    const enabled = arguments.length < 2 ? true : Boolean(state)
    return enabled ? `is-${name}` : ''
  }

  return { b, e, m, em, is }
}
