export const DEFAULT_PAGE_SIZE = 10
export const DEFAULT_PAGE_SIZES = [10, 20, 50, 100]

export function mergePageSizes(options: number[] | undefined, size: number) {
  const next = new Set(options?.length ? options : DEFAULT_PAGE_SIZES)
  if (Number.isFinite(size) && size > 0) next.add(size)
  return [...next].sort((a, b) => a - b)
}

export function pageCountOf(total: number, pageSize: number) {
  return Math.max(1, Math.ceil(Math.max(0, total) / Math.max(1, pageSize)))
}

export function pageListOf(count: number, current: number) {
  const pages: number[] = []
  for (let i = 1; i <= count; i += 1) {
    if (i === 1 || i === count || Math.abs(i - current) <= 2) pages.push(i)
  }
  return pages
}
