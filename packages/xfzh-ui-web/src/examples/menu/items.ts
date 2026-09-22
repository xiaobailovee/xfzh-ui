import type { XfMenuItemData } from 'xfzh-ui-vue'

export const menuItems: XfMenuItemData[] = [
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
