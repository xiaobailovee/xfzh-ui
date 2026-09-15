import type { XfSize } from '../../composables/useConfig'

export interface XfPaginationProps {
  current?: number
  pageSize?: number
  total?: number
  pageSizeOptions?: number[]
  showSizeChanger?: boolean
  showQuickJumper?: boolean
  showTotal?: boolean
  hideOnSinglePage?: boolean
  simple?: boolean
  disabled?: boolean
  size?: XfSize
}
