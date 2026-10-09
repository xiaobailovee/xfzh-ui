import type { XfQrcodeLevel } from './qrcode'

/**
 * 用一个很小的、可预测的位图占位，保证在没有原生编码器时组件仍能渲染结构。
 * 浏览器环境优先走 qrcode 包的 create()；测试可注入。
 */
export function fallbackMatrix(value: string, level: XfQrcodeLevel) {
  const seed = Array.from(`${value}|${level}`).reduce((sum, char) => sum + char.charCodeAt(0), 0)
  const size = 21
  const data: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false))
  function finder(row: number, col: number) {
    for (let r = 0; r < 7; r += 1) {
      for (let c = 0; c < 7; c += 1) {
        data[row + r][col + c] = r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4)
      }
    }
  }
  finder(0, 0)
  finder(0, 14)
  finder(14, 0)
  for (let i = 8; i < 13; i += 1) {
    data[6][i] = i % 2 === 0
    data[i][6] = i % 2 === 0
  }
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (r < 9 && c < 9) continue
      if (r < 9 && c > 11) continue
      if (r > 11 && c < 9) continue
      data[r][c] = ((r * 17 + c * 13 + seed) & 3) === 0
    }
  }
  return {
    size,
    get: (row: number, col: number) => Boolean(data[row]?.[col]),
  }
}
