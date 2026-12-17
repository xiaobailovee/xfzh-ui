import XfLogViewer from './LogViewer.vue'

export { XfLogViewer }
export { LOG_LEVELS, LOG_LEVEL_LABELS, detectLogLevel, filterLogs, normalizeLogs, parseLogLine } from './log-viewer'
export type {
  XfLogEntry,
  XfLogLevel,
  XfLogViewerProps,
  XfParsedLogLine,
} from './log-viewer'
export default XfLogViewer
