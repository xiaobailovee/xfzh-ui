export const layoutNavItems = [
  { key: 'home', label: '首页', icon: 'home' },
  {
    key: 'notes',
    label: '札记',
    icon: 'book',
    children: [
      { key: 'notes-all', label: '全部' },
      { key: 'notes-draft', label: '草稿' },
      { key: 'notes-archive', label: '归档' },
    ],
  },
  {
    key: 'library',
    label: '文库',
    icon: 'folder',
    children: [
      { key: 'library-ink', label: '青墨' },
      { key: 'library-paper', label: '宣纸' },
    ],
  },
  { key: 'search', label: '检索', icon: 'search' },
  { key: 'settings', label: '设置', icon: 'settings' },
]

export const layoutNavLabels: Record<string, string> = {
  home: '首页',
  notes: '札记',
  'notes-all': '全部札记',
  'notes-draft': '草稿',
  'notes-archive': '归档',
  library: '文库',
  'library-ink': '青墨',
  'library-paper': '宣纸',
  search: '检索',
  settings: '设置',
}
