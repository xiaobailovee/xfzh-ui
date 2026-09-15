import { useConfig } from './useConfig'

let seed = 0

export function useZIndex() {
  const config = useConfig()

  const next = () => {
    seed += 1
    return config.value.zIndex + seed
  }

  return { next }
}

export function resetZIndex() {
  seed = 0
}
