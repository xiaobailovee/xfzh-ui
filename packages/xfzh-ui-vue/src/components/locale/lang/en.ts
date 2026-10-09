import type { XfLocale } from './zh-CN'

export const en: XfLocale = {
  locale: 'en',
  empty: { description: 'No data' },
  table: { emptyText: 'No data', sumText: 'Total' },
  pagination: {
    total: '{total} in total',
    pageSize: '{size} / page',
    goto: 'Go to',
    page: '',
    prev: 'Previous page',
    next: 'Next page',
    jumper: 'Page',
  },
  modal: { ok: 'OK', cancel: 'Cancel' },
  popconfirm: { title: 'Are you sure?', confirm: 'Confirm', cancel: 'Cancel' },
  tour: { next: 'Next', prev: 'Previous', finish: 'Done' },
  datePicker: { placeholder: 'Select date', rangeSeparator: 'to' },
  timePicker: { placeholder: 'Select time' },
  transfer: { titles: ['List 1', 'List 2'], filterPlaceholder: 'Search' },
  select: { placeholder: 'Please select', empty: 'No match' },
  qrcode: { expired: 'Expired', loading: 'Loading', scanned: 'Scanned', refresh: 'Refresh' },
  confirm: { title: 'Confirm', alertTitle: 'Notice' },
}
