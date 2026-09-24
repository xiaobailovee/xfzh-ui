export interface XfTransferItem {
  key: string | number
  label: string
  disabled?: boolean
  description?: string
}

export interface XfTransferProps {
  modelValue?: Array<string | number>
  data?: XfTransferItem[]
  titles?: [string, string]
  showSearch?: boolean
  disabled?: boolean
  filterPlaceholder?: string
  oneWay?: boolean
}
