import XfImageCropper from './ImageCropper.vue'

export { XfImageCropper }
export { clamp, clampOffset, computeSourceRect, coverScale, cropBoxSize, outputSize } from './image-cropper'
export type {
  XfCropPoint,
  XfImageCropResult,
  XfImageCropperFormat,
  XfImageCropperProps,
  XfImageCropperShape,
} from './image-cropper'
export default XfImageCropper
