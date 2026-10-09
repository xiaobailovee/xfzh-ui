export type ComponentStatus = 'done' | 'doing' | 'planned'

export interface CatalogItem {
  name: string
  title: string
  titleZh: string
  group: string
  status: ComponentStatus
  description: string
  family?: string
}

function item(
  name: string,
  title: string,
  titleZh: string,
  group: string,
  status: ComponentStatus,
  description: string,
  family?: string,
): CatalogItem {
  return { name, title, titleZh, group, status, description, family }
}

export const groups = ['通用', '布局', '导航', '数据录入', '数据展示', '反馈', '其他'] as const

export const familyTitles: Record<string, string> = {
  layout: '栅格与弹性',
  chrome: '页架',
  path: '路径与分页',
  field: '文本输入',
  choice: '选择',
  datetime: '日期时间',
  treeish: '层级选择',
  media: '头像与图片',
  float: '浮层提示',
  feedback: '轻反馈',
  layer: '弹层',
  theme: '主题',
}

export const catalog: CatalogItem[] = [
  item('config-provider', 'ConfigProvider', '全局配置', '通用', 'done', '主题、尺寸、前缀与层级的全局注入', 'theme'),
  item('theme-toggle', 'ThemeToggle', '主题切换', '通用', 'done', '切换亮暗主题，支持从点击处扩散等多种整页过渡', 'theme'),
  item('button', 'Button', '按钮', '通用', 'done', '触发操作的按钮，支持类型、尺寸、加载与禁用'),
  item('icon', 'Icon', '图标', '通用', 'done', '线性 SVG 图标，颜色跟随 currentColor'),
  item('link', 'Link', '链接', '通用', 'done', '文字链接，可配类型、下划线、颜色、尺寸与图标'),
  item('typography', 'Typography', '排版', '通用', 'done', '标题、正文与段落的文字层级'),
  item('divider', 'Divider', '分割线', '通用', 'done', '水平或垂直分隔内容'),
  item('space', 'Space', '间距', '通用', 'done', '设置子元素之间的间距'),

  item('grid', 'Grid', '栅格', '布局', 'done', '24 栏栅格，支持间距、对齐、偏移、响应式、嵌套与 Flex 填充', 'layout'),
  item('layout', 'Layout', '布局', '布局', 'done', '页头、侧栏、内容与页脚；侧栏可融合菜单，支持折叠、断点、覆盖与吸顶', 'chrome'),
  item('flex', 'Flex', '弹性布局', '布局', 'done', '快捷 Flex 容器，支持方向、对齐、间距、换行、占比与行内排列', 'layout'),
  item('splitter', 'Splitter', '分割面板', '布局', 'done', '可拖拽调整的分栏，支持横向、纵向、最小最大尺寸、折叠与延迟拖拽'),
  item('affix', 'Affix', '固钉', '布局', 'done', '将元素钉在滚动容器顶部或底部，可指定目标与偏移'),
  item('scrollbar', 'Scrollbar', '滚动条', '布局', 'done', '自定义滚动条容器，支持悬停显示、常显、尺寸、主题与原生滚动条'),

  item('menu', 'Menu', '菜单', '导航', 'done', '侧栏或顶部导航，支持子菜单、折叠、手风琴与数据驱动', 'chrome'),
  item('navbar', 'Navbar', '导航栏', '导航', 'done', '顶部品牌、导航与操作区，可与菜单、布局组合', 'chrome'),
  item('breadcrumb', 'Breadcrumb', '面包屑', '导航', 'done', '展示页面层级，支持分隔符、图标、下拉与溢出折叠', 'path'),
  item('tabs', 'Tabs', '标签页', '导航', 'done', '在内容分区之间切换，支持卡片、位置、可编辑、拉伸与溢出', 'path'),
  item('pagination', 'Pagination', '分页', '导航', 'done', '页码、每页条数与跳转，档位可配置', 'path'),
  item('steps', 'Steps', '步骤条', '导航', 'done', '引导分步流程，支持横向纵向、状态、居中、简洁与可点击切换'),
  item('dropdown', 'Dropdown', '下拉菜单', '导航', 'done', '点击、悬停或右键展开的操作列表，支持图标、危险项、分割与分组'),
  item('anchor', 'Anchor', '锚点', '导航', 'done', '页内滚动定位，指示条跟随当前章节，可固定在滚动容器边缘'),
  item('backtop', 'BackTop', '回到顶部', '导航', 'done', '滚动超过设定高度后显示，点击返回顶部'),

  item('form', 'Form', '表单', '数据录入', 'done', '对齐、栅格与行内布局，校验规则、动态项、反馈与提交'),
  item('input', 'Input', '输入框', '数据录入', 'done', '单行文本，支持清空、密码、字数与前后缀', 'field'),
  item('input-tag', 'InputTag', '标签输入', '数据录入', 'done', '回车或分隔符写入多个标签，支持上限、去重、折叠与删除', 'field'),
  item('otp-input', 'OtpInput', '验证码', '数据录入', 'done', '分格输入一次性验证码，支持粘贴、掩码、长度与完成回调', 'field'),
  item('input-number', 'InputNumber', '数字输入', '数据录入', 'done', '按步长增减数字，支持精度与上下限', 'field'),
  item('textarea', 'Textarea', '文本域', '数据录入', 'done', '多行文本，支持自适应高度与字数统计', 'field'),
  item('select', 'Select', '选择器', '数据录入', 'done', '下拉选择单值或多值，支持搜索与清空', 'choice'),
  item('checkbox', 'Checkbox', '复选框', '数据录入', 'done', '多选，支持成组、半选与按钮样式', 'choice'),
  item('radio', 'Radio', '单选框', '数据录入', 'done', '互斥选项，支持成组与按钮样式', 'choice'),
  item('switch', 'Switch', '开关', '数据录入', 'done', '布尔切换，支持尺寸、禁用、加载与自定义颜色', 'choice'),
  item('slider', 'Slider', '滑块', '数据录入', 'done', '在数值区间内拖选，支持步进、范围、竖向与刻度', 'choice'),
  item('date-picker', 'DatePicker', '日期选择', '数据录入', 'done', '选择日期、周、月、季度、年或范围，可带时间与快捷项', 'datetime'),
  item('time-picker', 'TimePicker', '时间选择', '数据录入', 'done', '选择时刻或时间范围，支持步进、十二小时与禁用时刻', 'datetime'),
  item('upload', 'Upload', '上传', '数据录入', 'done', '点击或拖拽选择文件，支持列表、数量限制与自定义请求'),
  item('rate', 'Rate', '评分', '数据录入', 'done', '星级评价，支持半星、清空与辅助文案'),
  item('color-picker', 'ColorPicker', '颜色选择', '数据录入', 'done', '拾取颜色，支持透明度与预设色'),
  item('cascader', 'Cascader', '级联选择', '数据录入', 'done', '多级选项联动，支持任选一级与搜索', 'treeish'),
  item('tree-select', 'TreeSelect', '树选择', '数据录入', 'done', '在树形数据中单选或多选', 'treeish'),
  item('auto-complete', 'AutoComplete', '自动完成', '数据录入', 'done', '输入时给出可筛选的建议', 'field'),
  item('transfer', 'Transfer', '穿梭框', '数据录入', 'done', '在两栏之间移动条目，支持搜索'),
  item('mentions', 'Mentions', '提及', '数据录入', 'done', '输入触发符后从列表中插入提及'),

  item('table', 'Table', '表格', '数据展示', 'done', '结构化数据展示，含排序、筛选、固定列、展开与虚拟滚动'),
  item('tag', 'Tag', '标签', '数据展示', 'done', '标记分类或状态，可关闭、圆角与朴素样式'),
  item('avatar', 'Avatar', '头像', '数据展示', 'done', '用图片、图标或文字表示用户，可成组并收起超出的数量', 'media'),
  item('badge', 'Badge', '徽标', '数据展示', 'done', '在元素上叠加数量或红点，可设上限与偏移', 'media'),
  item('card', 'Card', '卡片', '数据展示', 'done', '承载一块独立内容，含页眉、页脚与投影模式'),
  item('collapse', 'Collapse', '折叠面板', '数据展示', 'done', '展开或收起内容区块，支持手风琴、禁用与自定义标题'),
  item('empty', 'Empty', '空状态', '数据展示', 'done', '无数据时的占位，可自定义图标与补充操作'),
  item('qrcode', 'Qrcode', '二维码', '数据展示', 'done', '将文本编码为二维码，支持容错、点阵形状、中心图标、过期态与下载'),
  item('image', 'Image', '图片', '数据展示', 'done', '展示图片，支持适应方式、失败回退、懒加载和预览', 'media'),
  item('list', 'List', '列表', '数据展示', 'done', '纵向信息列表，支持头部底部说明、分隔线、附加内容与三种尺寸'),
  item('tooltip', 'Tooltip', '文字提示', '数据展示', 'done', '悬停或聚焦时的轻量说明', 'float'),
  item('popover', 'Popover', '气泡卡片', '数据展示', 'done', '点击或悬停触发的浮层卡片，可放富内容与操作', 'float'),
  item('tree', 'Tree', '树形控件', '数据展示', 'done', '层级数据浏览，节点展开收起有平滑过渡，支持默认展开、选中联动与禁用', 'treeish'),
  item('timeline', 'Timeline', '时间轴', '数据展示', 'done', '按时间排列事件，支持左右与交替、横向、倒序、尾节点和节点样式'),
  item('statistic', 'Statistic', '统计数值', '数据展示', 'done', '突出展示关键数字，支持千分位、精度、前后缀、加载占位与倒计时'),
  item('skeleton', 'Skeleton', '骨架屏', '数据展示', 'done', '内容加载前的占位，头像、标题与段落可组合，支持流光动画与三种尺寸'),
  item('carousel', 'Carousel', '走马灯', '数据展示', 'done', '轮播一组内容，滑动、淡入淡出、画廊聚焦、3D 卡片四种切换效果，支持无缝循环，指示器可选长条、圆点或数字'),
  item('calendar', 'Calendar', '日历', '数据展示', 'done', '按月或按年展示日期。点顶部年月切换，离开今天后可返回；选中、当天和外观可配置，也可标出节日与休假', 'datetime'),
  item('watermark', 'Watermark', '水印', '数据展示', 'done', '在内容上叠印文字或图片，可配角度、间距、字体色与不透明度'),
  item('segmented', 'Segmented', '分段控制器', '数据展示', 'done', '在少量选项间切换，支持图标、禁用、尺寸、撑满与圆角直角'),
  item('descriptions', 'Descriptions', '描述列表', '数据展示', 'done', '字段名与字段值的对齐展示，支持边框、垂直、栏数、冒号与对齐'),

  item('alert', 'Alert', '警告', '反馈', 'done', '静态的状态提示条'),
  item('modal', 'Modal', '弹窗', '反馈', 'done', '在当前页面上打开的内容层，主体可放入表单或表格，底部按钮按需配置', 'layer'),
  item('drawer', 'Drawer', '抽屉', '反馈', 'done', '从边缘滑出的面板，支持四个方向、自定义尺寸与底部操作区', 'layer'),
  item('message', 'Message', '全局提示', '反馈', 'done', '轻量的顶部反馈', 'feedback'),
  item('notification', 'Notification', '通知', '反馈', 'done', '带标题的角落通知，支持四角堆叠、类型图标与点击回调', 'feedback'),
  item('popconfirm', 'Popconfirm', '气泡确认', '反馈', 'done', '就地确认危险操作，确认与取消都有回调', 'float'),
  item('confirm', 'Confirm', '确认框', '反馈', 'done', '命令式确认与提示，支持信息、成功、警告、危险与仅确定', 'layer'),
  item('progress', 'Progress', '进度条', '反馈', 'done', '展示任务完成度，线形与环形两种形态，支持状态色、自定义文字与流动动画'),
  item('result', 'Result', '结果', '反馈', 'done', '成功、警告、失败等结果页，图标、标题、描述与附加操作都可自定义'),
  item('spin', 'Spin', '加载', '反馈', 'done', '区域或全屏的加载指示，包裹内容时半透明遮罩，支持提示文字与三种尺寸'),
  item('tour', 'Tour', '漫游式引导', '反馈', 'done', '分步介绍界面，遮罩挖孔高亮目标元素，卡片跟随定位，步骤可受控'),

  item('locale', 'Locale', '国际化', '其他', 'done', '文案语言包。内置中文与英文，通过 ConfigProvider 的 locale 切换'),
  item('overlay', 'Overlay', '遮罩层', '其他', 'done', '全屏遮罩与居中内容层，可锁滚动、自定义颜色并点击关闭', 'layer'),
]

export const guideLinks = [
  { path: '/guide/intro', title: '介绍' },
  { path: '/guide/install', title: '安装' },
  { path: '/guide/quickstart', title: '快速上手' },
  { path: '/guide/theme', title: '主题与变量' },
  { path: '/guide/dark', title: '暗色模式' },
  { path: '/guide/convention', title: '组件约定' },
  { path: '/playground', title: 'Playground' },
]

export function findComponent(name: string) {
  return catalog.find((item) => item.name === name)
}

export function catalogByGroup() {
  return groups.map((group) => {
    const items = catalog.filter((item) => item.group === group)
    const families: Array<{ key: string; title: string; items: CatalogItem[] }> = []
    const singles: CatalogItem[] = []
    const buckets = new Map<string, CatalogItem[]>()
    for (const entry of items) {
      if (!entry.family) {
        singles.push(entry)
        continue
      }
      const list = buckets.get(entry.family) ?? []
      list.push(entry)
      buckets.set(entry.family, list)
    }
    for (const [key, familyItems] of buckets) {
      if (familyItems.length < 2) {
        singles.push(...familyItems)
        continue
      }
      families.push({ key, title: familyTitles[key] ?? key, items: familyItems })
    }
    return { group, families, items: singles }
  })
}

export function neighbors(name: string) {
  const index = catalog.findIndex((item) => item.name === name)
  return {
    prev: index > 0 ? catalog[index - 1] : undefined,
    next: index >= 0 && index < catalog.length - 1 ? catalog[index + 1] : undefined,
  }
}

export function progress() {
  const done = catalog.filter((item) => item.status === 'done').length
  return { done, total: catalog.length }
}
