export const zhCN = {
  locale: 'zh-CN',
  empty: { description: '暂无数据' },
  table: { emptyText: '暂无数据', sumText: '合计' },
  pagination: {
    total: '共 {total} 条',
    pageSize: '{size} 条/页',
    goto: '前往',
    page: '页',
    prev: '上一页',
    next: '下一页',
    jumper: '页码',
  },
  modal: { ok: '确定', cancel: '取消' },
  popconfirm: { title: '确认执行该操作吗', confirm: '确认', cancel: '取消' },
  tour: { next: '下一步', prev: '上一步', finish: '完成' },
  datePicker: { placeholder: '选择日期', rangeSeparator: '至' },
  timePicker: { placeholder: '选择时间' },
  transfer: { titles: ['列表 1', '列表 2'], filterPlaceholder: '请输入搜索内容' },
  select: { placeholder: '请选择', empty: '无匹配项' },
  qrcode: { expired: '已过期', loading: '加载中', scanned: '已扫描', refresh: '刷新' },
  confirm: { title: '确认操作', alertTitle: '提示' },
}

export type XfLocale = typeof zhCN
