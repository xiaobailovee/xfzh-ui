export type XfImageCropperFormat = 'png' | 'jpeg' | 'webp'
export type XfImageCropperShape = 'rect' | 'round'

export interface XfImageCropResult {
  /** 裁剪后的 Blob */
  blob: Blob | null
  /** data URL */
  dataUrl: string
  /** 裁剪区域在源图中的像素坐标 */
  source: { x: number; y: number; width: number; height: number }
}

export interface XfImageCropperProps {
  /** 图片地址（同源或支持 CORS 的地址才能导出） */
  src?: string
  /** 裁剪框宽高比，默认 1（正方形） */
  aspectRatio?: number
  /** 裁剪框形状 */
  shape?: XfImageCropperShape
  /** 容器宽度（像素） */
  width?: number | string
  /** 容器高度（像素） */
  height?: number | string
  /** 输出图片宽度；不传按原图裁剪区域宽度 */
  outputWidth?: number
  /** 输出图片高度；不传按比例等比缩放 */
  outputHeight?: number
  /** 输出格式 */
  format?: XfImageCropperFormat
  /** 输出质量（0-1），jpeg / webp 有效 */
  quality?: number
  /** 最小缩放倍数 */
  minZoom?: number
  /** 最大缩放倍数 */
  maxZoom?: number
  /** 禁用交互 */
  disabled?: boolean
  /** 上传按钮文案，传空字符串隐藏 */
  uploadText?: string
  /** 接受的文件类型 */
  accept?: string
  /** 裁剪框占容器短边的比例（0.3 - 0.95），默认 0.72 */
  cropRatio?: number
}

export interface XfCropPoint {
  x: number
  y: number
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

/** 计算图片在容器中的基础尺寸（cover 方式铺满容器） */
export function coverScale(
  imageWidth: number,
  imageHeight: number,
  containerWidth: number,
  containerHeight: number,
): number {
  if (imageWidth <= 0 || imageHeight <= 0) return 1
  return Math.max(containerWidth / imageWidth, containerHeight / imageHeight)
}

/** 计算裁剪框在容器中的尺寸与位置（居中） */
export function cropBoxSize(
  containerWidth: number,
  containerHeight: number,
  aspectRatio: number,
  cropRatio: number,
): { width: number; height: number; left: number; top: number } {
  const ratio = aspectRatio > 0 ? aspectRatio : 1
  const factor = clamp(cropRatio, 0.2, 0.98)
  const maxW = containerWidth * factor
  const maxH = containerHeight * factor
  let width = maxW
  let height = width / ratio
  if (height > maxH) {
    height = maxH
    width = height * ratio
  }
  width = Math.max(1, Math.round(width))
  height = Math.max(1, Math.round(height))
  return {
    width,
    height,
    left: Math.round((containerWidth - width) / 2),
    top: Math.round((containerHeight - height) / 2),
  }
}

/**
 * 由缩放、位移与裁剪框计算源图上的裁剪区域（自然像素坐标）。
 * offset 为图片相对容器中心的位移（与图片显示尺寸同坐标系）。
 */
export function computeSourceRect(options: {
  imageWidth: number
  imageHeight: number
  containerWidth: number
  containerHeight: number
  zoom: number
  offsetX: number
  offsetY: number
  crop: { left: number; top: number; width: number; height: number }
}): { x: number; y: number; width: number; height: number } {
  const { imageWidth, imageHeight, containerWidth, containerHeight, zoom, offsetX, offsetY, crop } = options
  const base = coverScale(imageWidth, imageHeight, containerWidth, containerHeight)
  const scale = base * zoom
  const displayW = imageWidth * scale
  const displayH = imageHeight * scale
  const imgLeft = (containerWidth - displayW) / 2 + offsetX
  const imgTop = (containerHeight - displayH) / 2 + offsetY
  const sx = (crop.left - imgLeft) / scale
  const sy = (crop.top - imgTop) / scale
  const sw = crop.width / scale
  const sh = crop.height / scale
  return {
    x: clamp(sx, 0, Math.max(0, imageWidth)),
    y: clamp(sy, 0, Math.max(0, imageHeight)),
    width: clamp(sw, 1, imageWidth),
    height: clamp(sh, 1, imageHeight),
  }
}

/** 限制拖动范围，避免图片完全移出裁剪框 */
export function clampOffset(
  offsetX: number,
  offsetY: number,
  imageWidth: number,
  imageHeight: number,
  containerWidth: number,
  containerHeight: number,
  zoom: number,
  crop: { left: number; top: number; width: number; height: number },
): { x: number; y: number } {
  const base = coverScale(imageWidth, imageHeight, containerWidth, containerHeight)
  const scale = base * zoom
  const displayW = imageWidth * scale
  const displayH = imageHeight * scale
  // 裁剪框在容器内的中心
  const cropCenterX = crop.left + crop.width / 2
  const cropCenterY = crop.top + crop.height / 2
  // 图片中心所需的位移范围：让图片始终覆盖裁剪框
  const halfW = displayW / 2
  const halfH = displayH / 2
  const offsetFromCenter = (cropCenterX - containerWidth / 2)
  const offsetFromCenterY = (cropCenterY - containerHeight / 2)
  const rangeX = Math.max(0, halfW - crop.width / 2)
  const rangeY = Math.max(0, halfH - crop.height / 2)
  const minX = offsetFromCenter - rangeX
  const maxX = offsetFromCenter + rangeX
  const minY = offsetFromCenterY - rangeY
  const maxY = offsetFromCenterY + rangeY
  return {
    x: rangeX === 0 ? offsetFromCenter : clamp(offsetX, minX, maxX),
    y: rangeY === 0 ? offsetFromCenterY : clamp(offsetY, minY, maxY),
  }
}

export function outputSize(
  source: { width: number; height: number },
  outputWidth?: number,
  outputHeight?: number,
): { width: number; height: number } {
  const sw = Math.max(1, Math.round(source.width))
  const sh = Math.max(1, Math.round(source.height))
  if (outputWidth && outputHeight) return { width: Math.round(outputWidth), height: Math.round(outputHeight) }
  if (outputWidth) return { width: Math.round(outputWidth), height: Math.max(1, Math.round((outputWidth * sh) / sw)) }
  if (outputHeight) return { width: Math.max(1, Math.round((outputHeight * sw) / sh)), height: Math.round(outputHeight) }
  return { width: sw, height: sh }
}

export function toCssSize(value: number | string | undefined, fallback: string): string {
  if (value == null || value === '') return fallback
  return typeof value === 'number' ? `${value}px` : String(value)
}
