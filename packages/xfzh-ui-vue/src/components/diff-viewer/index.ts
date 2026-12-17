import XfDiffViewer from './DiffViewer.vue'

export { XfDiffViewer }
export { collapseContext, diffLines, diffStats, diffWords, normalizeDiffInput } from './diff-viewer'
export type {
  XfDiffChunk,
  XfDiffMode,
  XfDiffRow,
  XfDiffSegment,
  XfDiffViewerProps,
} from './diff-viewer'
export default XfDiffViewer
