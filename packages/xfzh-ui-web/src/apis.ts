export interface ApiRow {
  name: string
  desc: string
  type: string
  default?: string
}

export interface ApiSection {
  title: string
  rows: ApiRow[]
}

export const apis: Record<string, ApiSection[]> = {
  button: [
    {
      title: 'Props',
      rows: [
        { name: 'type', desc: '按钮语义', type: "'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'", default: "'default'" },
        { name: 'size', desc: '尺寸，不传则跟随 ConfigProvider', type: "'sm' | 'md' | 'lg'" },
        { name: 'plain', desc: '朴素按钮', type: 'boolean', default: 'false' },
        { name: 'text', desc: '文字按钮', type: 'boolean', default: 'false' },
        { name: 'dashed', desc: '虚线边框', type: 'boolean', default: 'false' },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' },
        { name: 'loading', desc: '加载中', type: 'boolean', default: 'false' },
        { name: 'block', desc: '撑满父宽', type: 'boolean', default: 'false' },
        { name: 'round', desc: '胶囊圆角', type: 'boolean', default: 'false' },
        { name: 'circle', desc: '圆形。同时有图标和文字时只显示图标，文字仍用于无障碍名称', type: 'boolean', default: 'false' },
        { name: 'icon', desc: '前置图标名', type: 'string' },
        { name: 'nativeType', desc: '原生 type', type: "'button' | 'submit' | 'reset'", default: "'button'" }
],
    },
    {
      title: 'Events',
      rows: [{ name: 'click', desc: '点击，禁用或加载时不触发', type: '(event: MouseEvent) => void' }],
    },
    {
      title: 'Slots',
      rows: [{ name: 'default', desc: '按钮文字', type: 'slot' }],
    }
],
  icon: [
    {
      title: 'Props',
      rows: [
        { name: 'name', desc: '图标名，见图标列表', type: 'string' },
        { name: 'size', desc: '边长', type: 'number | string', default: '18' },
        { name: 'color', desc: '颜色，默认继承', type: 'string' },
        { name: 'spin', desc: '旋转动画', type: 'boolean', default: 'false' }
],
    }
],
  link: [
    {
      title: 'Props',
      rows: [
        { name: 'href', desc: '链接地址', type: 'string' },
        { name: 'target', desc: '打开方式', type: 'string' },
        { name: 'type', desc: '语义色', type: "'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'", default: "'default'" },
        { name: 'underline', desc: '下划线。true 始终显示，false 不显示，hover 仅悬停显示', type: "boolean | 'hover'", default: "'hover'" },
        { name: 'color', desc: '文字颜色，覆盖 type 的默认色', type: 'string' },
        { name: 'hoverColor', desc: '悬停颜色', type: 'string' },
        { name: 'size', desc: '尺寸，不传则继承周围字号', type: "'sm' | 'md' | 'lg'" },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' },
        { name: 'icon', desc: '前置图标', type: 'string' }
],
    },
    {
      title: 'Slots',
      rows: [{ name: 'default', desc: '链接文字', type: 'slot' }],
    }
],
  typography: [
    {
      title: 'XfTitle Props',
      rows: [{ name: 'level', desc: '标题级别，渲染为 h1–h5', type: '1 | 2 | 3 | 4 | 5', default: '2' }
],
    },
    {
      title: 'XfTitle Slots',
      rows: [{ name: 'default', desc: '标题内容', type: 'slot' }],
    },
    {
      title: 'XfText Props',
      rows: [
        { name: 'type', desc: '语义色', type: "'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'" },
        { name: 'size', desc: '字号', type: "'s' | 'm' | 'l'", default: "'m'" },
        { name: 'strong', desc: '加粗', type: 'boolean', default: 'false' },
        { name: 'code', desc: '行内代码样式。与 mark / underline / deleted 同时开启时，按 mark、code、underline、deleted 的优先顺序渲染', type: 'boolean', default: 'false' },
        { name: 'mark', desc: '高亮', type: 'boolean', default: 'false' },
        { name: 'underline', desc: '下划线', type: 'boolean', default: 'false' },
        { name: 'deleted', desc: '删除线', type: 'boolean', default: 'false' },
        { name: 'ellipsis', desc: '单行省略', type: 'boolean', default: 'false' }
],
    },
    {
      title: 'XfText Slots',
      rows: [{ name: 'default', desc: '文本内容', type: 'slot' }],
    },
    {
      title: 'XfParagraph Props',
      rows: [{ name: 'ellipsis', desc: '单行省略', type: 'boolean', default: 'false' }
],
    },
    {
      title: 'XfParagraph Slots',
      rows: [{ name: 'default', desc: '段落内容', type: 'slot' }],
    }
],
  divider: [
    {
      title: 'Props',
      rows: [
        { name: 'direction', desc: '方向', type: "'horizontal' | 'vertical'", default: "'horizontal'" },
        { name: 'dashed', desc: '虚线', type: 'boolean', default: 'false' },
        { name: 'contentPosition', desc: '文字位置，仅水平方向且有默认插槽时生效', type: "'left' | 'center' | 'right'", default: "'center'" }
],
    },
    {
      title: 'Slots',
      rows: [{ name: 'default', desc: '水平分割线上的文字', type: 'slot' }],
    }
],
  space: [
    {
      title: 'Props',
      rows: [
        { name: 'direction', desc: '排列方向', type: "'horizontal' | 'vertical'", default: "'horizontal'" },
        { name: 'size', desc: '间距', type: 'number | string', default: '8' },
        { name: 'align', desc: '交叉轴对齐', type: "'start' | 'center' | 'end' | 'baseline'" },
        { name: 'wrap', desc: '换行', type: 'boolean', default: 'false' }
],
    },
    {
      title: 'Slots',
      rows: [{ name: 'default', desc: '间距内的子节点', type: 'slot' }],
    }
],
  grid: [
    {
      title: 'XfRow Props',
      rows: [
        { name: 'gutter', desc: '栏间距。数字为水平间距，二元组为 [水平, 垂直]，也可按断点传入对象', type: 'number | [number, number] | Partial<Record<Breakpoint, number | [number, number]>>', default: '0' },
        { name: 'justify', desc: '水平排列。可按断点传入对象', type: "'start' | 'end' | 'center' | 'space-around' | 'space-between' | 'space-evenly' | Partial<Record<Breakpoint, ...>>", default: "'start'" },
        { name: 'align', desc: '垂直对齐。可按断点传入对象', type: "'top' | 'middle' | 'bottom' | 'stretch' | 'start' | 'center' | 'end' | Partial<Record<Breakpoint, ...>>", default: "'top'" },
        { name: 'wrap', desc: '是否换行', type: 'boolean', default: 'true' },
        { name: 'columns', desc: '总栏数，默认 24，子栏 span 按此计算', type: 'number', default: '24' },
        { name: 'tag', desc: '根节点标签', type: 'string', default: "'div'" }
],
    },
    {
      title: 'XfRow Slots',
      rows: [{ name: 'default', desc: '栅格列', type: 'slot' }],
    },
    {
      title: 'XfCol Props',
      rows: [
        { name: 'span', desc: '占据栏数。为 0 时隐藏', type: 'number', default: '24' },
        { name: 'offset', desc: '左侧间隔栏数', type: 'number', default: '0' },
        { name: 'push', desc: '向右推移栏数', type: 'number', default: '0' },
        { name: 'pull', desc: '向左推移栏数', type: 'number', default: '0' },
        { name: 'order', desc: '排序，数值越小越靠前', type: 'number' },
        { name: 'flex', desc: '弹性布局。数字等价于 n n auto；auto / none / 带单位长度会转成对应 flex 简写', type: 'string | number' },
        { name: 'xs', desc: '< 576px。数字表示 span，对象可覆盖 span / offset / push / pull / order / flex', type: 'number | ColSize' },
        { name: 'sm', desc: '≥ 576px，未设置时继承更小断点', type: 'number | ColSize' },
        { name: 'md', desc: '≥ 768px', type: 'number | ColSize' },
        { name: 'lg', desc: '≥ 992px', type: 'number | ColSize' },
        { name: 'xl', desc: '≥ 1200px', type: 'number | ColSize' },
        { name: 'xxl', desc: '≥ 1600px', type: 'number | ColSize' },
        { name: 'tag', desc: '根节点标签', type: 'string', default: "'div'" }
],
    },
    {
      title: 'XfCol Slots',
      rows: [{ name: 'default', desc: '列内容', type: 'slot' }],
    },
    {
      title: 'Composables',
      rows: [
        { name: 'useBreakpoint', desc: '读取当前视口断点，阈值对应 --xf-screen-*', type: "() => Ref<'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'>" }
],
    }
],
  layout: [
    {
      title: 'XfLayout Props',
      rows: [
        { name: 'direction', desc: '排列方向。auto 时含页头或页脚则纵向，含侧栏则横向', type: "'auto' | 'horizontal' | 'vertical'", default: "'auto'" },
        { name: 'hasSider', desc: '是否按侧栏横向排列。不传则根据子节点推断', type: 'boolean' },
        { name: 'fill', desc: '高度撑满父容器', type: 'boolean', default: 'false' },
        { name: 'tag', desc: '根节点标签', type: 'string', default: "'div'" }
],
    },
    {
      title: 'XfLayout Slots',
      rows: [{ name: 'default', desc: '页头、侧栏、内容、页脚或嵌套布局', type: 'slot' }],
    },
    {
      title: 'XfHeader / XfFooter Props',
      rows: [
        { name: 'height', desc: '高度', type: 'number | string', default: '56' },
        { name: 'padding', desc: '水平内边距，页头可用', type: 'number | string', default: '16' },
        { name: 'sticky', desc: '在滚动容器内吸顶或吸底', type: 'boolean', default: 'false' },
        { name: 'bordered', desc: '显示分隔线', type: 'boolean', default: 'true' },
        { name: 'tag', desc: '根节点标签', type: 'string', default: "header 为 'header'，footer 为 'footer'" }
],
    },
    {
      title: 'XfContent Props',
      rows: [
        { name: 'padding', desc: '内边距', type: 'number | string', default: '16' },
        { name: 'overflow', desc: '溢出方式', type: "'auto' | 'hidden' | 'visible'", default: "'auto'" },
        { name: 'tag', desc: '根节点标签', type: 'string', default: "'main'" }
],
    },
    {
      title: 'XfSider Props',
      rows: [
        { name: 'width', desc: '展开宽度', type: 'number | string', default: '220' },
        { name: 'collapsedWidth', desc: '收起宽度。为 0 时显示边缘展开按钮', type: 'number | string', default: '64' },
        { name: 'collapsed', desc: '是否收起，支持 v-model:collapsed', type: 'boolean' },
        { name: 'defaultCollapsed', desc: '非受控时的初始收起状态', type: 'boolean', default: 'false' },
        { name: 'collapsible', desc: '允许折叠', type: 'boolean', default: 'false' },
        { name: 'showTrigger', desc: '显示折叠触发器。可与自定义按钮配合关闭', type: 'boolean', default: 'true' },
        { name: 'breakpoint', desc: '小于该断点时自动收起', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'" },
        { name: 'placement', desc: '侧栏位置。end 置于末尾并翻转箭头', type: "'start' | 'end'", default: "'start'" },
        { name: 'reverseArrow', desc: '翻转折叠箭头方向', type: 'boolean', default: 'false' },
        { name: 'theme', desc: '侧栏配色', type: "'light' | 'dark'", default: "'light'" },
        { name: 'overlay', desc: '浮于内容之上，不挤占主栏宽度', type: 'boolean', default: 'false' },
        { name: 'zeroWidthTriggerStyle', desc: '宽度为 0 时边缘按钮的样式', type: 'CSSProperties' },
        { name: 'tag', desc: '根节点标签', type: 'string', default: "'aside'" }
],
    },
    {
      title: 'XfSider Events',
      rows: [
        { name: 'update:collapsed', desc: '收起状态变化', type: '(collapsed: boolean) => void' },
        { name: 'collapse', desc: '收起状态变化，type 为 click 或 responsive', type: "(collapsed: boolean, type: 'click' | 'responsive') => void" },
        { name: 'breakpoint', desc: '当前视口是否小于指定断点', type: '(broken: boolean) => void' }
],
    },
    {
      title: 'XfSider Slots',
      rows: [
        { name: 'default', desc: '侧栏内容，作用域参数 collapsed', type: '{ collapsed: boolean }' },
        { name: 'trigger', desc: '折叠触发器，作用域参数 collapsed', type: '{ collapsed: boolean }' }
],
    },
    {
      title: '样式约定',
      rows: [
        { name: 'xf-sider-label', desc: '侧栏文案。收起时隐藏，只保留图标', type: 'class' },
        { name: 'XfMenu', desc: '放入侧栏时自动继承收起状态与配色；收起后子菜单以浮层展开', type: '约定' }
],
    }
],
  steps: [
    {
      title: 'XfSteps Props',
      rows: [
        { name: 'modelValue / current', desc: '当前步骤下标，从 0 开始。传 modelValue 时可点击切换', type: 'number', default: '0' },
        { name: 'direction', desc: '排列方向', type: "'horizontal' | 'vertical'", default: "'horizontal'" },
        { name: 'status', desc: '当前步骤的状态', type: "'wait' | 'process' | 'finish' | 'error'", default: "'process'" },
        { name: 'size', desc: '尺寸，不传则跟随 ConfigProvider', type: "'sm' | 'md' | 'lg'" },
        { name: 'simple', desc: '简洁模式，不显示描述与连接线', type: 'boolean', default: 'false' },
        { name: 'alignCenter', desc: '标题与图标水平居中', type: 'boolean', default: 'false' },
        { name: 'items', desc: '数据驱动的步骤', type: 'XfStepData[]' }
      ],
    },
    {
      title: 'XfSteps Events',
      rows: [
        { name: 'update:modelValue', desc: '当前步骤变化', type: '(index: number) => void' },
        { name: 'change', desc: '当前步骤变化', type: '(index: number) => void' }
      ],
    },
    {
      title: 'XfStep Props',
      rows: [
        { name: 'title', desc: '标题', type: 'string' },
        { name: 'description', desc: '描述', type: 'string' },
        { name: 'icon', desc: '自定义图标名', type: 'string' },
        { name: 'status', desc: '覆盖自动状态', type: "'wait' | 'process' | 'finish' | 'error'", default: "'process'" },
        { name: 'disabled', desc: '禁止点击', type: 'boolean', default: 'false' }
      ],
    },
  ],
  dropdown: [
    {
      title: 'XfDropdown Props',
      rows: [
        { name: 'trigger', desc: '触发方式', type: "'hover' | 'click' | 'contextmenu'", default: "'hover'" },
        { name: 'placement', desc: '弹出位置', type: "'bottom' | 'bottom-start' | 'bottom-end' | 'top' | 'top-start' | 'top-end'", default: "'bottom-start'" },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' },
        { name: 'hideOnClick', desc: '点击菜单项后关闭', type: 'boolean', default: 'true' },
        { name: 'items', desc: '数据驱动的菜单项', type: 'XfDropdownItemData[]' }
      ],
    },
    {
      title: 'XfDropdown Events',
      rows: [
        { name: 'command', desc: '选中菜单项', type: '(command: string | number) => void' },
        { name: 'visibleChange', desc: '显隐变化', type: '(visible: boolean) => void' }
      ],
    },
    {
      title: 'XfDropdown Slots',
      rows: [
        { name: 'default', desc: '触发元素', type: 'slot' },
        { name: 'dropdown', desc: '自定义菜单，通常放入 xf-dropdown-menu', type: 'slot' }
      ],
    },
    {
      title: 'XfDropdownItem Props',
      rows: [
        { name: 'command', desc: '选中时回传的值', type: 'string | number' },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' },
        { name: 'divided', desc: '上方显示分割线', type: 'boolean', default: 'false' },
        { name: 'danger', desc: '危险样式', type: 'boolean', default: 'false' },
        { name: 'icon', desc: '前置图标', type: 'string' }
      ],
    },
  ],
  anchor: [
    {
      title: 'XfAnchor Props',
      rows: [
        { name: 'offset', desc: '滚动定位时预留的顶部距离', type: 'number', default: '0' },
        { name: 'bounds', desc: '判定当前锚点的容差', type: 'number', default: '8' },
        { name: 'target', desc: '滚动容器。CSS 选择器、元素或 window', type: 'string | HTMLElement | Window' },
        { name: 'affix', desc: '将锚点钉在滚动容器边缘', type: 'boolean', default: 'false' },
        { name: 'direction', desc: '排列方向', type: "'vertical' | 'horizontal'", default: "'vertical'" },
        { name: 'items', desc: '数据驱动的链接，可嵌套 children', type: 'XfAnchorLinkData[]' }
      ],
    },
    {
      title: 'XfAnchor Events',
      rows: [
        { name: 'change', desc: '当前锚点变化', type: '(href: string) => void' },
        { name: 'click', desc: '点击锚点', type: '(href: string, event: MouseEvent) => void' }
      ],
    },
    {
      title: 'XfAnchorLink Props',
      rows: [
        { name: 'href', desc: '目标哈希，如 #intro', type: 'string' },
        { name: 'title', desc: '文案，默认显示 href', type: 'string' },
        { name: 'items', desc: '子级链接', type: 'XfAnchorLinkData[]' }
      ],
    },
  ],
  overlay: [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '是否显示，支持 v-model', type: 'boolean', default: 'false' },
        { name: 'mask', desc: '显示遮罩', type: 'boolean', default: 'true' },
        { name: 'maskClosable', desc: '点击遮罩关闭', type: 'boolean', default: 'true' },
        { name: 'lockScroll', desc: '打开时锁定页面滚动', type: 'boolean', default: 'true' },
        { name: 'zIndex', desc: '层级，默认使用内部递增', type: 'number' },
        { name: 'maskColor', desc: '遮罩颜色', type: 'string' },
        { name: 'align', desc: '内容对齐', type: "'center' | 'top'", default: "'center'" },
        { name: 'teleportTo', desc: '挂载节点', type: 'string | HTMLElement', default: "'body'" }
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '显隐变化', type: '(value: boolean) => void' },
        { name: 'click', desc: '点击遮罩', type: '(event: MouseEvent) => void' }
      ],
    },
    {
      title: 'Slots',
      rows: [{ name: 'default', desc: '遮罩上的内容', type: 'slot' }],
    },
  ],
  locale: [
    {
      title: 'ConfigProvider',
      rows: [
        { name: 'locale', desc: '语言包。可传 zh-CN / en，或完整语言对象', type: "'zh-CN' | 'en' | XfLocale", default: "'zh-CN'" }
      ],
    },
    {
      title: 'useLocale',
      rows: [
        { name: 'locale', desc: '当前语言对象', type: 'ComputedRef<XfLocale>' },
        { name: 't', desc: '按路径读取文案，支持 {name} 插值', type: '(path: string, vars?: Record<string, string | number>) => string' }
      ],
    },
    {
      title: '内置语言',
      rows: [
        { name: 'zhCN', desc: '中文语言包', type: 'XfLocale' },
        { name: 'en', desc: '英文语言包', type: 'XfLocale' }
      ],
    },
  ],
  flex: [
    {
      title: 'XfFlex Props',
      rows: [
        { name: 'vertical', desc: '纵向排列。与 direction 同时传入时优先', type: 'boolean', default: 'false' },
        { name: 'direction', desc: '排列方向', type: "'horizontal' | 'vertical'", default: "'horizontal'" },
        { name: 'justify', desc: '主轴对齐', type: "'start' | 'end' | 'center' | 'space-around' | 'space-between' | 'space-evenly'", default: "'start'" },
        { name: 'align', desc: '交叉轴对齐', type: "'start' | 'end' | 'center' | 'baseline' | 'stretch'" },
        { name: 'wrap', desc: '换行。布尔值或 CSS flex-wrap', type: "boolean | 'wrap' | 'nowrap' | 'wrap-reverse'", default: 'false' },
        { name: 'gap', desc: '子项间距。数字按像素计算，也可传入 [行, 列]', type: 'number | string | [number | string, number | string]', default: '0' },
        { name: 'flex', desc: '自身的 flex 简写。数字等价于 n n auto', type: 'string | number' },
        { name: 'inline', desc: '行内弹性容器', type: 'boolean', default: 'false' },
        { name: 'tag', desc: '根节点标签', type: 'string', default: "'div'" }
      ],
    },
    {
      title: 'XfFlex Slots',
      rows: [{ name: 'default', desc: '弹性子项', type: 'slot' }],
    },
    {
      title: 'XfFlexItem Props',
      rows: [
        { name: 'flex', desc: '弹性占比。数字等价于 n n auto；auto / none / 带单位长度会转成对应 flex 简写', type: 'string | number' },
        { name: 'order', desc: '排序，数值越小越靠前', type: 'number' },
        { name: 'align', desc: '覆盖交叉轴对齐', type: "'start' | 'end' | 'center' | 'baseline' | 'stretch'" },
        { name: 'tag', desc: '根节点标签', type: 'string', default: "'div'" }
      ],
    },
    {
      title: 'XfFlexItem Slots',
      rows: [{ name: 'default', desc: '子项内容', type: 'slot' }],
    },
  ],
  splitter: [
    {
      title: 'XfSplitter Props',
      rows: [
        { name: 'layout', desc: '分栏方向', type: "'horizontal' | 'vertical'", default: "'horizontal'" },
        { name: 'lazy', desc: '拖动时只显示预览线，松开后再改变尺寸', type: 'boolean', default: 'false' }
      ],
    },
    {
      title: 'XfSplitter Events',
      rows: [
        { name: 'resizeStart', desc: '开始拖拽分隔条', type: '(sizes: number[]) => void' },
        { name: 'resize', desc: '拖拽过程中。lazy 时不触发', type: '(sizes: number[]) => void' },
        { name: 'resizeEnd', desc: '松开分隔条', type: '(sizes: number[]) => void' },
        { name: 'collapse', desc: '面板折叠状态变化', type: '(index: number, collapsed: boolean) => void' }
      ],
    },
    {
      title: 'XfSplitter Slots',
      rows: [{ name: 'default', desc: '分割面板，使用 xf-splitter-panel', type: 'slot' }],
    },
    {
      title: 'XfSplitterPanel Props',
      rows: [
        { name: 'size', desc: '受控尺寸。数字大于 1 按像素，0–1 或百分数字符串按比例', type: 'number | string' },
        { name: 'defaultSize', desc: '非受控时的初始尺寸', type: 'number | string' },
        { name: 'min', desc: '最小尺寸', type: 'number | string', default: '0' },
        { name: 'max', desc: '最大尺寸', type: 'number | string', default: 'Infinity' },
        { name: 'resizable', desc: '允许拖拽该面板右侧或下方的分隔条', type: 'boolean', default: 'true' },
        { name: 'collapsible', desc: '显示折叠按钮', type: 'boolean', default: 'false' }
      ],
    },
    {
      title: 'XfSplitterPanel Events',
      rows: [
        { name: 'update:size', desc: '面板尺寸变化', type: '(size: number) => void' },
        { name: 'collapse', desc: '折叠状态变化', type: '(collapsed: boolean) => void' }
      ],
    },
    {
      title: 'XfSplitterPanel Slots',
      rows: [{ name: 'default', desc: '面板内容', type: 'slot' }],
    },
  ],
  affix: [
    {
      title: 'Props',
      rows: [
        { name: 'offsetTop', desc: '距离滚动容器顶部的偏移，设置后按顶部固定', type: 'number | string' },
        { name: 'offsetBottom', desc: '距离滚动容器底部的偏移。未设置 offsetTop 时按底部固定', type: 'number | string' },
        { name: 'target', desc: '滚动容器。CSS 选择器、元素或返回元素的函数，默认监听 window', type: 'string | HTMLElement | Window | (() => HTMLElement | Window | null)' },
        { name: 'zIndex', desc: '固定后的层级，默认使用内部递增', type: 'number' },
        { name: 'disabled', desc: '禁用固定', type: 'boolean', default: 'false' }
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'change', desc: '固定状态变化', type: '(fixed: boolean) => void' },
        { name: 'scroll', desc: '滚动时触发', type: '(payload: { scrollTop: number; fixed: boolean }) => void' }
      ],
    },
    {
      title: 'Slots',
      rows: [{ name: 'default', desc: '需要固定的内容，作用域参数 fixed', type: '{ fixed: boolean }' }],
    },
  ],
  scrollbar: [
    {
      title: 'Props',
      rows: [
        { name: 'height', desc: '容器高度。数字按像素计算', type: 'number | string' },
        { name: 'maxHeight', desc: '最大高度，内容未超出时不出现滚动条', type: 'number | string' },
        { name: 'native', desc: '使用原生滚动条，并套用主题细滚动条样式', type: 'boolean', default: 'false' },
        { name: 'always', desc: '始终显示自定义滚动条，不再仅悬停时出现', type: 'boolean', default: 'false' },
        { name: 'size', desc: '滑块粗细', type: "'sm' | 'md' | 'lg'", default: "'md'" },
        { name: 'theme', desc: '滑块配色。dark 用于深色底', type: "'default' | 'dark'", default: "'default'" },
        { name: 'minSize', desc: '自定义滑块的最小边长', type: 'number', default: '20' },
        { name: 'noresize', desc: '不对内容尺寸变化做监听', type: 'boolean', default: 'false' },
        { name: 'wrapClass', desc: '滚动视口类名', type: 'string | string[] | Record<string, boolean>' },
        { name: 'wrapStyle', desc: '滚动视口样式', type: 'string | CSSProperties' },
        { name: 'viewClass', desc: '内容容器类名', type: 'string | string[] | Record<string, boolean>' },
        { name: 'viewStyle', desc: '内容容器样式', type: 'string | CSSProperties' },
        { name: 'tag', desc: '内容容器标签', type: 'string', default: "'div'" }
      ],
    },
    {
      title: 'Events',
      rows: [{ name: 'scroll', desc: '视口滚动', type: '(payload: { scrollTop: number; scrollLeft: number }) => void' }],
    },
    {
      title: 'Slots',
      rows: [{ name: 'default', desc: '可滚动内容', type: 'slot' }],
    },
    {
      title: 'Methods',
      rows: [
        { name: 'setScrollTop', desc: '设置纵向滚动位置', type: '(value: number) => void' },
        { name: 'setScrollLeft', desc: '设置横向滚动位置', type: '(value: number) => void' },
        { name: 'scrollTo', desc: '滚动到指定位置', type: '(options: ScrollToOptions | number, y?: number) => void' },
        { name: 'update', desc: '重新计算滑块尺寸', type: '() => void' }
      ],
    },
  ],
  menu: [
    {
      title: 'XfMenu Props',
      rows: [
        { name: 'mode', desc: '排列方式。inline 在内部展开，vertical / horizontal 以浮层展开', type: "'inline' | 'vertical' | 'horizontal'", default: "'inline'" },
        { name: 'theme', desc: '配色。放入侧栏且未指定时跟随侧栏', type: "'light' | 'dark'" },
        { name: 'collapse', desc: '收起为仅图标。放入侧栏且未指定时跟随侧栏', type: 'boolean', default: 'false' },
        { name: 'selectedKeys', desc: '当前选中项，支持 v-model:selectedKeys', type: 'string[]' },
        { name: 'defaultSelectedKeys', desc: '非受控时的初始选中项', type: 'string[]', default: '[]' },
        { name: 'openKeys', desc: '当前展开的子菜单，支持 v-model:openKeys', type: 'string[]' },
        { name: 'defaultOpenKeys', desc: '非受控时的初始展开项', type: 'string[]', default: '[]' },
        { name: 'accordion', desc: '同一层级只展开一个子菜单', type: 'boolean', default: 'false' },
        { name: 'multiple', desc: '允许多选', type: 'boolean', default: 'false' },
        { name: 'selectable', desc: '点击条目时是否选中', type: 'boolean', default: 'true' },
        { name: 'trigger', desc: '子菜单展开方式。inline 未收起时默认 click，其余默认 hover', type: "'hover' | 'click'" },
        { name: 'indent', desc: 'inline 子级水平缩进', type: 'number', default: '20' },
        { name: 'backgroundColor', desc: '菜单栏背景色。未设置时透明，深色主题下弹出层仍使用深色底', type: 'string' },
        { name: 'submenuColor', desc: '子菜单背景色。作用于内嵌子级区域和弹出层；未设置时弹出层跟随菜单栏背景', type: 'string' },
        { name: 'itemColor', desc: '未选中菜单项的文字颜色，含子菜单标题与弹出层中的条目', type: 'string' },
        { name: 'hoverBackgroundColor', desc: '悬停时的背景色。未设置时浅色为浅底，深色为半透明白', type: 'string' },
        { name: 'hoverTextColor', desc: '悬停时的文字颜色。未设置时保持当前文字色', type: 'string' },
        { name: 'activeBackgroundColor', desc: '选中项背景色', type: 'string' },
        { name: 'activeTextColor', desc: '选中项文字颜色', type: 'string' },
        { name: 'items', desc: '数据驱动的菜单项，可与插槽混用', type: 'XfMenuItemData[]' },
        { name: 'tag', desc: '根节点标签', type: 'string', default: "'nav'" }
],
    },
    {
      title: 'XfMenu Events',
      rows: [
        { name: 'update:selectedKeys', desc: '选中项变化', type: '(keys: string[]) => void' },
        { name: 'update:openKeys', desc: '展开项变化', type: '(keys: string[]) => void' },
        { name: 'click', desc: '点击条目，禁用项不触发', type: '(info: { index: string; path: string[]; event: Event }) => void' },
        { name: 'select', desc: '选中变化', type: '(info: { index: string; path: string[]; event: Event }) => void' },
        { name: 'openChange', desc: '展开项变化', type: '(keys: string[]) => void' }
],
    },
    {
      title: 'XfMenu Slots',
      rows: [{ name: 'default', desc: '菜单项，可使用 xf-menu-item / xf-sub-menu / xf-menu-group / xf-menu-divider', type: 'slot' }],
    },
    {
      title: 'XfMenuItemData',
      rows: [
        { name: 'key', desc: '唯一标识', type: 'string' },
        { name: 'label', desc: '文案', type: 'string' },
        { name: 'icon', desc: '图标名', type: 'string' },
        { name: 'disabled', desc: '禁用', type: 'boolean' },
        { name: 'danger', desc: '危险样式', type: 'boolean' },
        { name: 'href', desc: '渲染为链接', type: 'string' },
        { name: 'target', desc: '链接打开方式', type: 'string' },
        { name: 'title', desc: '收起时的提示文案，默认与 label 相同', type: 'string' },
        { name: 'type', desc: '节点类型。有 children 且非 group/item 时视为子菜单', type: "'item' | 'submenu' | 'group' | 'divider'" },
        { name: 'children', desc: '子项', type: 'XfMenuItemData[]' }
],
    },
    {
      title: 'XfMenuItem Props',
      rows: [
        { name: 'index', desc: '唯一标识', type: 'string' },
        { name: 'icon', desc: '图标名', type: 'string' },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' },
        { name: 'danger', desc: '危险样式', type: 'boolean', default: 'false' },
        { name: 'href', desc: '渲染为链接', type: 'string' },
        { name: 'target', desc: '链接打开方式', type: 'string' },
        { name: 'title', desc: '收起时的提示文案', type: 'string' }
],
    },
    {
      title: 'XfSubMenu Props',
      rows: [
        { name: 'index', desc: '唯一标识', type: 'string' },
        { name: 'icon', desc: '图标名', type: 'string' },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' },
        { name: 'title', desc: '标题。也可通过 title 插槽传入', type: 'string' }
],
    },
    {
      title: 'XfMenuGroup Props',
      rows: [{ name: 'title', desc: '分组标题', type: 'string' }],
    }
],
  navbar: [
    {
      title: 'Props',
      rows: [
        { name: 'height', desc: '高度', type: 'number | string', default: '56' },
        { name: 'bordered', desc: '显示底部分隔线', type: 'boolean', default: 'true' },
        { name: 'sticky', desc: '吸顶', type: 'boolean', default: 'false' },
        { name: 'ghost', desc: '透明底', type: 'boolean', default: 'false' },
        { name: 'theme', desc: '配色', type: "'light' | 'dark'", default: "'light'" },
        { name: 'tag', desc: '根节点标签', type: 'string', default: "'div'" }
],
    },
    {
      title: 'Slots',
      rows: [
        { name: 'brand', desc: '左侧品牌区', type: 'slot' },
        { name: 'default', desc: '中部内容，可放入水平菜单', type: 'slot' },
        { name: 'extra', desc: '右侧操作区', type: 'slot' }
],
    }
],
  breadcrumb: [
    {
      title: 'XfBreadcrumb Props',
      rows: [
        { name: 'separator', desc: '分隔符文案。传入 separator 插槽时以插槽为准', type: 'string', default: "'/'" },
        { name: 'separatorIcon', desc: '分隔符图标名，优先于 separator 文案', type: 'string' },
        { name: 'items', desc: '数据驱动的路径项，可与插槽二选一', type: 'XfBreadcrumbItemData[]' },
        { name: 'maxCount', desc: '最多显示的项数，超出时中间折叠为下拉', type: 'number' },
        { name: 'size', desc: '尺寸，不传则跟随 ConfigProvider', type: "'sm' | 'md' | 'lg'" },
        { name: 'tag', desc: '根节点标签', type: 'string', default: "'nav'" }
],
    },
    {
      title: 'XfBreadcrumb Events',
      rows: [{ name: 'click', desc: '点击路径项或下拉子项', type: '(info: { item?; href?; to?; event }) => void' }],
    },
    {
      title: 'XfBreadcrumb Slots',
      rows: [
        { name: 'default', desc: '路径项，可使用 xf-breadcrumb-item', type: 'slot' },
        { name: 'separator', desc: '自定义分隔符', type: 'slot' }
],
    },
    {
      title: 'XfBreadcrumbItemData',
      rows: [
        { name: 'key', desc: '唯一标识', type: 'string' },
        { name: 'label', desc: '文案', type: 'string' },
        { name: 'href', desc: '链接地址。最后一项不会渲染为链接', type: 'string' },
        { name: 'to', desc: '路由地址。存在 vue-router 时优先走路由跳转', type: 'string | object' },
        { name: 'replace', desc: '路由跳转时替换历史记录', type: 'boolean' },
        { name: 'target', desc: '链接打开方式', type: 'string' },
        { name: 'icon', desc: '前置图标名', type: 'string' },
        { name: 'disabled', desc: '禁用', type: 'boolean' },
        { name: 'children', desc: '下拉子项', type: 'XfBreadcrumbItemData[]' }
],
    },
    {
      title: 'XfBreadcrumbItem Props',
      rows: [
        { name: 'href', desc: '链接地址。最后一项不会渲染为链接', type: 'string' },
        { name: 'to', desc: '路由地址', type: 'string | object' },
        { name: 'replace', desc: '路由跳转时替换历史记录', type: 'boolean', default: 'false' },
        { name: 'target', desc: '链接打开方式', type: 'string' },
        { name: 'icon', desc: '前置图标名', type: 'string' },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' },
        { name: 'isLast', desc: '是否为当前页。不传则按在列表中的位置推断', type: 'boolean' }
],
    }
],
  tabs: [
    {
      title: 'XfTabs Props',
      rows: [
        { name: 'modelValue', desc: '当前项，支持 v-model', type: 'string' },
        { name: 'type', desc: '样式', type: "'line' | 'card' | 'border-card' | 'segment'", default: "'line'" },
        { name: 'tabPosition', desc: '标签位置', type: "'top' | 'right' | 'bottom' | 'left'", default: "'top'" },
        { name: 'closable', desc: '显示关闭按钮', type: 'boolean', default: 'false' },
        { name: 'addable', desc: '显示新增按钮', type: 'boolean', default: 'false' },
        { name: 'editable', desc: '同时开启关闭与新增', type: 'boolean', default: 'false' },
        { name: 'hideAdd', desc: '隐藏新增按钮，仍可关闭', type: 'boolean', default: 'false' },
        { name: 'stretch', desc: '标签均分父宽', type: 'boolean', default: 'false' },
        { name: 'size', desc: '尺寸，不传则跟随 ConfigProvider', type: "'sm' | 'md' | 'lg'" },
        { name: 'gutter', desc: '标签间距', type: 'number', default: '线型为 0，其余为 4' },
        { name: 'centered', desc: '标签在栏内居中', type: 'boolean', default: 'false' },
        { name: 'animated', desc: '指示条与内容切换动画', type: 'boolean', default: 'true' },
        { name: 'destroyOnHide', desc: '隐藏时销毁面板', type: 'boolean', default: 'false' },
        { name: 'lazy', desc: '首次选中后再渲染面板', type: 'boolean', default: 'false' },
        { name: 'beforeLeave', desc: '切换前钩子，返回 false 则取消', type: '(active, previous) => boolean | Promise<boolean>' },
        { name: 'items', desc: '数据驱动的标签项，可与插槽混用', type: 'XfTabItemData[]' }
],
    },
    {
      title: 'XfTabs Events',
      rows: [
        { name: 'update:modelValue', desc: '当前项变化', type: '(name: string) => void' },
        { name: 'tab-click', desc: '点击标签，禁用项不触发切换', type: '(name: string, event?: Event) => void' },
        { name: 'tab-change / change', desc: '当前项变化', type: '(name: string) => void' },
        { name: 'tab-remove', desc: '点击关闭', type: '(name: string) => void' },
        { name: 'tab-add', desc: '点击新增', type: '() => void' },
        { name: 'edit', desc: '新增或关闭', type: "(name: string | undefined, action: 'add' | 'remove') => void" }
],
    },
    {
      title: 'XfTabs Slots',
      rows: [
        { name: 'default', desc: '面板，可使用 xf-tab-pane', type: 'slot' },
        { name: 'extra', desc: '标签栏右侧操作', type: 'slot' },
        { name: 'extra-left', desc: '标签栏左侧操作', type: 'slot' },
        { name: 'add-icon', desc: '新增按钮内容', type: 'slot' },
        { name: 'panel', desc: '数据项面板。参数 { item }', type: 'slot' },
        { name: '[item.name]', desc: '指定数据项的面板', type: 'slot' }
],
    },
    {
      title: 'XfTabItemData',
      rows: [
        { name: 'name', desc: '唯一标识', type: 'string' },
        { name: 'label', desc: '文案', type: 'string' },
        { name: 'icon', desc: '前置图标名', type: 'string' },
        { name: 'disabled', desc: '禁用', type: 'boolean' },
        { name: 'closable', desc: '是否显示关闭。false 时即使 editable 也不显示', type: 'boolean' },
        { name: 'lazy', desc: '该项按需渲染', type: 'boolean' },
        { name: 'content', desc: '面板文案，也可用 panel 插槽', type: 'string' }
],
    },
    {
      title: 'XfTabPane Props',
      rows: [
        { name: 'name', desc: '唯一标识', type: 'string' },
        { name: 'label', desc: '标签文案', type: 'string' },
        { name: 'icon', desc: '前置图标名', type: 'string' },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' },
        { name: 'closable', desc: '是否显示关闭', type: 'boolean' },
        { name: 'lazy', desc: '首次选中后再渲染', type: 'boolean', default: 'false' },
        { name: 'forceRender', desc: '即使未选中也预先渲染', type: 'boolean', default: 'false' }
],
    },
    {
      title: 'XfTabPane Slots',
      rows: [{ name: 'default', desc: '面板内容', type: 'slot' }],
    }
],
  modal: [
    {
      title: 'XfModal Props',
      rows: [
        { name: 'modelValue', desc: '是否打开，支持 v-model', type: 'boolean', default: 'false' },
        { name: 'title', desc: '标题', type: 'string' },
        { name: 'subtitle', desc: '标题下方的补充说明', type: 'string' },
        { name: 'icon', desc: '标题前的图标名', type: 'string' },
        { name: 'width', desc: '面板宽度，优先于 size', type: 'string | number' },
        { name: 'size', desc: '预设宽度与内边距', type: "'sm' | 'md' | 'lg' | 'xl'", default: "'md'" },
        { name: 'align', desc: '垂直位置', type: "'center' | 'top'", default: "'center'" },
        { name: 'top', desc: 'align 为 top 时距离视口顶部的距离', type: 'string | number', default: "'12vh'" },
        { name: 'fullscreen', desc: '铺满视口', type: 'boolean', default: 'false' },
        { name: 'mask', desc: '显示遮罩。关闭后背后页面可以操作', type: 'boolean', default: 'true' },
        { name: 'maskClosable', desc: '点击遮罩关闭', type: 'boolean', default: 'true' },
        { name: 'maskColor', desc: '遮罩颜色', type: 'string' },
        { name: 'closable', desc: '显示关闭按钮', type: 'boolean', default: 'true' },
        { name: 'closeIcon', desc: '关闭按钮图标名', type: 'string', default: "'close'" },
        { name: 'keyboard', desc: '按 Esc 关闭最上层弹窗', type: 'boolean', default: 'true' },
        { name: 'lockScroll', desc: '打开时锁定页面滚动', type: 'boolean', default: 'true' },
        { name: 'destroyOnClose', desc: '关闭动画结束后销毁内容', type: 'boolean', default: 'false' },
        { name: 'draggable', desc: '按住标题栏拖动', type: 'boolean', default: 'false' },
        { name: 'zIndex', desc: '层级。不传则按打开顺序递增', type: 'number' },
        { name: 'appendTo', desc: '挂载节点', type: 'string | HTMLElement', default: "'body'" },
        { name: 'footer', desc: '底部按钮。不传时不显示；true 显示取消和确定；false 不渲染底部，包括插槽和 actions。设置 okText、cancelText、showOk 或 showCancel 时也会显示', type: 'boolean' },
        { name: 'actions', desc: '自定义底部按钮，传入后不再使用取消/确定', type: 'XfModalAction[]' },
        { name: 'okText', desc: '确定按钮文案', type: 'string', default: "'确定'" },
        { name: 'cancelText', desc: '取消按钮文案', type: 'string', default: "'取消'" },
        { name: 'okType', desc: '确定按钮类型', type: "'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'", default: "'primary'" },
        { name: 'okLoading', desc: '确定按钮加载中。actions 里 key 为 ok 的按钮也会进入加载', type: 'boolean', default: 'false' },
        { name: 'okDisabled', desc: '禁用确定按钮', type: 'boolean', default: 'false' },
        { name: 'cancelDisabled', desc: '禁用取消按钮', type: 'boolean', default: 'false' },
        { name: 'showOk', desc: '是否显示确定。底部按钮出现后生效', type: 'boolean' },
        { name: 'showCancel', desc: '是否显示取消。底部按钮出现后生效', type: 'boolean' },
        { name: 'closeOnOk', desc: '点击确定后关闭', type: 'boolean', default: 'true' },
        { name: 'footerAlign', desc: '底部按钮对齐', type: "'start' | 'center' | 'end'", default: "'end'" },
        { name: 'header', desc: '显示标题栏。false 时关闭按钮浮在右上角', type: 'boolean' },
        { name: 'bordered', desc: '标题栏和底部分隔线', type: 'boolean', default: 'true' },
        { name: 'loading', desc: '内容区加载状态', type: 'boolean', default: 'false' },
        { name: 'bodyStyle', desc: '内容区样式', type: 'Record<string, string>' },
        { name: 'panelClass', desc: '面板类名', type: 'string' },
        { name: 'beforeClose', desc: '关闭前回调，返回 false 则取消关闭', type: '(reason: XfModalCloseReason) => boolean | void | Promise<boolean | void>' }
],
    },
    {
      title: 'XfModal Events',
      rows: [
        { name: 'update:modelValue', desc: '打开状态变化', type: '(open: boolean) => void' },
        { name: 'open', desc: '开始打开', type: '() => void' },
        { name: 'opened', desc: '打开动画结束', type: '() => void' },
        { name: 'close', desc: '请求关闭并已通过 beforeClose', type: '(reason: XfModalCloseReason) => void' },
        { name: 'closed', desc: '关闭动画结束', type: '() => void' },
        { name: 'ok', desc: '点击确定，或 actions 中 key 为 ok 的按钮', type: '() => void' },
        { name: 'cancel', desc: '点击取消，或 actions 中 key 为 cancel 的按钮', type: '() => void' },
        { name: 'action', desc: '点击 actions 中的任意按钮', type: '(action: XfModalAction) => void' }
],
    },
    {
      title: 'XfModal Slots',
      rows: [
        { name: 'default', desc: '内容', type: 'slot' },
        { name: 'title', desc: '标题', type: 'slot' },
        { name: 'header', desc: '替换整个标题内容', type: 'slot' },
        { name: 'subtitle', desc: '副标题', type: 'slot' },
        { name: 'extra', desc: '标题栏右侧、关闭按钮之前', type: 'slot' },
        { name: 'close-icon', desc: '关闭按钮图标', type: 'slot' },
        { name: 'footer', desc: '底部。参数 { actions, close }', type: 'slot' }
],
    },
    {
      title: 'XfModalAction',
      rows: [
        { name: 'key', desc: '唯一标识。ok / cancel 会额外触发对应事件，并带有默认关闭行为', type: 'string' },
        { name: 'label', desc: '文案', type: 'string' },
        { name: 'type', desc: '按钮类型', type: "'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'" },
        { name: 'plain', desc: '朴素按钮', type: 'boolean' },
        { name: 'text', desc: '文字按钮', type: 'boolean' },
        { name: 'dashed', desc: '虚线按钮', type: 'boolean' },
        { name: 'round', desc: '圆角按钮', type: 'boolean' },
        { name: 'disabled', desc: '禁用', type: 'boolean' },
        { name: 'loading', desc: '加载中', type: 'boolean' },
        { name: 'icon', desc: '图标名', type: 'string' },
        { name: 'autofocus', desc: '打开后聚焦该按钮', type: 'boolean' },
        { name: 'close', desc: '点击后关闭。ok 默认跟随 closeOnOk，cancel 默认为 true，其余默认为 false', type: 'boolean' }
],
    }
],
  drawer: [
    {
      title: 'XfDrawer Props',
      rows: [
        { name: 'modelValue', desc: '是否打开，支持 v-model', type: 'boolean', default: 'false' },
        { name: 'title', desc: '标题', type: 'string' },
        { name: 'placement', desc: '滑出方向', type: "'right' | 'left' | 'top' | 'bottom'", default: "'right'" },
        { name: 'size', desc: '尺寸。左右方向为宽度，上下方向为高度。数字按像素计算', type: 'string | number', default: "'420px' / '300px'" },
        { name: 'mask', desc: '显示遮罩。关闭后背后页面可以操作', type: 'boolean', default: 'true' },
        { name: 'maskClosable', desc: '点击遮罩关闭', type: 'boolean', default: 'true' },
        { name: 'closable', desc: '显示关闭按钮', type: 'boolean', default: 'true' },
        { name: 'keyboard', desc: '按 Esc 关闭最上层弹层', type: 'boolean', default: 'true' },
        { name: 'lockScroll', desc: '打开时锁定页面滚动', type: 'boolean', default: 'true' },
        { name: 'destroyOnClose', desc: '关闭动画结束后销毁内容', type: 'boolean', default: 'false' },
        { name: 'zIndex', desc: '层级。不传则按打开顺序递增', type: 'number' },
        { name: 'appendTo', desc: '挂载节点', type: 'string | HTMLElement', default: "'body'" },
        { name: 'header', desc: '显示标题栏。false 时连关闭按钮一起隐藏', type: 'boolean' },
        { name: 'bodyStyle', desc: '内容区样式', type: 'Record<string, string>' },
        { name: 'beforeClose', desc: '关闭前回调，返回 false 则取消关闭', type: '(reason: XfDrawerCloseReason) => boolean | void | Promise<boolean | void>' }
],
    },
    {
      title: 'XfDrawer Events',
      rows: [
        { name: 'update:modelValue', desc: '打开状态变化', type: '(open: boolean) => void' },
        { name: 'open', desc: '开始打开', type: '() => void' },
        { name: 'opened', desc: '打开动画结束', type: '() => void' },
        { name: 'close', desc: '请求关闭并已通过 beforeClose', type: '(reason: XfDrawerCloseReason) => void' },
        { name: 'closed', desc: '关闭动画结束', type: '() => void' }
],
    },
    {
      title: 'XfDrawer Slots',
      rows: [
        { name: 'default', desc: '内容', type: 'slot' },
        { name: 'title', desc: '标题', type: 'slot' },
        { name: 'header', desc: '替换整个标题内容', type: 'slot' },
        { name: 'footer', desc: '底部操作区。传入后才会渲染底部。参数 { close }', type: 'slot' }
],
    }
],
  switch: [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '是否打开，支持 v-model', type: 'boolean', default: 'false' },
        { name: 'size', desc: '尺寸，不传则跟随 ConfigProvider', type: "'sm' | 'md' | 'lg'" },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' },
        { name: 'loading', desc: '加载中，不可切换', type: 'boolean', default: 'false' },
        { name: 'activeColor', desc: '打开时轨道颜色', type: 'string' },
        { name: 'inactiveColor', desc: '关闭时轨道颜色', type: 'string' }
],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '开关变化', type: '(value: boolean) => void' },
        { name: 'change', desc: '开关变化', type: '(value: boolean) => void' }
],
    }
],
  slider: [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '当前值，支持 v-model。范围模式为 [min, max]', type: 'number | [number, number]', default: '0' },
        { name: 'min', desc: '最小值', type: 'number', default: '0' },
        { name: 'max', desc: '最大值', type: 'number', default: '100' },
        { name: 'step', desc: '步长', type: 'number', default: '1' },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' },
        { name: 'range', desc: '范围选择，显示两个滑块', type: 'boolean', default: 'false' },
        { name: 'vertical', desc: '竖向', type: 'boolean', default: 'false' },
        { name: 'height', desc: '竖向时的轨道高度', type: 'number | string', default: '200' },
        { name: 'showStops', desc: '显示间断点', type: 'boolean', default: 'false' },
        { name: 'showTooltip', desc: '悬停或拖动时显示当前值', type: 'boolean', default: 'true' },
        { name: 'formatTooltip', desc: '格式化提示文案', type: '(value: number) => string' },
        { name: 'marks', desc: '刻度标记，键为数值，值为文案', type: 'Record<number, string>' },
        { name: 'size', desc: '尺寸，不传则跟随 ConfigProvider', type: "'sm' | 'md' | 'lg'" },
        { name: 'placement', desc: '提示出现方向', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'" }
],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '值变化', type: '(value: number | [number, number]) => void' },
        { name: 'input', desc: '拖动过程中触发', type: '(value: number | [number, number]) => void' },
        { name: 'change', desc: '松开或键盘调整结束后触发', type: '(value: number | [number, number]) => void' }
],
    }
],
  alert: [
    {
      title: 'Props',
      rows: [
        { name: 'type', desc: '状态', type: "'success' | 'warning' | 'danger' | 'info'", default: "'info'" },
        { name: 'title', desc: '标题', type: 'string' },
        { name: 'closable', desc: '显示关闭按钮', type: 'boolean', default: 'false' },
        { name: 'banner', desc: '通栏样式', type: 'boolean', default: 'false' }
],
    },
    {
      title: 'Events',
      rows: [{ name: 'close', desc: '点击关闭按钮', type: '(event: MouseEvent) => void' }],
    },
    {
      title: 'Slots',
      rows: [
        { name: 'title', desc: '标题，优先于 title 属性', type: 'slot' },
        { name: 'default', desc: '正文', type: 'slot' }
],
    }
],
  timeline: [
    {
      title: 'XfTimeline Props',
      rows: [
        { name: 'mode', desc: '节点与内容的相对位置。alternate 时奇偶项分列两侧', type: "'left' | 'right' | 'alternate'", default: "'left'" },
        { name: 'direction', desc: '轴线方向', type: "'vertical' | 'horizontal'", default: "'vertical'" },
        { name: 'reverse', desc: '反转 items 的顺序。尾节点仍留在末尾。插槽内容请自行排列', type: 'boolean', default: 'false' },
        { name: 'pending', desc: '在末尾追加尾节点。传入字符串作为文案；true 时显示「进行中」', type: 'boolean | string', default: 'false' },
        { name: 'size', desc: '尺寸，不传则跟随 ConfigProvider', type: "'sm' | 'md' | 'lg'" },
        { name: 'items', desc: '数据驱动的节点。传入后不再渲染默认插槽', type: 'XfTimelineItemData[]' }
],
    },
    {
      title: 'XfTimeline Slots',
      rows: [
        { name: 'default', desc: '节点，可使用 xf-timeline-item。传入 items 时不渲染', type: 'slot' },
        { name: 'pending', desc: '尾节点正文，优先于 pending 文案', type: 'slot' }
],
    },
    {
      title: 'XfTimelineItemData',
      rows: [
        { name: 'key', desc: '唯一标识', type: 'string' },
        { name: 'time', desc: '时间', type: 'string' },
        { name: 'title', desc: '标题', type: 'string' },
        { name: 'content', desc: '正文', type: 'string' },
        { name: 'type', desc: '节点语义色', type: "'primary' | 'success' | 'warning' | 'danger' | 'info'", default: "'primary'" },
        { name: 'color', desc: '自定义节点颜色，优先于 type', type: 'string' },
        { name: 'icon', desc: '节点图标名。传入后节点改为圆形图标', type: 'string' },
        { name: 'hollow', desc: '空心节点', type: 'boolean', default: 'false' },
        { name: 'placement', desc: '横向时内容在轴线上方或下方', type: "'top' | 'bottom'" }
],
    },
    {
      title: 'XfTimelineItem Props',
      rows: [
        { name: 'time', desc: '时间', type: 'string' },
        { name: 'title', desc: '标题', type: 'string' },
        { name: 'type', desc: '节点语义色', type: "'primary' | 'success' | 'warning' | 'danger' | 'info'", default: "'primary'" },
        { name: 'color', desc: '自定义节点颜色，优先于 type', type: 'string' },
        { name: 'icon', desc: '节点图标名', type: 'string' },
        { name: 'hollow', desc: '空心节点', type: 'boolean', default: 'false' },
        { name: 'placement', desc: '横向时内容在轴线上方或下方', type: "'top' | 'bottom'" },
        { name: 'pending', desc: '作为尾节点，连线改为虚线', type: 'boolean', default: 'false' }
],
    },
    {
      title: 'XfTimelineItem Slots',
      rows: [
        { name: 'default', desc: '正文', type: 'slot' },
        { name: 'title', desc: '标题，优先于 title 属性。可放入 XfTag 显示状态', type: 'slot' },
        { name: 'time', desc: '时间，优先于 time 属性', type: 'slot' },
        { name: 'dot', desc: '自定义节点', type: 'slot' }
],
    }
],
  statistic: [
    {
      title: 'XfStatistic Props',
      rows: [
        { name: 'title', desc: '标题', type: 'string' },
        { name: 'value', desc: '数值。无法解析为数字时按原文显示', type: 'number | string' },
        { name: 'precision', desc: '小数位数。不传则按原值显示', type: 'number' },
        { name: 'prefix', desc: '数值前缀', type: 'string' },
        { name: 'suffix', desc: '数值后缀', type: 'string' },
        { name: 'groupSeparator', desc: '千分位分隔符。空字符串关闭分组', type: 'string', default: "','" },
        { name: 'decimalSeparator', desc: '小数点', type: 'string', default: "'.'" },
        { name: 'valueStyle', desc: '数值样式', type: 'CSSProperties' },
        { name: 'loading', desc: '加载占位', type: 'boolean', default: 'false' },
        { name: 'trend', desc: '趋势方向，显示箭头与语义色', type: "'up' | 'down' | 'flat'" },
        { name: 'trendText', desc: '趋势附加文案', type: 'string' }
      ],
    },
    {
      title: 'XfStatistic Slots',
      rows: [
        { name: 'title', desc: '标题', type: 'slot' },
        { name: 'prefix', desc: '数值前缀', type: 'slot' },
        { name: 'suffix', desc: '数值后缀', type: 'slot' },
        { name: 'trend', desc: '趋势区域', type: 'slot' }
      ],
    },
    {
      title: 'XfCountdown Props',
      rows: [
        { name: 'title', desc: '标题', type: 'string' },
        { name: 'value', desc: '截止时间。时间戳、Date 或可被 Date.parse 解析的字符串', type: 'number | Date | string' },
        { name: 'format', desc: '展示格式。支持 DD / HH / mm / ss', type: 'string', default: "'HH:mm:ss'" },
        { name: 'prefix', desc: '数值前缀', type: 'string' },
        { name: 'suffix', desc: '数值后缀', type: 'string' },
        { name: 'valueStyle', desc: '数值样式', type: 'CSSProperties' }
      ],
    },
    {
      title: 'XfCountdown Events',
      rows: [
        { name: 'finish', desc: '倒计时结束', type: '() => void' },
        { name: 'change', desc: '剩余毫秒变化', type: '(remain: number) => void' }
      ],
    },
    {
      title: 'XfCountdown Slots',
      rows: [
        { name: 'title', desc: '标题', type: 'slot' },
        { name: 'prefix', desc: '数值前缀', type: 'slot' },
        { name: 'suffix', desc: '数值后缀', type: 'slot' }
      ],
    },
  ],
  watermark: [
    {
      title: 'Props',
      rows: [
        { name: 'content', desc: '水印文字。字符串或字符串数组', type: 'string | string[]' },
        { name: 'image', desc: '水印图片地址，优先于 content', type: 'string' },
        { name: 'width', desc: '水印单元宽度', type: 'number' },
        { name: 'height', desc: '水印单元高度', type: 'number' },
        { name: 'rotate', desc: '旋转角度', type: 'number', default: '-22' },
        { name: 'gap', desc: '水印间距 [水平, 垂直]', type: '[number, number]', default: '[72, 56]' },
        { name: 'offset', desc: '背景起始偏移 [水平, 垂直]，默认各为间距的一半', type: '[number, number]' },
        { name: 'zIndex', desc: '水印层层级', type: 'number' },
        { name: 'opacity', desc: '整体不透明度', type: 'number', default: '1' },
        { name: 'font', desc: '文字样式。含 color / fontSize / fontWeight / fontFamily / fontStyle', type: 'XfWatermarkFont' }
      ],
    },
    {
      title: 'Slots',
      rows: [{ name: 'default', desc: '被叠印的内容', type: 'slot' }],
    },
  ],
  qrcode: [
    {
      title: 'Props',
      rows: [
        { name: 'value', desc: '编码内容', type: 'string' },
        { name: 'size', desc: '边长，单位像素', type: 'number', default: '160' },
        { name: 'color', desc: '前景色', type: 'string' },
        { name: 'background', desc: '背景色', type: 'string' },
        { name: 'level', desc: '容错级别', type: "'L' | 'M' | 'Q' | 'H'", default: "'M'" },
        { name: 'margin', desc: '静区模块数', type: 'number', default: '2' },
        { name: 'dot', desc: '数据点形状', type: "'square' | 'rounded' | 'dot'", default: "'square'" },
        { name: 'anchor', desc: '定位点形状', type: "'square' | 'rounded' | 'leaf'", default: "'square'" },
        { name: 'icon', desc: '中心图标地址', type: 'string' },
        { name: 'iconSize', desc: '中心图标边长', type: 'number', default: '28' },
        { name: 'bordered', desc: '显示边框', type: 'boolean', default: 'true' },
        { name: 'status', desc: '覆盖层状态', type: "'active' | 'expired' | 'loading' | 'scanned'", default: "'active'" },
        { name: 'statusText', desc: '覆盖层文案', type: 'string' }
      ],
    },
    {
      title: 'Events',
      rows: [{ name: 'refresh', desc: '过期态点击刷新', type: '() => void' }],
    },
    {
      title: 'Methods',
      rows: [
        { name: 'toDataURL', desc: '导出图片地址', type: '(type?: string) => string' },
        { name: 'download', desc: '下载为文件', type: '(name?: string) => void' }
      ],
    },
  ],
  confirm: [
    {
      title: 'confirm(options)',
      rows: [
        { name: 'title', desc: '标题', type: 'string' },
        { name: 'content', desc: '正文', type: 'string' },
        { name: 'type', desc: '图标语义', type: "'info' | 'success' | 'warning' | 'danger'" },
        { name: 'okText', desc: '确定按钮文案', type: 'string' },
        { name: 'cancelText', desc: '取消按钮文案', type: 'string' },
        { name: 'okType', desc: '确定按钮类型', type: 'XfButtonType' },
        { name: 'showCancel', desc: '显示取消按钮。false 时为仅提示', type: 'boolean', default: 'true' }
      ],
    },
    {
      title: '快捷方法',
      rows: [
        { name: 'confirm.info / success / warning / danger', desc: '带语义图标的确认，返回 Promise<boolean>', type: '(content: string, title?: string) => Promise<boolean>' },
        { name: 'confirm.alert', desc: '仅确定的提示', type: '(content: string, title?: string) => Promise<boolean>' }
      ],
    },
  ],
  segmented: [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '当前选中值，支持 v-model', type: 'string | number' },
        { name: 'options', desc: '选项。字符串或 { value, label, icon, disabled }', type: 'Array<string | number | XfSegmentedOption>' },
        { name: 'size', desc: '尺寸，不传则跟随 ConfigProvider', type: "'sm' | 'md' | 'lg'" },
        { name: 'block', desc: '撑满父宽，选项均分', type: 'boolean', default: 'false' },
        { name: 'disabled', desc: '整体禁用', type: 'boolean', default: 'false' },
        { name: 'shape', desc: '外形', type: "'round' | 'rect'", default: "'round'" }
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '选中值变化', type: '(value: string | number) => void' },
        { name: 'change', desc: '选中值变化', type: '(value: string | number) => void' }
      ],
    },
    {
      title: 'XfSegmentedOption',
      rows: [
        { name: 'value', desc: '选项值', type: 'string | number' },
        { name: 'label', desc: '文案，默认与 value 相同', type: 'string' },
        { name: 'icon', desc: '前置图标名', type: 'string' },
        { name: 'disabled', desc: '禁用该项', type: 'boolean' }
      ],
    },
  ],
  descriptions: [
    {
      title: 'XfDescriptions Props',
      rows: [
        { name: 'title', desc: '标题', type: 'string' },
        { name: 'extra', desc: '标题栏右侧内容', type: 'string' },
        { name: 'column', desc: '一行的描述项数量', type: 'number', default: '3' },
        { name: 'bordered', desc: '显示边框', type: 'boolean', default: 'false' },
        { name: 'size', desc: '尺寸，不传则跟随 ConfigProvider', type: "'sm' | 'md' | 'lg'" },
        { name: 'layout', desc: '排列方向', type: "'horizontal' | 'vertical'", default: "'horizontal'" },
        { name: 'colon', desc: '显示标签后的冒号', type: 'boolean', default: 'true' },
        { name: 'labelWidth', desc: '标签列宽', type: 'number | string' },
        { name: 'items', desc: '数据驱动的描述项，与插槽二选一', type: 'XfDescriptionsItemData[]' }
      ],
    },
    {
      title: 'XfDescriptions Slots',
      rows: [
        { name: 'title', desc: '标题', type: 'slot' },
        { name: 'extra', desc: '标题栏右侧', type: 'slot' },
        { name: 'default', desc: '描述项，使用 xf-descriptions-item', type: 'slot' }
      ],
    },
    {
      title: 'XfDescriptionsItem Props',
      rows: [
        { name: 'label', desc: '标签', type: 'string' },
        { name: 'span', desc: '占据列数', type: 'number', default: '1' },
        { name: 'labelAlign', desc: '标签对齐', type: "'left' | 'center' | 'right'" },
        { name: 'align', desc: '内容对齐', type: "'left' | 'center' | 'right'" }
      ],
    },
    {
      title: 'XfDescriptionsItem Slots',
      rows: [
        { name: 'default', desc: '内容', type: 'slot' },
        { name: 'label', desc: '标签，优先于 label 属性', type: 'slot' }
      ],
    },
  ],
  masonry: [
    {
      title: 'Props',
      rows: [
        {
          name: 'columns',
          desc: '列数，固定数字或按断点配置的对象，如 { xs: 1, md: 2, lg: 4 }',
          type: 'number | Partial<Record<XfBreakpoint, number>>',
          default: '3',
        },
        {
          name: 'gutter',
          desc: '子项间距。数值同时作用于横纵；[横向, 纵向] 分别指定；均可按断点配置',
          type: 'number | Partial<Record<XfBreakpoint, number>> | [XfMasonryGap, XfMasonryGap]',
          default: '0',
        },
        { name: 'items', desc: '数据项。与 itemRender 或默认插槽配合使用', type: 'XfMasonryItem[]' },
        { name: 'itemRender', desc: '子项渲染函数，参数为 { ...item, index, column }', type: '(item) => unknown' },
        { name: 'fresh', desc: '持续监听子项尺寸变化，默认只在数据与列数变化时重排', type: 'boolean', default: 'false' },
      ],
    },
    {
      title: 'Events',
      rows: [
        {
          name: 'layout-change',
          desc: '子项列分配变化时触发，返回每项的 key 与所在列',
          type: '(info: Array<{ key: string | number; column: number }>) => void',
        },
      ],
    },
    {
      title: 'Slots',
      rows: [
        { name: 'default', desc: '子项内容。带 items 时作用域参数为 { item, index, column }；不带 items 时每个直接子节点作为一项', type: 'slot' },
      ],
    },
    {
      title: 'Expose',
      rows: [
        { name: 'measure', desc: '重新测量子项高度并重排', type: '() => void' },
        { name: 'getElement', desc: '获取根元素', type: '() => HTMLElement | null' },
      ],
    },
    {
      title: 'XfMasonryItem',
      rows: [
        { name: 'key', desc: '唯一标识，未提供时按顺序下标', type: 'string | number' },
        { name: 'data', desc: '自定义数据，原样传给 itemRender 与插槽', type: 'unknown' },
        { name: 'children', desc: '直接把内容挂到子项上，优先于 itemRender 与默认插槽', type: 'unknown' },
        { name: 'column', desc: '固定放入某一列（从 0 开始）', type: 'number' },
        { name: 'height', desc: '指定高度（像素），首帧测量前可用它避免抖动', type: 'number' },
      ],
    },
  ],
  tooltip: [
    {
      title: 'Props',
      rows: [
        { name: 'content', desc: '提示文案，也可用 content 插槽', type: 'string' },
        { name: 'placement', desc: '方向', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'" },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' },
        { name: 'delay', desc: '显示延迟毫秒', type: 'number', default: '80' }
],
    },
    {
      title: 'Slots',
      rows: [
        { name: 'default', desc: '触发元素', type: 'slot' },
        { name: 'content', desc: '提示内容，优先于 content 属性', type: 'slot' }
],
    }
],
  message: [
    {
      title: '方法',
      rows: [
        { name: 'message.success / info / warning / danger', desc: '弹出对应类型提示，返回实例 id。第二个参数为时长，或传入配置对象', type: '(content: string | options, duration?: number) => number' },
        { name: 'message.open', desc: '完整配置，返回实例 id', type: '(options | string) => number' },
        { name: 'message.close', desc: '关闭指定提示', type: '(id: number) => void' },
        { name: 'message.closeAll', desc: '关闭全部提示', type: '() => void' }
],
    },
    {
      title: 'Options',
      rows: [
        { name: 'content', desc: '提示文案', type: 'string' },
        { name: 'type', desc: '类型', type: "'success' | 'info' | 'warning' | 'danger'", default: "'info'" },
        { name: 'duration', desc: '自动关闭的毫秒数，0 表示不自动关闭', type: 'number', default: '3000' },
        { name: 'closable', desc: '显示关闭按钮。duration 为 0 时默认 true', type: 'boolean', default: 'false' },
        { name: 'icon', desc: '自定义图标名', type: 'string' },
        { name: 'color', desc: '自定义文字与图标颜色', type: 'string' }
],
    }
],
  notification: [
    {
      title: '方法',
      rows: [
        { name: 'notification.success / info / warning / danger', desc: '弹出对应类型通知，返回实例 id。参数为文案，或传入配置对象', type: '(content: string | options, title?: string) => number' },
        { name: 'notification.open', desc: '完整配置，返回实例 id', type: '(options | string) => number' },
        { name: 'notification.close', desc: '关闭指定通知', type: '(id: number) => void' },
        { name: 'notification.closeAll', desc: '关闭全部通知', type: '() => void' }
],
    },
    {
      title: 'Options',
      rows: [
        { name: 'title', desc: '标题。不传时只显示正文', type: 'string' },
        { name: 'content', desc: '正文', type: 'string' },
        { name: 'type', desc: '类型，决定图标颜色', type: "'success' | 'info' | 'warning' | 'danger'", default: "'info'" },
        { name: 'duration', desc: '自动关闭的毫秒数，0 表示不自动关闭', type: 'number', default: '4500' },
        { name: 'closable', desc: '显示关闭按钮', type: 'boolean', default: 'true' },
        { name: 'placement', desc: '展示位置。同角的按时间堆叠，顶部最新一条贴屏幕上缘', type: "'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'", default: "'top-right'" },
        { name: 'icon', desc: '自定义图标名', type: 'string' },
        { name: 'onClick', desc: '点击通知卡片时触发', type: '(id: number) => void' }
],
    }
],
  'config-provider': [
    {
      title: 'Props',
      rows: [
        { name: 'prefix', desc: '类名前缀', type: 'string', default: "'xf'" },
        { name: 'theme', desc: '主题', type: "'light' | 'dark' | 'system'", default: "'system'" },
        { name: 'size', desc: '控件默认尺寸', type: "'sm' | 'md' | 'lg'", default: "'md'" },
        { name: 'zIndex', desc: '弹层起始层级', type: 'number', default: '2000' }
],
    },
    {
      title: 'Slots',
      rows: [{ name: 'default', desc: '受配置影响的子树', type: 'slot' }],
    }
],
  'theme-toggle': [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '当前主题，支持 v-model。点击后写入 light 或 dark', type: "'light' | 'dark' | 'system'" },
        {
          name: 'transition',
          desc: '整页过渡。circle-* 圆形扩散，wipe-* 方向/对角擦除，grid 栅格，pinwheel 风车，doors / doors-y 对开，diamond / rect / cross 中心展开，blinds 百叶窗，sweep 扇形，corners 四角，vortex 旋涡，fade 淡入，none 无动画',
          type: "'circle-click' | 'circle-center' | 'wipe-up' | 'wipe-down' | 'wipe-left' | 'wipe-right' | 'wipe-diagonal' | 'wipe-diagonal-tr' | 'wipe-diagonal-bl' | 'wipe-diagonal-br' | 'grid' | 'pinwheel' | 'doors' | 'doors-y' | 'diamond' | 'rect' | 'cross' | 'blinds' | 'sweep' | 'corners' | 'vortex' | 'fade' | 'none'",
          default: "'circle-click'",
        },
        { name: 'duration', desc: '过渡时长，毫秒', type: 'number', default: '2000' },
        { name: 'size', desc: '尺寸，不传则跟随 ConfigProvider', type: "'sm' | 'md' | 'lg'" },
        { name: 'round', desc: '圆形按钮', type: 'boolean', default: 'false' },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' }
],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '主题变化，值为 light 或 dark', type: "(theme: 'light' | 'dark') => void" },
        { name: 'change', desc: '主题变化', type: "(theme: 'light' | 'dark') => void" },
        { name: 'click', desc: '点击按钮时触发', type: '(event: MouseEvent) => void' }
],
    },
    {
      title: 'Slots',
      rows: [{ name: 'default', desc: '自定义按钮内容，默认按当前主题显示月亮或太阳图标', type: 'slot' }],
    },
    {
      title: 'transitionTheme',
      rows: [
        { name: 'theme', desc: '目标主题', type: "'light' | 'dark' | 'system'" },
        { name: 'options.mode', desc: '过渡模式，同 transition', type: 'XfThemeTransition', default: "'fade'" },
        { name: 'options.duration', desc: '时长，毫秒', type: 'number', default: '2000' },
        { name: 'options.origin', desc: '扩散原点，视口坐标。circle-click 使用点击位置', type: '{ x: number; y: number }' },
        { name: 'options.update', desc: '切换时同步更新的回调，等待其完成后重新生成快照', type: '() => void | Promise<void>' }
],
    }
],
  pagination: [
    {
      title: 'Props',
      rows: [
        { name: 'current', desc: '当前页，从 1 开始，支持 v-model:current', type: 'number', default: '1' },
        { name: 'pageSize', desc: '每页条数，支持 v-model:pageSize', type: 'number', default: '10' },
        { name: 'total', desc: '总条数', type: 'number', default: '0' },
        { name: 'pageSizeOptions', desc: '每页条数档位。当前 pageSize 不在列表中时会自动并入', type: 'number[]', default: '[10, 20, 50, 100]' },
        { name: 'showSizeChanger', desc: '显示每页条数选择', type: 'boolean', default: 'true' },
        { name: 'showQuickJumper', desc: '显示页码跳转', type: 'boolean', default: 'false' },
        { name: 'showTotal', desc: '显示总条数', type: 'boolean', default: 'true' },
        { name: 'hideOnSinglePage', desc: '仅一页时隐藏', type: 'boolean', default: 'false' },
        { name: 'simple', desc: '简洁模式，只显示当前页 / 总页数', type: 'boolean', default: 'false' },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' },
        { name: 'size', desc: '尺寸，不传则跟随 ConfigProvider', type: "'sm' | 'md' | 'lg'" }
],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:current', desc: '当前页变化', type: '(page: number) => void' },
        { name: 'update:pageSize', desc: '每页条数变化', type: '(size: number) => void' },
        { name: 'change', desc: '页码或每页条数变化', type: '(current: number, pageSize: number) => void' }
],
    }
],
  backtop: [
    {
      title: 'Props',
      rows: [
        { name: 'target', desc: '滚动容器，CSS 选择器或元素。默认监听 window', type: 'string | HTMLElement' },
        { name: 'visibilityHeight', desc: '滚动超过该高度后显示', type: 'number', default: '200' },
        { name: 'right', desc: '距离右边缘', type: 'number', default: '40' },
        { name: 'bottom', desc: '距离底边缘', type: 'number', default: '40' }
],
    },
    {
      title: 'Events',
      rows: [{ name: 'click', desc: '点击按钮时触发', type: '(event: MouseEvent) => void' }],
    },
    {
      title: 'Slots',
      rows: [{ name: 'default', desc: '自定义按钮内容', type: 'slot' }],
    }
],
  'float-button': [
    {
      title: 'XfFloatButton Props',
      rows: [
        { name: 'type', desc: '按钮类型', type: "'default' | 'primary'", default: "'default'" },
        { name: 'shape', desc: '外形。方形可放下文字说明', type: "'circle' | 'square'", default: "'circle'" },
        { name: 'icon', desc: '图标名，也可用 #icon 插槽', type: 'string' },
        { name: 'description', desc: '图标下方的文字说明', type: 'string' },
        { name: 'tooltip', desc: '悬停时显示的文字提示', type: 'string' },
        { name: 'href', desc: '作为链接渲染时的地址', type: 'string' },
        { name: 'target', desc: '链接的 target', type: 'string' },
        { name: 'badge', desc: '角标配置，透传给 Badge', type: 'XfFloatButtonBadge' },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' },
        { name: 'right', desc: '距离视口右边缘的距离，单位 px', type: 'number', default: '24' },
        { name: 'bottom', desc: '距离视口底边缘的距离，单位 px', type: 'number', default: '24' },
        { name: 'inline', desc: '随文档流排列而非固定定位', type: 'boolean', default: 'false' },
      ],
    },
    {
      title: 'XfFloatButton Events & Slots',
      rows: [
        { name: 'click', desc: '点击时触发', type: '(event: MouseEvent) => void' },
        { name: 'icon', desc: '替换图标', type: 'slot' },
        { name: 'description', desc: '替换文字说明', type: 'slot' },
        { name: 'tooltip', desc: '替换提示内容', type: 'slot' },
      ],
    },
    {
      title: 'XfFloatButtonGroup Props',
      rows: [
        { name: 'open', desc: '展开状态，支持 v-model:open', type: 'boolean' },
        { name: 'trigger', desc: '触发方式。不传时为静态堆叠，不显示展开按钮', type: "'click' | 'hover'" },
        { name: 'shape', desc: '子按钮外形', type: "'circle' | 'square'", default: "'circle'" },
        { name: 'type', desc: '展开按钮类型', type: "'default' | 'primary'", default: "'default'" },
        { name: 'icon', desc: '收起时展开按钮的图标名', type: 'string', default: "'menu'" },
        { name: 'closeIcon', desc: '展开时展开按钮的图标名', type: 'string', default: "'close'" },
        { name: 'tooltip', desc: '展开按钮的悬停提示', type: 'string' },
        { name: 'description', desc: '展开按钮下方的文字说明', type: 'string' },
        { name: 'placement', desc: '子按钮展开方向', type: "'top' | 'bottom'", default: "'top'" },
        { name: 'right', desc: '距离视口右边缘的距离，单位 px', type: 'number', default: '24' },
        { name: 'bottom', desc: '距离视口底边缘的距离，单位 px', type: 'number', default: '24' },
        { name: 'inline', desc: '随文档流排列而非固定定位', type: 'boolean', default: 'false' },
      ],
    },
    {
      title: 'XfFloatButtonGroup Events & Slots',
      rows: [
        { name: 'update:open', desc: '展开状态变化', type: '(open: boolean) => void' },
        { name: 'open-change', desc: '展开状态变化', type: '(open: boolean) => void' },
        { name: 'default', desc: '组内的 XfFloatButton 列表', type: 'slot' },
        { name: 'closeIcon', desc: '自定义展开时的关闭图标', type: 'slot' },
        { name: 'icon', desc: '自定义收起时的图标', type: 'slot' },
      ],
    },
    {
      title: 'XfFloatButtonBadge',
      rows: [
        { name: 'value', desc: '角标数值', type: 'number | string' },
        { name: 'max', desc: '超过时显示 max+', type: 'number' },
        { name: 'dot', desc: '显示红点', type: 'boolean' },
        { name: 'hidden', desc: '隐藏角标', type: 'boolean' },
        { name: 'type', desc: '角标颜色', type: "'primary' | 'success' | 'warning' | 'danger' | 'info'" },
        { name: 'offset', desc: '角标偏移 [x, y]', type: '[number, number]' },
      ],
    },
  ],
  table: [
    {
      title: 'Props',
      rows: [
        { name: 'columns', desc: '列配置，支持 children 表头分组', type: 'XfTableColumn[]', default: '[]' },
        { name: 'data', desc: '数据源。树形数据放在 children 字段', type: 'object[]', default: '[]' },
        { name: 'rowKey', desc: '行键，字段名或函数', type: 'string | ((row, index) => string | number)', default: "'id'" },
        { name: 'title', desc: '工具栏标题', type: 'string' },
        { name: 'headerAlign', desc: '表头默认对齐', type: "'left' | 'center' | 'right'", default: "'center'" },
        { name: 'align', desc: '单元格默认对齐', type: "'left' | 'center' | 'right'", default: "'center'" },
        { name: 'stripe', desc: '斑马纹', type: 'boolean', default: 'false' },
        { name: 'borderHorizontal', desc: '横向分割线', type: 'boolean', default: 'true' },
        { name: 'borderVertical', desc: '纵向分割线', type: 'boolean', default: 'false' },
        { name: 'selection', desc: '显示勾选列', type: 'boolean', default: 'false' },
        { name: 'selectionType', desc: '多选或单选', type: "'checkbox' | 'radio'", default: "'checkbox'" },
        { name: 'selectedKeys', desc: '选中行 key，支持 v-model', type: '(string | number)[]' },
        { name: 'selectable', desc: '是否允许勾选该行', type: '(row, index) => boolean' },
        { name: 'reserveSelection', desc: '翻页时保留选中项', type: 'boolean', default: 'false' },
        { name: 'hideSelectAll', desc: '隐藏表头全选', type: 'boolean', default: 'false' },
        { name: 'actionFixed', desc: '固定右侧操作列', type: 'boolean', default: 'false' },
        { name: 'actions', desc: '操作列图标按钮。icon 为图标名（如 Edit），label 为中文说明（如 编辑）', type: 'XfTableAction[]' },
        { name: 'toolbar', desc: '显示工具栏', type: 'boolean', default: 'true' },
        { name: 'showRefresh', desc: '显示刷新按钮', type: 'boolean', default: 'true' },
        { name: 'showFullscreen', desc: '显示全屏按钮', type: 'boolean', default: 'true' },
        { name: 'showColumnSetting', desc: '显示列设置', type: 'boolean', default: 'true' },
        { name: 'loading', desc: '加载中', type: 'boolean', default: 'false' },
        { name: 'emptyText', desc: '空数据文案', type: 'string', default: "'暂无数据'" },
        { name: 'size', desc: '尺寸，不传则跟随 ConfigProvider', type: "'sm' | 'md' | 'lg'" },
        { name: 'height / maxHeight', desc: '固定表头，内容区滚动', type: 'number | string' },
        { name: 'scrollX', desc: '表格最小宽度，用于横向滚动', type: 'number | string' },
        { name: 'sticky', desc: '表头在容器内吸顶', type: 'boolean', default: 'false' },
        { name: 'showHeader', desc: '显示表头', type: 'boolean', default: 'true' },
        { name: 'highlightCurrentRow', desc: '点击高亮当前行', type: 'boolean', default: 'false' },
        { name: 'currentRowKey', desc: '当前行 key，支持 v-model', type: 'string | number' },
        { name: 'defaultSort', desc: '默认排序', type: "{ key: string; order: 'ascend' | 'descend' | null }" },
        { name: 'expandable', desc: '显示展开列。提供 expand 插槽时自动开启', type: 'boolean', default: 'false' },
        { name: 'expandedKeys', desc: '展开行 key，支持 v-model', type: '(string | number)[]' },
        { name: 'treeExpandedKeys', desc: '树节点展开 key，支持 v-model', type: '(string | number)[]' },
        { name: 'defaultExpandAll', desc: '初始展开全部树节点，之后可逐级收起', type: 'boolean', default: 'false' },
        { name: 'expandRowByClick', desc: '点击行展开', type: 'boolean', default: 'false' },
        { name: 'rowExpandable', desc: '是否允许展开该行', type: '(row) => boolean' },
        { name: 'childrenColumnName', desc: '树形子节点字段', type: 'string', default: "'children'" },
        { name: 'indentSize', desc: '树形缩进', type: 'number', default: '16' },
        { name: 'virtual', desc: '虚拟滚动，需配合 height', type: 'boolean', default: 'false' },
        { name: 'rowHeight', desc: '虚拟滚动行高', type: 'number' },
        { name: 'showSummary', desc: '显示合计行', type: 'boolean', default: 'false' },
        { name: 'sumText', desc: '合计行首列文案', type: 'string', default: "'合计'" },
        { name: 'summaryMethod', desc: '自定义合计', type: '(param) => Array<string | number>' },
        { name: 'spanMethod', desc: '合并单元格', type: '(param) => [rowspan, colspan] | { rowspan, colspan }' },
        { name: 'pagination', desc: '分页。true 为前端分页，默认每页 10 条；传入 total 时按服务端分页。档位见 pageSizeOptions', type: 'boolean | XfTablePagination', default: 'false' },
        { name: 'rowClassName', desc: '行类名', type: 'string | ((row, index) => string)' },
        { name: 'showOverflowTooltip', desc: '省略内容时显示 Tooltip', type: 'boolean', default: 'false' }
],
    },
    {
      title: 'Column',
      rows: [
        { name: 'key', desc: '列标识，同时作为默认插槽名', type: 'string' },
        { name: 'title', desc: '表头文案', type: 'string' },
        { name: 'dataIndex', desc: '取值字段，支持 a.b 路径，默认与 key 相同', type: 'string' },
        { name: 'width / minWidth', desc: '列宽', type: 'number | string' },
        { name: 'headerAlign / align', desc: '该列表头 / 单元格对齐', type: "'left' | 'center' | 'right'" },
        { name: 'ellipsis', desc: '超出省略', type: 'boolean', default: 'false' },
        { name: 'showOverflowTooltip', desc: '该列省略时显示 Tooltip', type: 'boolean', default: 'false' },
        { name: 'hidden / hideable', desc: '默认隐藏 / 是否可在列设置中切换', type: 'boolean' },
        { name: 'fixed', desc: '固定列', type: "boolean | 'left' | 'right'" },
        { name: 'type', desc: '特殊列', type: "'action' | 'index' | 'expand' | 'selection'" },
        { name: 'children', desc: '表头分组', type: 'XfTableColumn[]' },
        { name: 'formatter', desc: '单元格格式化', type: '(value, row, index) => string' },
        { name: 'sortable', desc: "排序。'custom' 只触发事件，不改本地数据", type: "boolean | 'custom'" },
        { name: 'sorter', desc: '自定义比较函数；true 表示远程排序', type: '((a, b) => number) | boolean' },
        { name: 'sortOrder / defaultSortOrder', desc: '受控 / 默认排序', type: "'ascend' | 'descend' | null" },
        { name: 'sortDirections', desc: '点击循环的排序方向', type: "Array<'ascend' | 'descend'>", default: "['ascend', 'descend']" },
        { name: 'filters', desc: '表头筛选选项', type: '{ text: string; value: string | number | boolean }[]' },
        { name: 'filterMultiple', desc: '筛选是否多选', type: 'boolean', default: 'true' },
        { name: 'filterMethod / onFilter', desc: '筛选函数', type: '(value, row, column?) => boolean' },
        { name: 'filteredValue / defaultFilteredValue', desc: '受控 / 默认筛选值', type: 'Array<string | number | boolean>' },
        { name: 'resizable', desc: '拖拽调整列宽', type: 'boolean', default: 'false' },
        { name: 'actions', desc: '该列作为操作列时的图标按钮，优先于表格 actions', type: 'XfTableAction[]' }
],
    },
    {
      title: 'Pagination',
      rows: [
        { name: 'current', desc: '当前页，从 1 开始', type: 'number', default: '1' },
        { name: 'pageSize', desc: '每页条数', type: 'number', default: '10' },
        { name: 'total', desc: '总条数。传入后按服务端分页，不再切片本地 data', type: 'number' },
        { name: 'pageSizeOptions', desc: '每页条数档位，当前 pageSize 不在列表中时会自动并入', type: 'number[]', default: '[10, 20, 50, 100]' },
        { name: 'showSizeChanger', desc: '显示每页条数选择', type: 'boolean', default: 'true' },
        { name: 'showQuickJumper', desc: '显示页码跳转', type: 'boolean', default: 'false' },
        { name: 'showTotal', desc: '显示总条数', type: 'boolean', default: 'true' },
        { name: 'hideOnSinglePage', desc: '仅一页时隐藏', type: 'boolean', default: 'false' },
        { name: 'simple', desc: '简洁页码', type: 'boolean', default: 'false' },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' }
],
    },
    {
      title: 'Action',
      rows: [
        { name: 'icon', desc: '图标名，对应 Icon 组件。Edit / Delete 等常用名会映射到具体图标', type: 'string' },
        { name: 'label', desc: '中文说明，用于 Tooltip 与无障碍标签', type: 'string' },
        { name: 'key', desc: '操作标识，默认取图标名', type: 'string' },
        { name: 'type', desc: '危险操作用 danger，图标为朱砂色', type: "'default' | 'danger'", default: "'default'" },
        { name: 'disabled', desc: '禁用该操作', type: 'boolean | ((row, index) => boolean)' },
        { name: 'hidden', desc: '隐藏该操作', type: 'boolean | ((row, index) => boolean)' },
        { name: 'onClick', desc: '点击回调。也可监听表格 action 事件', type: '(row, index) => void' }
],
    },
    {
      title: 'Events',
      rows: [
        { name: 'refresh', desc: '点击刷新', type: '() => void' },
        { name: 'fullscreen-change', desc: '进入或退出全屏', type: '(value: boolean) => void' },
        { name: 'update:selectedKeys', desc: '选中项变化', type: '(keys) => void' },
        { name: 'select', desc: '勾选某一行', type: '(row, selected: boolean) => void' },
        { name: 'select-all', desc: '勾选当前页全部行', type: '(selected: boolean) => void' },
        { name: 'selection-change', desc: '选中项变化，同时给出行数据', type: '(keys, rows) => void' },
        { name: 'sort-change', desc: '排序变化', type: '(state: { key, order }) => void' },
        { name: 'filter-change', desc: '筛选变化', type: '(filters) => void' },
        { name: 'expand-change', desc: '展开行变化', type: '(row, expanded: boolean) => void' },
        { name: 'current-change', desc: '当前行变化', type: '(row) => void' },
        { name: 'row-click / row-dblclick / row-contextmenu', desc: '行鼠标事件', type: '(row, event) => void' },
        { name: 'cell-click', desc: '单元格点击', type: '(row, column, event) => void' },
        { name: 'header-click', desc: '表头点击', type: '(column, event) => void' },
        { name: 'page-change', desc: '分页变化', type: '(current, pageSize) => void' },
        { name: 'change', desc: '排序、筛选或分页变化', type: '(payload) => void' },
        { name: 'visible-change', desc: '列显示变化', type: '(keys: string[]) => void' },
        { name: 'action', desc: '点击操作列图标', type: '(action, row, index) => void' }
],
    },
    {
      title: 'Methods',
      rows: [
        { name: 'clearSelection', desc: '清空勾选', type: '() => void' },
        { name: 'toggleRowSelection', desc: '切换某一行勾选', type: '(row, selected?: boolean) => void' },
        { name: 'toggleAllSelection', desc: '切换当前页全选', type: '() => void' },
        { name: 'getSelectionRows', desc: '返回已选行', type: '() => object[]' },
        { name: 'toggleRowExpansion', desc: '切换展开行', type: '(row, expanded?: boolean) => void' },
        { name: 'setCurrentRow', desc: '设置当前行，不传则取消', type: '(row?) => void' },
        { name: 'clearSort', desc: '清空排序', type: '() => void' },
        { name: 'clearFilter', desc: '清空筛选，可传入列 key', type: '(keys?: string[]) => void' },
        { name: 'sort', desc: '手动排序', type: "(key, order) => void" },
        { name: 'scrollTo', desc: '滚动内容区', type: '(options | number) => void' },
        { name: 'doLayout', desc: '重新计算固定列与滚动状态', type: '() => void' }
],
    },
    {
      title: 'Slots',
      rows: [
        { name: 'toolbar', desc: '工具栏左侧，标题右侧', type: 'slot' },
        { name: '[column.key]', desc: '自定义单元格。参数 { row, index, column }', type: 'slot' },
        { name: 'header-[column.key]', desc: '自定义表头', type: 'slot' },
        { name: 'action', desc: '自定义操作列。不传则按 actions 配置渲染图标按钮', type: 'slot' },
        { name: 'expand', desc: '展开行内容。参数 { row, index }', type: 'slot' },
        { name: 'empty', desc: '空状态', type: 'slot' },
        { name: 'summary', desc: '合计单元格。参数 { index, column, value }', type: 'slot' },
        { name: 'footer', desc: '表格底部、分页上方', type: 'slot' }
],
    }
],
  form: [
    {
      title: 'XfForm Props',
      rows: [
        { name: 'model', desc: '表单数据对象', type: 'Record<string, unknown>' },
        { name: 'rules', desc: '按字段名配置的校验规则', type: 'Record<string, Rule | Rule[]>' },
        { name: 'labelWidth', desc: '标签宽度', type: 'number | string' },
        { name: 'labelPosition', desc: '标签位置', type: "'left' | 'right' | 'top'", default: "'right'" },
        { name: 'inline', desc: '行内排列', type: 'boolean', default: 'false' },
        { name: 'disabled', desc: '禁用整表', type: 'boolean', default: 'false' },
        { name: 'size', desc: '尺寸，不传则跟随 ConfigProvider', type: "'sm' | 'md' | 'lg'" },
        { name: 'showMessage', desc: '显示校验提示', type: 'boolean', default: 'true' },
        { name: 'hideRequiredAsterisk', desc: '隐藏必填星号', type: 'boolean', default: 'false' },
        { name: 'requireAsteriskPosition', desc: '必填星号在标签前或标签后', type: "'left' | 'right'", default: "'left'" },
        { name: 'labelSuffix', desc: '标签后的后缀，例如冒号', type: 'string', default: "''" },
        { name: 'statusIcon', desc: '在控件旁显示校验中、成功或失败图标', type: 'boolean', default: 'false' },
        { name: 'inlineMessage', desc: '错误文案跟在控件右侧', type: 'boolean', default: 'false' },
        { name: 'scrollToError', desc: '校验失败后滚到第一处错误', type: 'boolean', default: 'false' },
        { name: 'validateOnRuleChange', desc: '规则变化后重新校验', type: 'boolean', default: 'true' },
      ],
    },
    {
      title: 'XfForm Events',
      rows: [
        { name: 'submit', desc: '提交表单，已阻止浏览器默认提交', type: '(model) => void' },
        { name: 'validate', desc: '某一项校验结束', type: '(prop, valid, message?) => void' },
      ],
    },
    {
      title: 'XfForm Methods',
      rows: [
        { name: 'validate', desc: '校验全部字段，失败时拒绝', type: '() => Promise<true>' },
        { name: 'validateField', desc: '校验指定字段', type: '(prop) => Promise<string | undefined>' },
        { name: 'resetFields', desc: '恢复到挂载时的值并清除提示', type: '() => void' },
        { name: 'clearValidate', desc: '清除提示，可指定字段', type: '(prop?: string | string[]) => void' },
        { name: 'scrollToField', desc: '滚到指定字段', type: '(prop: string) => void' },
      ],
    },
    {
      title: 'XfFormItem Props',
      rows: [
        { name: 'label', desc: '标签', type: 'string' },
        { name: 'prop', desc: '对应 model 的字段路径，支持 a.b', type: 'string' },
        { name: 'required', desc: '强制显示必填星号', type: 'boolean' },
        { name: 'rules', desc: '该项单独的规则，会与表单规则合并', type: 'Rule | Rule[]' },
        { name: 'help', desc: '无错误时的说明', type: 'string' },
        { name: 'extra', desc: '补充说明', type: 'string' },
        { name: 'error', desc: '手动指定错误文案', type: 'string' },
        { name: 'labelWidth', desc: '覆盖表单的标签宽度', type: 'number | string' },
        { name: 'labelPosition', desc: '覆盖表单的标签位置', type: "'left' | 'right' | 'top'" },
        { name: 'validateStatus', desc: '手动指定校验状态', type: "'success' | 'error' | 'validating'" },
        { name: 'showMessage', desc: '是否显示该项提示', type: 'boolean' },
      ],
    },
    {
      title: 'XfFormRule',
      rows: [
        { name: 'required', desc: '空字符串、空数组、null 与 undefined 视为未填', type: 'boolean' },
        { name: 'message', desc: '失败文案', type: 'string' },
        { name: 'trigger', desc: '触发时机。提交时会跑全部规则', type: "'blur' | 'change' | Array" },
        { name: 'type', desc: '值类型', type: "'string' | 'number' | 'email' | 'url' | 'array'" },
        { name: 'min', desc: '数字下限，或文本、数组的最小长度', type: 'number' },
        { name: 'max', desc: '数字上限，或文本、数组的最大长度', type: 'number' },
        { name: 'len', desc: '文本或数组的固定长度', type: 'number' },
        { name: 'pattern', desc: '文本正则', type: 'RegExp' },
        { name: 'validator', desc: '自定义校验。返回 false 或错误文案即失败', type: '(value, model) => boolean | string | Promise' },
      ],
    },
    {
      title: 'XfFormItem Slots',
      rows: [
        { name: 'default', desc: '控件', type: 'slot' },
        { name: 'label', desc: '标签', type: 'slot' },
        { name: 'extra', desc: '补充说明', type: 'slot' },
      ],
    },
  ],
  input: [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '输入值，支持 v-model', type: 'string | number', default: "''" },
        { name: 'type', desc: '文本或密码', type: "'text' | 'password' | 'search'", default: "'text'" },
        { name: 'size', desc: '尺寸', type: "'sm' | 'md' | 'lg'" },
        { name: 'placeholder', desc: '占位文案', type: 'string', default: "'请输入'" },
        { name: 'disabled', desc: '禁用。表单禁用时也会禁用', type: 'boolean' },
        { name: 'readonly', desc: '只读', type: 'boolean' },
        { name: 'clearable', desc: '可清空', type: 'boolean' },
        { name: 'maxlength', desc: '最大字数', type: 'number' },
        { name: 'showWordLimit', desc: '显示字数', type: 'boolean' },
        { name: 'prefixIcon', desc: '前缀图标名', type: 'string' },
        { name: 'suffixIcon', desc: '后缀图标名', type: 'string' },
        { name: 'status', desc: '校验状态。表单项出错时也会标红', type: "'error' | 'success'" },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '输入变化', type: '(value: string) => void' },
        { name: 'input', desc: '输入变化', type: '(value: string) => void' },
        { name: 'change', desc: '原生 change', type: '(value: string) => void' },
        { name: 'clear', desc: '点击清空', type: '() => void' },
        { name: 'focus', desc: '获得焦点', type: '(event: FocusEvent) => void' },
        { name: 'blur', desc: '失去焦点', type: '(event: FocusEvent) => void' },
      ],
    },
    {
      title: 'Slots',
      rows: [
        { name: 'prefix', desc: '输入框内前缀', type: 'slot' },
        { name: 'suffix', desc: '输入框内后缀', type: 'slot' },
        { name: 'prepend', desc: '输入框外前置', type: 'slot' },
        { name: 'append', desc: '输入框外后置', type: 'slot' },
      ],
    },
    { title: 'Methods', rows: [{ name: 'focus', desc: '聚焦', type: '() => void' }] },
  ],
  'input-number': [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '当前数字，支持 v-model。清空时为 null', type: 'number | null', default: 'null' },
        { name: 'min', desc: '最小值', type: 'number' },
        { name: 'max', desc: '最大值', type: 'number' },
        { name: 'step', desc: '步长', type: 'number', default: '1' },
        { name: 'precision', desc: '小数位数', type: 'number' },
        { name: 'stepStrictly', desc: '只能输入步长的整数倍', type: 'boolean', default: 'false' },
        { name: 'controls', desc: '显示增减按钮。按住持续增减', type: 'boolean', default: 'true' },
        { name: 'disabled', desc: '禁用', type: 'boolean' },
        { name: 'readonly', desc: '只读', type: 'boolean' },
        { name: 'size', desc: '尺寸', type: "'sm' | 'md' | 'lg'" },
        { name: 'placeholder', desc: '占位文案', type: 'string', default: "'请输入'" },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '值变化', type: '(value: number | null) => void' },
        { name: 'change', desc: '值变化', type: '(value: number | null) => void' },
      ],
    },
  ],
  'input-tag': [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '标签列表，支持 v-model', type: 'string[]', default: '[]' },
        { name: 'placeholder', desc: '空列表时的占位', type: 'string' },
        { name: 'size', desc: '尺寸，不传则跟随 ConfigProvider', type: "'sm' | 'md' | 'lg'" },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' },
        { name: 'readonly', desc: '只读', type: 'boolean', default: 'false' },
        { name: 'max', desc: '最多标签数', type: 'number' },
        { name: 'allowRepeat', desc: '允许重复标签', type: 'boolean', default: 'false' },
        { name: 'delimiter', desc: '一次写入多个标签的分隔符', type: 'string | RegExp' },
        { name: 'tagType', desc: '标签语义', type: "'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'", default: "'primary'" },
        { name: 'collapseTags', desc: '超出数量后折叠', type: 'boolean', default: 'false' },
        { name: 'collapseCount', desc: '折叠前保留的标签数', type: 'number', default: '1' }
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '标签变化', type: '(value: string[]) => void' },
        { name: 'add', desc: '新增标签', type: '(value: string) => void' },
        { name: 'remove', desc: '移除标签', type: '(value: string) => void' }
      ],
    },
  ],
  'otp-input': [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '验证码字符串，支持 v-model', type: 'string', default: "''" },
        { name: 'length', desc: '格点数，1–12', type: 'number', default: '6' },
        { name: 'size', desc: '尺寸，不传则跟随 ConfigProvider', type: "'sm' | 'md' | 'lg'" },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' },
        { name: 'readonly', desc: '只读', type: 'boolean', default: 'false' },
        { name: 'mask', desc: '以掩码显示', type: 'boolean', default: 'false' },
        { name: 'gap', desc: '格点间距', type: 'number', default: '8' },
        { name: 'formatter', desc: '输入格式化', type: '(value: string) => string' }
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '内容变化', type: '(value: string) => void' },
        { name: 'finish', desc: '填写完整', type: '(value: string) => void' }
      ],
    },
  ],
  textarea: [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '文本，支持 v-model', type: 'string', default: "''" },
        { name: 'rows', desc: '行数', type: 'number', default: '3' },
        { name: 'autosize', desc: '按内容伸缩。可限制最少和最多行数', type: 'boolean | { minRows, maxRows }' },
        { name: 'maxlength', desc: '最大字数', type: 'number' },
        { name: 'showWordLimit', desc: '显示字数', type: 'boolean' },
        { name: 'resize', desc: '拖拽方向', type: "'none' | 'vertical' | 'both'", default: "'vertical'" },
        { name: 'disabled', desc: '禁用', type: 'boolean' },
        { name: 'readonly', desc: '只读', type: 'boolean' },
        { name: 'placeholder', desc: '占位文案', type: 'string', default: "'请输入'" },
        { name: 'status', desc: '校验状态', type: "'error' | 'success'" },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '输入变化', type: '(value: string) => void' },
        { name: 'input', desc: '输入变化', type: '(value: string) => void' },
        { name: 'change', desc: '原生 change', type: '(value: string) => void' },
      ],
    },
  ],
  select: [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '选中值。多选时为数组', type: 'string | number | Array | null' },
        { name: 'options', desc: '选项', type: '{ label, value, disabled? }[]' },
        { name: 'multiple', desc: '多选', type: 'boolean', default: 'false' },
        { name: 'clearable', desc: '可清空', type: 'boolean' },
        { name: 'filterable', desc: '可搜索', type: 'boolean' },
        { name: 'filterOption', desc: '自定义搜索', type: '(query, option) => boolean' },
        { name: 'maxTagCount', desc: '多选时最多显示的标签数，其余收成 +N', type: 'number' },
        { name: 'placeholder', desc: '占位文案', type: 'string', default: "'请选择'" },
        { name: 'disabled', desc: '禁用', type: 'boolean' },
        { name: 'size', desc: '尺寸', type: "'sm' | 'md' | 'lg'" },
        { name: 'status', desc: '校验状态', type: "'error' | 'success'" },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '选中变化', type: '(value) => void' },
        { name: 'change', desc: '选中变化', type: '(value) => void' },
        { name: 'clear', desc: '清空', type: '() => void' },
        { name: 'search', desc: '搜索词变化', type: '(query: string) => void' },
      ],
    },
    { title: 'Slots', rows: [{ name: 'option', desc: '自定义选项。参数 { option }', type: 'slot' }] },
  ],
  checkbox: [
    {
      title: 'XfCheckbox Props',
      rows: [
        { name: 'modelValue', desc: '是否选中。在组内时由组接管', type: 'boolean', default: 'false' },
        { name: 'value', desc: '在组内代表的值', type: 'string | number | boolean' },
        { name: 'label', desc: '文案', type: 'string' },
        { name: 'disabled', desc: '禁用', type: 'boolean' },
        { name: 'indeterminate', desc: '半选', type: 'boolean' },
        { name: 'size', desc: '尺寸', type: "'sm' | 'md' | 'lg'" },
      ],
    },
    {
      title: 'XfCheckboxGroup Props',
      rows: [
        { name: 'modelValue', desc: '选中值数组', type: 'Array<string | number | boolean>', default: '[]' },
        { name: 'options', desc: '选项。不传则使用默认插槽', type: '{ label, value, disabled? }[]' },
        { name: 'disabled', desc: '禁用整组', type: 'boolean' },
        { name: 'direction', desc: '排列方向', type: "'horizontal' | 'vertical'", default: "'horizontal'" },
        { name: 'optionType', desc: '默认或按钮', type: "'default' | 'button'", default: "'default'" },
        { name: 'size', desc: '尺寸', type: "'sm' | 'md' | 'lg'" },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '选中变化', type: '(value) => void' },
        { name: 'change', desc: '选中变化', type: '(value) => void' },
      ],
    },
  ],
  radio: [
    {
      title: 'XfRadio Props',
      rows: [
        { name: 'modelValue', desc: '单独使用时的选中值', type: 'string | number | boolean' },
        { name: 'value', desc: '选项值', type: 'string | number | boolean' },
        { name: 'label', desc: '文案', type: 'string' },
        { name: 'disabled', desc: '禁用', type: 'boolean' },
        { name: 'size', desc: '尺寸', type: "'sm' | 'md' | 'lg'" },
      ],
    },
    {
      title: 'XfRadioGroup Props',
      rows: [
        { name: 'modelValue', desc: '当前选中值', type: 'string | number | boolean' },
        { name: 'options', desc: '选项。不传则使用默认插槽', type: '{ label, value, disabled? }[]' },
        { name: 'disabled', desc: '禁用整组', type: 'boolean' },
        { name: 'direction', desc: '排列方向', type: "'horizontal' | 'vertical'", default: "'horizontal'" },
        { name: 'optionType', desc: '默认或按钮', type: "'default' | 'button'", default: "'default'" },
        { name: 'size', desc: '尺寸', type: "'sm' | 'md' | 'lg'" },
      ],
    },
    {
      title: 'Events',
      rows: [{ name: 'update:modelValue', desc: '选中变化', type: '(value) => void' }, { name: 'change', desc: '选中变化', type: '(value) => void' }],
    },
  ],
  upload: [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '文件列表，支持 v-model', type: 'XfUploadFile[]', default: '[]' },
        { name: 'accept', desc: '允许的文件类型', type: 'string' },
        { name: 'multiple', desc: '多选', type: 'boolean', default: 'true' },
        { name: 'drag', desc: '拖拽上传', type: 'boolean', default: 'false' },
        { name: 'listType', desc: '列表样式。picture 在有预览地址时显示缩略图', type: "'text' | 'picture'", default: "'text'" },
        { name: 'limit', desc: '数量上限，超出触发 exceed', type: 'number' },
        { name: 'action', desc: '上传地址。不传则在本地标记为完成', type: 'string' },
        { name: 'name', desc: '文件字段名', type: 'string', default: "'file'" },
        { name: 'headers', desc: '请求头', type: 'Record<string, string>' },
        { name: 'data', desc: '随文件提交的字段', type: 'Record<string, string>' },
        { name: 'autoUpload', desc: '选择后立即上传', type: 'boolean', default: 'true' },
        { name: 'showFileList', desc: '显示文件列表', type: 'boolean', default: 'true' },
        { name: 'beforeUpload', desc: '返回 false 时跳过该文件', type: '(file, list) => boolean | Promise<boolean>' },
        { name: 'customRequest', desc: '自定义上传，自行调用进度与结果回调', type: '(request) => void' },
        { name: 'disabled', desc: '禁用', type: 'boolean' },
      ],
    },
    {
      title: 'XfUploadFile',
      rows: [
        { name: 'uid', desc: '唯一标识', type: 'string' },
        { name: 'name', desc: '文件名', type: 'string' },
        { name: 'size', desc: '字节数', type: 'number' },
        { name: 'status', desc: '状态', type: "'ready' | 'uploading' | 'done' | 'error'" },
        { name: 'percent', desc: '进度', type: 'number' },
        { name: 'url', desc: '预览地址。图片会使用本地对象地址', type: 'string' },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '列表变化', type: '(files) => void' },
        { name: 'change', desc: '列表变化', type: '(files) => void' },
        { name: 'remove', desc: '移除一个文件', type: '(file) => void' },
        { name: 'success', desc: '上传成功', type: '(file) => void' },
        { name: 'error', desc: '上传失败', type: '(file) => void' },
        { name: 'exceed', desc: '超过数量上限', type: '(files: File[]) => void' },
      ],
    },
    {
      title: 'Methods',
      rows: [
        { name: 'open', desc: '打开文件选择', type: '() => void' },
        { name: 'submit', desc: '上传状态为 ready 的文件', type: '() => void' },
      ],
    },
    { title: 'Slots', rows: [{ name: 'default', desc: '触发器内容', type: 'slot' }] },
  ],
  rate: [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '当前分值', type: 'number', default: '0' },
        { name: 'count', desc: '星星数量', type: 'number', default: '5' },
        { name: 'allowHalf', desc: '允许半星', type: 'boolean', default: 'false' },
        { name: 'allowClear', desc: '再次点击当前分值时清空', type: 'boolean', default: 'true' },
        { name: 'disabled', desc: '只读', type: 'boolean' },
        { name: 'size', desc: '尺寸', type: "'sm' | 'md' | 'lg'" },
        { name: 'color', desc: '选中颜色', type: 'string' },
        { name: 'voidColor', desc: '未选颜色', type: 'string' },
        { name: 'texts', desc: '各分值对应的文案，按分值从低到高排列', type: 'string[]', default: "['极差', '失望', '一般', '满意', '惊喜']" },
        { name: 'showText', desc: '显示文案', type: 'boolean', default: 'false' },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '分值变化', type: '(value: number) => void' },
        { name: 'change', desc: '分值变化', type: '(value: number) => void' },
      ],
    },
  ],
  'color-picker': [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '颜色值，#RRGGBB 或带透明度的 #RRGGBBAA', type: 'string', default: "'#2e8ba8'" },
        { name: 'showAlpha', desc: '调节透明度', type: 'boolean', default: 'false' },
        { name: 'presets', desc: '预设色', type: 'string[]', default: "['#2e8ba8', '#488b67', '#d89b48', '#cb5753', '#2a2e30', '#ffffff']" },
        { name: 'disabled', desc: '禁用', type: 'boolean' },
        { name: 'size', desc: '尺寸', type: "'sm' | 'md' | 'lg'" },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '颜色变化', type: '(value: string) => void' },
        { name: 'change', desc: '颜色变化', type: '(value: string) => void' },
      ],
    },
  ],
  cascader: [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '选中路径', type: 'Array<string | number>', default: '[]' },
        { name: 'options', desc: '树形选项', type: '{ label, value, disabled?, children? }[]' },
        { name: 'changeOnSelect', desc: '选中非叶子节点也更新值', type: 'boolean', default: 'false' },
        { name: 'showAllLevels', desc: '展示完整路径', type: 'boolean', default: 'true' },
        { name: 'separator', desc: '路径分隔符', type: 'string', default: "' / '" },
        { name: 'filterable', desc: '搜索叶子路径', type: 'boolean' },
        { name: 'clearable', desc: '可清空', type: 'boolean' },
        { name: 'disabled', desc: '禁用', type: 'boolean' },
        { name: 'placeholder', desc: '占位文案', type: 'string', default: "'请选择'" },
        { name: 'size', desc: '尺寸', type: "'sm' | 'md' | 'lg'" },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '路径变化', type: '(value) => void' },
        { name: 'change', desc: '路径变化，第二参为对应节点', type: '(value, options) => void' },
        { name: 'clear', desc: '清空', type: '() => void' },
      ],
    },
  ],
  'tree-select': [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '选中值。多选时为数组', type: 'string | number | Array | null' },
        { name: 'data', desc: '树数据', type: '{ label, value, disabled?, children? }[]' },
        { name: 'multiple', desc: '多选', type: 'boolean' },
        { name: 'checkStrictly', desc: '父子不关联。默认勾选父节点会带上子孙', type: 'boolean', default: 'false' },
        { name: 'defaultExpandAll', desc: '默认展开全部', type: 'boolean' },
        { name: 'filterable', desc: '按标题搜索', type: 'boolean' },
        { name: 'clearable', desc: '可清空', type: 'boolean' },
        { name: 'disabled', desc: '禁用', type: 'boolean' },
        { name: 'placeholder', desc: '占位文案', type: 'string', default: "'请选择'" },
        { name: 'size', desc: '尺寸', type: "'sm' | 'md' | 'lg'" },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '选中变化', type: '(value) => void' },
        { name: 'change', desc: '选中变化', type: '(value) => void' },
        { name: 'clear', desc: '清空', type: '() => void' },
      ],
    },
  ],
  'auto-complete': [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '输入值', type: 'string', default: "''" },
        { name: 'options', desc: '建议，字符串或 { value, label, disabled }', type: 'Array' },
        { name: 'filterOption', desc: '自定义筛选', type: '(query, option) => boolean' },
        { name: 'clearable', desc: '可清空', type: 'boolean' },
        { name: 'disabled', desc: '禁用', type: 'boolean' },
        { name: 'placeholder', desc: '占位文案', type: 'string', default: "'请输入'" },
        { name: 'size', desc: '尺寸', type: "'sm' | 'md' | 'lg'" },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '输入或选中', type: '(value: string) => void' },
        { name: 'select', desc: '选中一条建议', type: '(option) => void' },
        { name: 'search', desc: '输入变化', type: '(query: string) => void' },
        { name: 'clear', desc: '清空', type: '() => void' },
      ],
    },
    { title: 'Slots', rows: [{ name: 'option', desc: '自定义建议。参数 { option }', type: 'slot' }] },
  ],
  transfer: [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '右侧条目的 key 列表', type: 'Array<string | number>', default: '[]' },
        { name: 'data', desc: '数据源', type: '{ key, label, disabled?, description? }[]' },
        { name: 'titles', desc: '左右标题', type: '[string, string]', default: "['可选项', '已选项']" },
        { name: 'showSearch', desc: '显示搜索', type: 'boolean' },
        { name: 'filterPlaceholder', desc: '搜索占位', type: 'string', default: "'搜索'" },
        { name: 'oneWay', desc: '只能向右移动', type: 'boolean' },
        { name: 'disabled', desc: '禁用', type: 'boolean' },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '右侧列表变化', type: '(keys) => void' },
        { name: 'change', desc: '移动完成。direction 为 left 或 right，moved 为本次移动的 key', type: '(keys, direction, moved) => void' },
      ],
    },
  ],
  mentions: [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '文本', type: 'string', default: "''" },
        { name: 'options', desc: '提及项', type: '{ value, label?, disabled? }[]' },
        { name: 'prefix', desc: '触发符，可以有多个', type: 'string | string[]', default: "'@'" },
        { name: 'split', desc: '插入后追加的分隔', type: 'string', default: "' '" },
        { name: 'rows', desc: '行数', type: 'number', default: '3' },
        { name: 'filterOption', desc: '自定义筛选', type: '(query, option) => boolean' },
        { name: 'placeholder', desc: '占位文案', type: 'string', default: "'输入 @ 提及'" },
        { name: 'disabled', desc: '禁用', type: 'boolean' },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '文本变化', type: '(value: string) => void' },
        { name: 'search', desc: '触发符后的查询变化', type: '(query, prefix) => void' },
        { name: 'select', desc: '选中一项', type: '(option, prefix) => void' },
      ],
    },
    { title: 'Slots', rows: [{ name: 'option', desc: '自定义提及项。参数 { option }', type: 'slot' }] },
  ],
  'date-picker': [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '选中的日期。设置 valueFormat 时为字符串，否则为 Date。多选和范围为数组，空值为 null', type: 'Date | string | number | Array<Date | string | number> | null' },
        { name: 'type', desc: '选择类型', type: "'date' | 'dates' | 'week' | 'month' | 'months' | 'quarter' | 'year' | 'datetime' | 'daterange' | 'monthrange' | 'quarterrange' | 'yearrange' | 'datetimerange'", default: "'date'" },
        { name: 'format', desc: '输入框展示格式。令牌 YYYY、MM、DD、HH、hh、mm、ss、ww、Q、A，方括号内为原文', type: 'string' },
        { name: 'valueFormat', desc: '绑定值的格式。不设则绑定 Date', type: 'string' },
        { name: 'placeholder', desc: '占位文案', type: 'string', default: "'请选择日期'" },
        { name: 'startPlaceholder', desc: '范围开始占位', type: 'string', default: "'开始日期'" },
        { name: 'endPlaceholder', desc: '范围结束占位', type: 'string', default: "'结束日期'" },
        { name: 'rangeSeparator', desc: '范围分隔', type: 'string', default: "'至'" },
        { name: 'clearable', desc: '可清空', type: 'boolean', default: 'true' },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' },
        { name: 'readonly', desc: '只读，不打开面板', type: 'boolean', default: 'false' },
        { name: 'editable', desc: '允许直接输入', type: 'boolean', default: 'true' },
        { name: 'size', desc: '尺寸，不传则跟随表单或 ConfigProvider', type: "'sm' | 'md' | 'lg'" },
        { name: 'status', desc: '校验状态', type: "'error' | 'success'" },
        { name: 'disabledDate', desc: '不可选的日期', type: '(date: Date) => boolean' },
        { name: 'shortcuts', desc: '快捷项。value 可以是日期、日期数组或返回它们的函数', type: '{ label, value }[]' },
        { name: 'showTime', desc: '日期选择附带时间', type: 'boolean', default: 'false' },
        { name: 'showToday', desc: '显示今天', type: 'boolean', default: 'true' },
        { name: 'showNow', desc: '带时间时显示此刻', type: 'boolean', default: 'true' },
        { name: 'firstDayOfWeek', desc: '一周从哪天开始，0 为周日', type: 'number', default: '1' },
        { name: 'defaultValue', desc: '面板打开时定位的日期', type: 'Date | string | number' },
        { name: 'unlinkPanels', desc: '范围的两个月历各自翻页', type: 'boolean', default: 'false' },
        { name: 'hourStep', desc: '小时步进', type: 'number', default: '1' },
        { name: 'minuteStep', desc: '分钟步进', type: 'number', default: '1' },
        { name: 'secondStep', desc: '秒步进', type: 'number', default: '1' },
        { name: 'use12Hours', desc: '十二小时制', type: 'boolean', default: 'false' },
        { name: 'disabledHours', desc: '不可选的小时', type: '() => number[]' },
        { name: 'disabledMinutes', desc: '不可选的分钟', type: '(hour: number) => number[]' },
        { name: 'disabledSeconds', desc: '不可选的秒', type: '(hour: number, minute: number) => number[]' },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '选中变化', type: '(value) => void' },
        { name: 'change', desc: '选中变化', type: '(value) => void' },
        { name: 'clear', desc: '清空', type: '() => void' },
      ],
    },
  ],
  'time-picker': [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '选中的时刻。设置 valueFormat 时为字符串，否则为 Date。范围为数组，空值为 null', type: 'Date | string | number | Array<Date | string | number> | null' },
        { name: 'format', desc: '输入框展示格式。默认 HH:mm:ss；十二小时且未指定时为 hh:mm:ss A', type: 'string' },
        { name: 'valueFormat', desc: '绑定值的格式。不设则绑定 Date', type: 'string' },
        { name: 'placeholder', desc: '占位文案', type: 'string', default: "'请选择时间'" },
        { name: 'startPlaceholder', desc: '范围开始占位', type: 'string', default: "'开始时间'" },
        { name: 'endPlaceholder', desc: '范围结束占位', type: 'string', default: "'结束时间'" },
        { name: 'rangeSeparator', desc: '范围分隔', type: 'string', default: "'至'" },
        { name: 'range', desc: '选择时间范围', type: 'boolean', default: 'false' },
        { name: 'clearable', desc: '可清空', type: 'boolean', default: 'true' },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' },
        { name: 'readonly', desc: '只读，不打开面板', type: 'boolean', default: 'false' },
        { name: 'editable', desc: '允许直接输入', type: 'boolean', default: 'true' },
        { name: 'size', desc: '尺寸，不传则跟随表单或 ConfigProvider', type: "'sm' | 'md' | 'lg'" },
        { name: 'status', desc: '校验状态', type: "'error' | 'success'" },
        { name: 'use12Hours', desc: '十二小时制', type: 'boolean', default: 'false' },
        { name: 'hourStep', desc: '小时步进', type: 'number', default: '1' },
        { name: 'minuteStep', desc: '分钟步进', type: 'number', default: '1' },
        { name: 'secondStep', desc: '秒步进', type: 'number', default: '1' },
        { name: 'hideDisabled', desc: '隐藏不可选的时刻', type: 'boolean', default: 'false' },
        { name: 'showNow', desc: '显示此刻', type: 'boolean', default: 'true' },
        { name: 'disabledHours', desc: '不可选的小时', type: '() => number[]' },
        { name: 'disabledMinutes', desc: '不可选的分钟', type: '(hour: number) => number[]' },
        { name: 'disabledSeconds', desc: '不可选的秒', type: '(hour: number, minute: number) => number[]' },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '选中变化', type: '(value) => void' },
        { name: 'change', desc: '选中变化', type: '(value) => void' },
        { name: 'clear', desc: '清空', type: '() => void' },
      ],
    },
  ],
  calendar: [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '选中的日期。设置 valueFormat 时为字符串，否则为 Date', type: 'Date | string | number | null' },
        { name: 'valueFormat', desc: '绑定值的格式。不设则绑定 Date', type: 'string' },
        { name: 'mode', desc: '月视图或年视图', type: "'month' | 'year'", default: "'month'" },
        { name: 'fullscreen', desc: '整月铺开展示。关闭后为紧凑卡片', type: 'boolean', default: 'true' },
        { name: 'firstDayOfWeek', desc: '一周从哪一天开始，0 为星期日', type: 'number', default: '1' },
        { name: 'disabledDate', desc: '返回 true 的日期不可选', type: '(date: Date) => boolean' },
        { name: 'validRange', desc: '可选的起止日期，含两端', type: '[Date | string | number, Date | string | number]' },
        { name: 'festivals', desc: '在日期下标出节日。true 含二十四节气、传统节日、法定节日与常见纪念日，也可只传其中几类', type: "boolean | Array<'public' | 'traditional' | 'solar-term' | 'memorial'>", default: 'false' },
        { name: 'extraFestivals', desc: '追加自定义日期。date 为 MM-DD 时每年重复，为 YYYY-MM-DD 时只标这一天。与内置节日同一天时以这里的名称为准', type: 'Array<{ name: string, date: string }>' },
        { name: 'holidays', desc: '休假与调休。date 为 YYYY-MM-DD，rest 标「休」，work 标「班」。由使用方传入，组件不会请求外网', type: "Array<{ date: string, type: 'rest' | 'work' }>" },
        { name: 'background', desc: '日历背景色', type: 'string' },
        { name: 'hoverBackground', desc: '日期悬停时的背景色', type: 'string' },
        { name: 'textColor', desc: '日期文字颜色', type: 'string' },
        { name: 'sundayColor', desc: '星期日的文字颜色，含表头与日期', type: 'string' },
        { name: 'selectedStyle', desc: '选中样式。shape 为 circle 或 square；color、background 为底色，textColor 为数字颜色，radius 为圆角', type: "{ shape?: 'circle' | 'square', color?: string, textColor?: string, background?: string, radius?: string }" },
        { name: 'todayStyle', desc: '当天样式。color 为描边和数字颜色，background 为底色，shape 与 radius 同选中样式', type: "{ shape?: 'circle' | 'square', color?: string, textColor?: string, background?: string, radius?: string }" },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:modelValue', desc: '选中变化', type: '(value: Date | string) => void' },
        { name: 'change', desc: '选中变化', type: '(value: Date | string) => void' },
        { name: 'update:mode', desc: '月、年视图切换', type: "(mode: 'month' | 'year') => void" },
        { name: 'panelChange', desc: '当前展示的年、月或视图变化。month 从 1 开始', type: "(payload: { year: number, month: number, mode: 'month' | 'year' }) => void" },
      ],
    },
    {
      title: 'Slots',
      rows: [
        { name: 'header', desc: '替换默认页眉', type: '{ year, month, mode, onPrev, onNext, onToday, onMode }' },
        { name: 'date-cell', desc: '日期数字下方的补充内容。festival 为当天节日名，holiday 为 rest 或 work', type: "{ date, isSelected, isToday, type: 'prev' | 'current' | 'next', festival?: string, festivalKind?: string, holiday?: 'rest' | 'work' }" },
        { name: 'month-cell', desc: '年视图中月份名称下方的补充内容', type: '{ year, month, isSelected, isCurrent }' },
      ],
    },
    {
      title: '方法',
      rows: [
        { name: 'parseHolidays', desc: '把 JSON 文本或已解析的数组整理成 holidays。跳过非法日期和无法识别的类型；同一天出现多次时以后者为准。文本不是 JSON 时抛出错误，内容不是数组时同样抛出错误', type: "(input: string | unknown) => Array<{ date: string, type: 'rest' | 'work' }>" },
      ],
    },
  ],
  avatar: [
    {
      title: 'XfAvatar Props',
      rows: [
        { name: 'src', desc: '图片地址', type: 'string' },
        { name: 'icon', desc: '没有图片时使用的图标名。都不传时使用用户图标', type: 'string' },
        { name: 'alt', desc: '图片的替代文本', type: 'string' },
        { name: 'size', desc: '尺寸。数字按像素计算', type: "'small' | 'default' | 'large' | number", default: "'default'" },
        { name: 'shape', desc: '形状。在头像组内未设置时跟随组', type: "'circle' | 'square'", default: "'circle'" },
        { name: 'fit', desc: '图片在头像内的适应方式', type: "'fill' | 'contain' | 'cover' | 'none' | 'scale-down'", default: "'cover'" },
        { name: 'gap', desc: '文字与边缘的间距。超出时缩小文字', type: 'number', default: '4' },
      ],
    },
    {
      title: 'XfAvatar Events',
      rows: [{ name: 'error', desc: '图片加载失败', type: '(event: Event) => void' }],
    },
    {
      title: 'XfAvatar Slots',
      rows: [{ name: 'default', desc: '文字内容。图片加载失败时也会显示', type: 'slot' }],
    },
    {
      title: 'XfAvatarGroup Props',
      rows: [
        { name: 'max', desc: '最多展示的头像数，其余收成 +N', type: 'number' },
        { name: 'size', desc: '组内头像未单独设置时使用的尺寸', type: "'small' | 'default' | 'large' | number" },
        { name: 'shape', desc: '组内头像未单独设置时使用的形状', type: "'circle' | 'square'" },
      ],
    },
  ],
  image: [
    {
      title: 'Props',
      rows: [
        { name: 'src', desc: '图片地址', type: 'string' },
        { name: 'fallback', desc: '加载失败后改用的地址', type: 'string' },
        { name: 'alt', desc: '替代文本', type: 'string' },
        { name: 'fit', desc: '在给定宽高内的适应方式', type: "'fill' | 'contain' | 'cover' | 'none' | 'scale-down'", default: "'fill'" },
        { name: 'width', desc: '宽度。数字按像素计算', type: 'number | string' },
        { name: 'height', desc: '高度。数字按像素计算', type: 'number | string' },
        { name: 'lazy', desc: '进入可视区域后再加载', type: 'boolean', default: 'false' },
        { name: 'preview', desc: '点击已加载的图片打开预览', type: 'boolean', default: 'true' },
        { name: 'previewList', desc: '预览时可以切换的地址。不传则只预览当前图片', type: 'string[]' },
        { name: 'initialIndex', desc: '预览列表的起始下标', type: 'number', default: '0' },
        { name: 'zIndex', desc: '预览层的层级。不传则自动递增', type: 'number' },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'load', desc: '图片加载完成', type: '(event: Event) => void' },
        { name: 'error', desc: '图片加载失败，且备用图也失败或不存在', type: '(event: Event) => void' },
        { name: 'show', desc: '打开预览', type: '() => void' },
        { name: 'close', desc: '关闭预览', type: '() => void' },
      ],
    },
    {
      title: 'Slots',
      rows: [
        { name: 'placeholder', desc: '尚未加载时的占位', type: 'slot' },
        { name: 'error', desc: '加载失败时的占位', type: 'slot' },
      ],
    },
  ],
  tag: [
    {
      title: 'Props',
      rows: [
        { name: 'type', desc: '类型', type: "'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'", default: "'default'" },
        { name: 'size', desc: '尺寸', type: "'sm' | 'md' | 'lg'", default: "'md'" },
        { name: 'closable', desc: '是否可关闭', type: 'boolean', default: 'false' },
        { name: 'plain', desc: '空心样式，只留边框和文字色', type: 'boolean', default: 'false' },
        { name: 'round', desc: '圆角胶囊', type: 'boolean', default: 'false' },
        { name: 'disabled', desc: '禁用状态', type: 'boolean', default: 'false' },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'close', desc: '点击关闭按钮。标签随后自动移除', type: '(event: MouseEvent) => void' },
        { name: 'click', desc: '点击标签', type: '(event: MouseEvent) => void' },
      ],
    },
    {
      title: 'Slots',
      rows: [{ name: 'default', desc: '标签内容', type: 'slot' }],
    },
  ],
  badge: [
    {
      title: 'Props',
      rows: [
        { name: 'value', desc: '显示的数值或文字', type: 'number | string' },
        { name: 'max', desc: '数值上限，超出显示 {max}+', type: 'number' },
        { name: 'dot', desc: '只显示红点，不显示内容', type: 'boolean', default: 'false' },
        { name: 'hidden', desc: '隐藏徽标', type: 'boolean', default: 'false' },
        { name: 'type', desc: '颜色类型', type: "'primary' | 'success' | 'warning' | 'danger' | 'info'", default: "'danger'" },
        { name: 'offset', desc: '[x, y]，包裹元素时徽标向右、向上偏移的像素', type: '[number, number]' },
        { name: 'draggable', desc: '角标可按住拖动。拉离原位后松手即已读；拉回原处松手则弹回并保持未读', type: 'boolean', default: 'false' },
      ],
    },
    {
      title: 'Events',
      rows: [{ name: 'read', desc: '角标被拖离原位后松手，应据此隐藏徽标', type: '() => void' }],
    },
    {
      title: 'Slots',
      rows: [{ name: 'default', desc: '被标记的内容。不传时徽标独立使用', type: 'slot' }],
    },
  ],
  card: [
    {
      title: 'Props',
      rows: [
        { name: 'header', desc: '页眉标题，也可用插槽替换', type: 'string' },
        { name: 'shadow', desc: '投影出现时机', type: "'always' | 'hover' | 'never'", default: "'always'" },
        { name: 'bordered', desc: '是否显示边框', type: 'boolean', default: 'true' },
        { name: 'bodyStyle', desc: '内容区的内联样式', type: 'CSSProperties' },
      ],
    },
    {
      title: 'Slots',
      rows: [
        { name: 'default', desc: '卡片内容', type: 'slot' },
        { name: 'header', desc: '替换页眉', type: 'slot' },
        { name: 'footer', desc: '页脚。传入后才会渲染页脚区域', type: 'slot' },
      ],
    },
  ],
  empty: [
    {
      title: 'Props',
      rows: [{ name: 'description', desc: '描述文字。也可用插槽替换', type: 'string', default: "'暂无数据'" }],
    },
    {
      title: 'Slots',
      rows: [
        { name: 'default', desc: '描述下方的补充内容，如操作按钮', type: 'slot' },
        { name: 'icon', desc: '替换默认图标', type: 'slot' },
        { name: 'description', desc: '替换描述文字', type: 'slot' },
      ],
    },
  ],
  collapse: [
    {
      title: 'XfCollapse Props',
      rows: [
        { name: 'modelValue', desc: '当前展开的名称数组；手风琴时为单项', type: 'Array<string | number> | string | number', default: '[]' },
        { name: 'accordion', desc: '手风琴模式，同时只展开一项', type: 'boolean', default: 'false' },
      ],
    },
    {
      title: 'XfCollapse Events',
      rows: [
        { name: 'update:modelValue', desc: '展开项变化', type: '(value: Array<string | number>) => void' },
        { name: 'change', desc: '展开项变化', type: '(value: Array<string | number>) => void' },
      ],
    },
    {
      title: 'XfCollapseItem Props',
      rows: [
        { name: 'name', desc: '唯一标识。不传时按出现顺序编号', type: 'string | number' },
        { name: 'title', desc: '标题。也可用插槽替换', type: 'string' },
        { name: 'disabled', desc: '禁用该面板', type: 'boolean', default: 'false' },
      ],
    },
    {
      title: 'XfCollapseItem Slots',
      rows: [
        { name: 'default', desc: '面板内容', type: 'slot' },
        { name: 'title', desc: '替换标题', type: 'slot' },
      ],
    },
  ],
  popover: [
    {
      title: 'Props',
      rows: [
        { name: 'content', desc: '默认文案。也可用插槽替换', type: 'string' },
        { name: 'placement', desc: '出现位置', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'" },
        { name: 'trigger', desc: '触发方式', type: "'hover' | 'click' | 'focus'", default: "'click'" },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' },
        { name: 'width', desc: '弹层宽度。数字按像素计算', type: 'number | string' },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'show', desc: '打开', type: '() => void' },
        { name: 'hide', desc: '关闭', type: '() => void' },
      ],
    },
    {
      title: 'Slots',
      rows: [
        { name: 'default', desc: '触发元素', type: 'slot' },
        { name: 'content', desc: '弹层内容。作用域为 { close }，调用即关闭', type: '{ close: () => void }' },
      ],
    },
  ],
  popconfirm: [
    {
      title: 'Props',
      rows: [
        { name: 'title', desc: '确认文案', type: 'string', default: "'确认执行该操作吗'" },
        { name: 'confirmText', desc: '确认按钮文字', type: 'string', default: "'确认'" },
        { name: 'cancelText', desc: '取消按钮文字', type: 'string', default: "'取消'" },
        { name: 'confirmType', desc: '确认按钮类型', type: "'primary' | 'danger'", default: "'danger'" },
        { name: 'placement', desc: '出现位置', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'" },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'confirm', desc: '点击确认，弹层随后关闭', type: '() => void' },
        { name: 'cancel', desc: '点击取消，弹层随后关闭', type: '() => void' },
      ],
    },
    {
      title: 'Slots',
      rows: [{ name: 'default', desc: '触发元素', type: 'slot' }],
    },
  ],
  list: [
    {
      title: 'XfList Props',
      rows: [
        { name: 'header', desc: '列表头部的说明文字，也可用插槽替换', type: 'string' },
        { name: 'footer', desc: '列表底部的说明文字，也可用插槽替换', type: 'string' },
        { name: 'bordered', desc: '显示外边框', type: 'boolean', default: 'true' },
        { name: 'split', desc: '列表项之间显示分隔线', type: 'boolean', default: 'true' },
        { name: 'size', desc: '尺寸，不传则跟随 ConfigProvider', type: "'sm' | 'md' | 'lg'" },
      ],
    },
    {
      title: 'XfList Slots',
      rows: [
        { name: 'default', desc: '列表项，可使用 xf-list-item', type: 'slot' },
        { name: 'header', desc: '替换头部', type: 'slot' },
        { name: 'footer', desc: '替换底部', type: 'slot' },
      ],
    },
    {
      title: 'XfListItem Props',
      rows: [{ name: 'extra', desc: '列表项右侧的附加内容，也可用插槽替换', type: 'string' }],
    },
    {
      title: 'XfListItem Slots',
      rows: [
        { name: 'default', desc: '列表项内容', type: 'slot' },
        { name: 'extra', desc: '右侧附加内容', type: 'slot' },
      ],
    },
  ],
  tree: [
    {
      title: 'XfTree Props',
      rows: [
        { name: 'data', desc: '树形数据', type: 'XfTreeNodeData[]', default: '[]' },
        { name: 'defaultExpandAll', desc: '默认展开全部节点', type: 'boolean', default: 'false' },
        {
          name: 'defaultExpandedKeys',
          desc: '默认展开的节点 key（非受控）',
          type: 'Array<string | number>',
        },
        {
          name: 'expandedKeys',
          desc: '受控展开的节点 key，提供后展开状态完全由外部驱动',
          type: 'Array<string | number>',
        },
        { name: 'selectable', desc: '节点可选中', type: 'boolean', default: 'true' },
        { name: 'multiple', desc: '允许选中多个节点', type: 'boolean', default: 'false' },
        {
          name: 'selectedKey',
          desc: '单选时选中节点的 key，支持 v-model:selectedKey。再次点击已选中的节点会取消选中',
          type: 'string | number',
        },
        {
          name: 'selectedKeys',
          desc: '多选时选中节点的 key 列表，支持 v-model:selectedKeys',
          type: 'Array<string | number>',
        },
        {
          name: 'defaultSelectedKeys',
          desc: '默认选中的节点 key（非受控）',
          type: 'Array<string | number>',
        },
        { name: 'checkable', desc: '显示复选框', type: 'boolean', default: 'false' },
        {
          name: 'checkedKeys',
          desc: '受控的勾选 key，支持 v-model:checkedKeys',
          type: 'Array<string | number>',
        },
        {
          name: 'defaultCheckedKeys',
          desc: '默认勾选的节点 key（非受控）',
          type: 'Array<string | number>',
        },
        {
          name: 'checkStrictly',
          desc: '父子勾选互不联动。关闭时勾选父节点会带上整个子树，并自动推导父级的勾选与半选状态',
          type: 'boolean',
          default: 'false',
        },
        { name: 'showLine', desc: '显示连接线', type: 'boolean', default: 'false' },
        {
          name: 'showIcon',
          desc: '显示节点图标，读取数据里的 icon 字段',
          type: 'boolean',
          default: 'false',
        },
        {
          name: 'draggable',
          desc: '允许拖拽节点，配合 drop 事件自行调整数据',
          type: 'boolean',
          default: 'false',
        },
        {
          name: 'loadData',
          desc: '展开空节点时异步加载子节点，同一节点只加载一次',
          type: '(node: XfTreeNodeData) => Promise<void>',
        },
        {
          name: 'loadedKeys',
          desc: '已加载完成的节点 key，受控时与 loadData 配合',
          type: 'Array<string | number>',
        },
        {
          name: 'filterTreeNode',
          desc: '过滤节点，返回 true 的节点保留，其祖先与后代一并显示',
          type: '(query: string, node: XfTreeNodeData) => boolean',
        },
        {
          name: 'searchValue',
          desc: '过滤关键词，配合 filterTreeNode 使用',
          type: 'string',
          default: "''",
        },
        { name: 'height', desc: '虚拟滚动容器高度，传入该值即开启虚拟滚动', type: 'number' },
        { name: 'itemHeight', desc: '虚拟滚动时每行高度', type: 'number', default: '28' },
        { name: 'blockNode', desc: '整行作为点击区域', type: 'boolean', default: 'true' },
      ],
    },
    {
      title: 'XfTree Events',
      rows: [
        {
          name: 'update:selectedKey',
          desc: '单选时选中节点变化，取消时返回 undefined',
          type: '(key: string | number | undefined) => void',
        },
        {
          name: 'update:selectedKeys',
          desc: '选中节点列表变化',
          type: '(keys: Array<string | number>) => void',
        },
        {
          name: 'update:checkedKeys',
          desc: '勾选节点变化',
          type: '(keys: Array<string | number>) => void',
        },
        {
          name: 'update:expandedKeys',
          desc: '展开节点变化',
          type: '(keys: Array<string | number>) => void',
        },
        {
          name: 'select',
          desc: '选中节点时触发，取消选中不触发',
          type: '(node: XfTreeNodeData, selected: boolean) => void',
        },
        {
          name: 'check',
          desc: '勾选状态变化',
          type: '(keys: Array<string | number>, node: XfTreeNodeData, checked: boolean) => void',
        },
        {
          name: 'expand',
          desc: '节点展开或收起',
          type: '(expandedKeys: Array<string | number>, node: XfTreeNodeData) => void',
        },
        {
          name: 'dragstart',
          desc: '开始拖拽节点',
          type: '(info: { dragKey: string | number }) => void',
        },
        {
          name: 'drop',
          desc: '节点放下。position 为 before、after 或 inside，需自行更新 data',
          type: '(info: { dragKey: string | number; dropKey: string | number; position: "before" | "after" | "inside" }) => void',
        },
      ],
    },
    {
      title: 'XfTree Slots',
      rows: [{ name: 'default', desc: '自定义节点内容，作用域参数为 { node }', type: 'slot' }],
    },
    {
      title: 'XfTree Expose',
      rows: [
        { name: 'expandAll', desc: '展开全部节点', type: '() => void' },
        { name: 'collapseAll', desc: '收起全部节点', type: '() => void' },
        { name: 'getAllKeys', desc: '取得全部节点的 key', type: '() => Array<string | number>' },
        {
          name: 'findNode',
          desc: '按 key 查找节点数据',
          type: '(key: string | number) => XfTreeNodeData | undefined',
        },
      ],
    },
    {
      title: 'XfTreeNodeData',
      rows: [
        { name: 'key', desc: '唯一标识', type: 'string | number' },
        { name: 'label', desc: '节点文字', type: 'string' },
        { name: 'disabled', desc: '禁用节点：不可选中、不可勾选，展开仍可用', type: 'boolean' },
        { name: 'disableCheckbox', desc: '仅禁用该节点的复选框', type: 'boolean' },
        { name: 'icon', desc: '节点图标名，showIcon 为 true 时显示', type: 'string' },
        {
          name: 'isLeaf',
          desc: '是否叶子节点。未提供 children 时据此决定是否显示展开箭头',
          type: 'boolean',
        },
        { name: 'children', desc: '子节点', type: 'XfTreeNodeData[]' },
      ],
    },
  ],
  skeleton: [
    {
      title: 'Props',
      rows: [
        { name: 'loading', desc: '加载中显示骨架，false 时渲染默认插槽内容', type: 'boolean', default: 'true' },
        { name: 'avatar', desc: '显示头部圆形占位', type: 'boolean', default: 'false' },
        { name: 'title', desc: '显示标题占位。设为 false 时只有段落行', type: 'boolean', default: 'true' },
        { name: 'rows', desc: '段落占位的行数', type: 'number', default: '3' },
        { name: 'animated', desc: '显示流光动画', type: 'boolean', default: 'true' },
        { name: 'size', desc: '尺寸，不传则跟随 ConfigProvider', type: "'sm' | 'md' | 'lg'" },
      ],
    },
    {
      title: 'Slots',
      rows: [{ name: 'default', desc: '加载完成后的真实内容', type: 'slot' }],
    },
  ],
  carousel: [
    {
      title: 'XfCarousel Props',
      rows: [
        { name: 'height', desc: '高度。数字按像素计算', type: 'string | number' },
        { name: 'effect', desc: '切换效果：slide 滑动、fade 淡入淡出、cover 画廊聚焦（三张同显、中间放大）、card 3D 卡片旋转', type: "'slide' | 'fade' | 'cover' | 'card'", default: "'slide'" },
        { name: 'autoplay', desc: '自动轮播', type: 'boolean', default: 'false' },
        { name: 'interval', desc: '自动轮播的间隔毫秒数', type: 'number', default: '3000' },
        { name: 'loop', desc: '循环播放', type: 'boolean', default: 'true' },
        { name: 'seamless', desc: '无缝衔接：克隆首尾幻灯片，滑出边缘后瞬时归位。仅 slide 效果且 loop 时生效', type: 'boolean', default: 'false' },
        { name: 'arrow', desc: '切换箭头的显示时机', type: "'hover' | 'always' | 'never'", default: "'hover'" },
        { name: 'indicatorShape', desc: '指示器形状', type: "'bar' | 'dot' | 'number' | 'none'", default: "'bar'" },
        { name: 'trigger', desc: '指示器的触发方式', type: "'click' | 'hover'", default: "'click'" },
        { name: 'activeIndex', desc: '当前激活的幻灯片下标，支持 v-model:activeIndex', type: 'number' },
      ],
    },
    {
      title: 'XfCarousel Events',
      rows: [
        { name: 'update:activeIndex', desc: '激活的幻灯片变化', type: '(index: number) => void' },
        { name: 'change', desc: '幻灯片切换', type: '(index: number) => void' },
      ],
    },
    {
      title: 'XfCarouselItem Props',
      rows: [{ name: 'index', desc: '手动指定幻灯片下标。不传时按出现顺序编号', type: 'number' }],
    },
    {
      title: 'XfCarouselItem Slots',
      rows: [{ name: 'default', desc: '幻灯片内容', type: 'slot' }],
    },
  ],
  progress: [
    {
      title: 'Props',
      rows: [
        { name: 'percentage', desc: '进度百分比，0 到 100，超出会收拢', type: 'number' },
        { name: 'type', desc: '展示形态', type: "'line' | 'circle'", default: "'line'" },
        { name: 'strokeWidth', desc: '线条粗细。线形为轨道高度，环形为描边宽度。数字按像素计算', type: 'number', default: '8 / 6' },
        { name: 'width', desc: '环形直径。数字按像素计算', type: 'number', default: '120' },
        { name: 'color', desc: '自定义进度色', type: 'string' },
        { name: 'status', desc: '状态色。不传时到 100 自动显示成功', type: "'success' | 'warning' | 'danger'" },
        { name: 'showText', desc: '显示进度文字', type: 'boolean', default: 'true' },
        { name: 'format', desc: '自定义进度文字', type: '(percentage: number) => string' },
        { name: 'indeterminate', desc: '线形的流动动画，用于未知进度的加载', type: 'boolean', default: 'false' },
      ],
    },
  ],
  result: [
    {
      title: 'Props',
      rows: [
        { name: 'status', desc: '结果状态，决定默认图标、标题和颜色', type: "'success' | 'warning' | 'danger' | 'info'", default: "'info'" },
        { name: 'title', desc: '标题。不传时按状态使用默认文案：成功「操作成功」、警告「需要注意」、错误「操作失败」、信息「暂无结果」', type: 'string' },
        { name: 'description', desc: '补充描述', type: 'string' },
        { name: 'icon', desc: '自定义图标名，默认按状态选择', type: 'string' },
      ],
    },
    {
      title: 'Slots',
      rows: [
        { name: 'default', desc: '附加操作区，如按钮组', type: 'slot' },
        { name: 'icon', desc: '替换图标', type: 'slot' },
        { name: 'title', desc: '替换标题', type: 'slot' },
        { name: 'description', desc: '替换描述', type: 'slot' },
      ],
    },
  ],
  spin: [
    {
      title: 'Props',
      rows: [
        { name: 'loading', desc: '是否处于加载状态', type: 'boolean', default: 'true' },
        { name: 'fullscreen', desc: '覆盖整个视口', type: 'boolean', default: 'false' },
        { name: 'text', desc: '加载提示文字', type: 'string' },
        { name: 'size', desc: '尺寸，不传则跟随 ConfigProvider', type: "'sm' | 'md' | 'lg'" },
      ],
    },
    {
      title: 'Slots',
      rows: [{ name: 'default', desc: '被遮挡的内容。不传时独立展示加载图标', type: 'slot' }],
    },
  ],
  tour: [
    {
      title: 'XfTour Props',
      rows: [
        { name: 'modelValue', desc: '是否打开，支持 v-model', type: 'boolean', default: 'false' },
        { name: 'steps', desc: '引导步骤', type: 'XfTourStep[]' },
        { name: 'current', desc: '当前步骤下标，支持 v-model:current', type: 'number', default: '0' },
        { name: 'mask', desc: '显示遮罩并挖出目标高亮区', type: 'boolean', default: 'true' },
        { name: 'nextText', desc: '下一步按钮文案', type: 'string', default: "'下一步'" },
        { name: 'prevText', desc: '上一步按钮文案', type: 'string', default: "'上一步'" },
        { name: 'finishText', desc: '最后一步的按钮文案', type: 'string', default: "'完成'" },
        { name: 'maskClosable', desc: '点击空白处关闭', type: 'boolean', default: 'false' },
      ],
    },
    {
      title: 'XfTour Events',
      rows: [
        { name: 'update:modelValue', desc: '打开状态变化', type: '(open: boolean) => void' },
        { name: 'update:current', desc: '步骤变化', type: '(index: number) => void' },
        { name: 'change', desc: '步骤变化', type: '(index: number) => void' },
        { name: 'finish', desc: '走完最后一步', type: '() => void' },
        { name: 'close', desc: '引导关闭', type: '() => void' },
      ],
    },
    {
      title: 'XfTour Slots',
      rows: [
        { name: 'title', desc: '替换步骤标题。参数 { step, current }', type: 'slot' },
        { name: 'description', desc: '替换步骤描述。参数 { step, current }', type: 'slot' },
      ],
    },
    {
      title: 'XfTourStep',
      rows: [
        { name: 'target', desc: '目标元素的选择器或元素。不传时卡片在页面居中展示', type: 'string | HTMLElement' },
        { name: 'title', desc: '步骤标题', type: 'string' },
        { name: 'description', desc: '步骤描述', type: 'string' },
        { name: 'placement', desc: '卡片相对目标的位置', type: "'top' | 'bottom' | 'left' | 'right'", default: "'bottom'" },
      ],
    },
  ],
  'code-block': [
    {
      title: 'Props',
      rows: [
        { name: 'code', desc: '代码内容', type: 'string', default: "''" },
        { name: 'language', desc: '语言标识（不区分大小写），用于着色与角标，支持的语言见「支持的语言」', type: 'string', default: "'text'" },
        { name: 'title', desc: '标题或文件名，显示在代码块顶部', type: 'string' },
        { name: 'showLineNumbers', desc: '是否显示行号', type: 'boolean', default: 'true' },
        { name: 'startLine', desc: '起始行号', type: 'number', default: '1' },
        { name: 'wrap', desc: '长行自动换行', type: 'boolean', default: 'false' },
        { name: 'maxHeight', desc: '最大高度，超出后滚动', type: 'number | string' },
        { name: 'copyable', desc: '显示复制按钮', type: 'boolean', default: 'true' },
        { name: 'collapsible', desc: '超过 collapseLines 行时可折叠', type: 'boolean', default: 'false' },
        { name: 'defaultCollapsed', desc: '默认折叠', type: 'boolean', default: 'false' },
        { name: 'collapseLines', desc: '折叠时显示的行数', type: 'number', default: '8' },
        { name: 'highlight', desc: '启用语法着色', type: 'boolean', default: 'true' },
      ],
    },
    {
      title: 'Events',
      rows: [{ name: 'copy', desc: '复制成功', type: '(code: string) => void' }],
    },
    {
      title: 'Slots',
      rows: [
        { name: 'header', desc: '自定义头部标题区域', type: 'slot' },
        { name: 'actions', desc: '头部右侧附加操作，位于复制按钮之前', type: 'slot' },
      ],
    },
    {
      title: 'Expose',
      rows: [
        { name: 'copy', desc: '手动复制代码', type: '() => Promise<void>' },
        { name: 'toggleCollapse', desc: '切换折叠状态', type: '() => void' },
      ],
    },
  ],
  'markdown-viewer': [
    {
      title: 'Props',
      rows: [
        { name: 'source', desc: 'Markdown 源文本', type: 'string', default: "''" },
        { name: 'breaks', desc: '段落内单个换行渲染为换行', type: 'boolean', default: 'true' },
        { name: 'highlight', desc: '代码块启用语法着色', type: 'boolean', default: 'true' },
        { name: 'codeHeader', desc: '代码块显示语言角标与复制按钮', type: 'boolean', default: 'true' },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'copy', desc: '代码块复制成功', type: '(code: string) => void' },
        { name: 'headingClick', desc: '点击页内锚点链接', type: '(id: string) => void' },
      ],
    },
  ],
  'log-viewer': [
    {
      title: 'Props',
      rows: [
        { name: 'logs', desc: '日志内容：字符串、字符串数组或对象数组（{ time?, level?, message }）', type: 'string | string[] | XfLogEntry[]' },
        { name: 'title', desc: '工具栏标题', type: 'string' },
        { name: 'height', desc: '可视高度', type: 'number | string', default: '320' },
        { name: 'showToolbar', desc: '显示工具栏', type: 'boolean', default: 'true' },
        { name: 'showLineNumbers', desc: '显示行号', type: 'boolean', default: 'true' },
        { name: 'wrap', desc: '长行换行，开启后不使用虚拟滚动', type: 'boolean', default: 'false' },
        { name: 'keyword', desc: '关键字过滤，支持 v-model:keyword', type: 'string' },
        { name: 'level', desc: '级别过滤，支持 v-model:level', type: "'all' | 'error' | 'warn' | 'info' | 'debug' | 'trace' | 'other'", default: "'all'" },
        { name: 'autoScroll', desc: '自动跟随最新日志', type: 'boolean', default: 'true' },
        { name: 'rowHeight', desc: '行高', type: 'number', default: '22' },
        { name: 'maxLines', desc: '最多渲染的行数', type: 'number', default: '2000' },
        { name: 'copyable', desc: '显示复制按钮', type: 'boolean', default: 'true' },
      ],
    },
    {
      title: 'Events',
      rows: [
        { name: 'update:keyword', desc: '关键字变化', type: '(value: string) => void' },
        { name: 'update:level', desc: '级别过滤变化', type: '(value: XfLogLevel | "all") => void' },
        { name: 'copy', desc: '复制当前筛选后的全部日志', type: '(text: string) => void' },
      ],
    },
    {
      title: 'Slots',
      rows: [
        { name: 'title', desc: '工具栏左侧标题区域', type: 'slot' },
        { name: 'empty', desc: '无日志或过滤后为空时的占位', type: 'slot' },
      ],
    },
    {
      title: 'Expose',
      rows: [
        { name: 'scrollToBottom', desc: '滚动到最新一行', type: '() => void' },
        { name: 'scrollerRef', desc: '滚动容器元素', type: 'HTMLElement | null' },
      ],
    },
  ],
  chat: [
    {
      title: 'XfChat Props',
      rows: [
        { name: 'messages', desc: '消息列表', type: 'XfChatMessageItem[]', default: '[]' },
        { name: 'showAvatar', desc: '显示头像', type: 'boolean', default: 'true' },
        { name: 'markdown', desc: '助手消息按 Markdown 渲染', type: 'boolean', default: 'true' },
        { name: 'autoScroll', desc: '新消息到来时自动滚动到底部', type: 'boolean', default: 'true' },
        { name: 'emptyText', desc: '空状态文案', type: 'string', default: "'还没有消息，开始对话吧'" },
        { name: 'maxWidth', desc: '消息气泡最大宽度', type: 'number | string' },
      ],
    },
    {
      title: 'XfChat Events & Slots',
      rows: [
        { name: 'copy', desc: '复制消息内容', type: '(message: XfChatMessageItem, content: string) => void' },
        { name: 'retry', desc: '重新生成某条消息', type: '(message: XfChatMessageItem) => void' },
        { name: 'header / footer', desc: '列表上方 / 下方固定内容', type: 'slot' },
        { name: 'message', desc: '自定义单条消息渲染，参数 { message, index }', type: 'slot' },
      ],
    },
    {
      title: 'XfChatMessage Props',
      rows: [
        { name: 'role', desc: '消息角色', type: "'user' | 'assistant' | 'system'", default: "'assistant'" },
        { name: 'content', desc: '消息内容', type: 'string', default: "''" },
        { name: 'name', desc: '发送者名称', type: 'string' },
        { name: 'avatar', desc: '头像地址，缺省时显示名称首字', type: 'string' },
        { name: 'time', desc: '时间，日期或时间戳会格式化为 HH:mm', type: 'string | number | Date' },
        { name: 'status', desc: '消息状态，streaming 显示光标，error 显示重试', type: "'done' | 'streaming' | 'error'", default: "'done'" },
        { name: 'error', desc: '错误提示文案', type: 'string' },
        { name: 'markdown', desc: '助手消息按 Markdown 渲染', type: 'boolean', default: 'true' },
        { name: 'showAvatar', desc: '显示头像', type: 'boolean', default: 'true' },
        { name: 'showActions', desc: '显示复制与重试操作', type: 'boolean', default: 'true' },
      ],
    },
    {
      title: 'XfChatInput Props',
      rows: [
        { name: 'modelValue', desc: '输入内容，支持 v-model', type: 'string', default: "''" },
        { name: 'placeholder', desc: '占位文案', type: 'string', default: "'输入消息，Enter 发送，Shift + Enter 换行'" },
        { name: 'submitText', desc: '发送按钮文案', type: 'string', default: "'发送'" },
        { name: 'stopText', desc: '停止按钮文案', type: 'string', default: "'停止'" },
        { name: 'disabled', desc: '禁用输入', type: 'boolean', default: 'false' },
        { name: 'streaming', desc: '正在生成，显示停止按钮并禁止发送', type: 'boolean', default: 'false' },
        { name: 'sendOnEnter', desc: 'Enter 发送，Shift + Enter 换行', type: 'boolean', default: 'true' },
        { name: 'rows', desc: '初始行数', type: 'number', default: '2' },
        { name: 'maxRows', desc: '自适应最大行数', type: 'number', default: '6' },
        { name: 'maxLength', desc: '最大字数', type: 'number' },
        { name: 'showCount', desc: '显示字数统计', type: 'boolean', default: 'false' },
        { name: 'showAttach', desc: '显示附件按钮', type: 'boolean', default: 'false' },
        { name: 'showSend', desc: '显示发送按钮', type: 'boolean', default: 'true' },
        { name: 'clearOnSend', desc: '发送后清空输入框', type: 'boolean', default: 'true' },
      ],
    },
    {
      title: 'XfChatInput Events & Slots',
      rows: [
        { name: 'send', desc: '发送消息，参数为去掉首尾空白后的内容', type: '(value: string) => void' },
        { name: 'stop', desc: '点击停止生成', type: '() => void' },
        { name: 'attach', desc: '点击附件按钮', type: '() => void' },
        { name: 'tools / send / hint', desc: '替换工具栏 / 发送区域 / 底部提示', type: 'slot' },
      ],
    },
  ],
  'query-filter': [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '查询参数对象，支持 v-model', type: 'Record<string, unknown>' },
        { name: 'fields', desc: '字段配置', type: 'XfQueryField[]', default: '[]' },
        { name: 'columns', desc: '每行列数', type: 'number', default: '4' },
        { name: 'defaultCollapsedRows', desc: '折叠时显示的行数', type: 'number', default: '1' },
        { name: 'collapsible', desc: '字段较多时可展开收起', type: 'boolean', default: 'true' },
        { name: 'defaultCollapsed', desc: '默认折叠', type: 'boolean', default: 'false' },
        { name: 'showReset', desc: '显示重置按钮', type: 'boolean', default: 'true' },
        { name: 'loading', desc: '加载中，禁用按钮', type: 'boolean', default: 'false' },
        { name: 'labelWidth', desc: '标签宽度', type: 'number | string' },
      ],
    },
    {
      title: 'XfQueryField',
      rows: [
        { name: 'name', desc: '字段名，对应模型里的键', type: 'string' },
        { name: 'label', desc: '标签文案', type: 'string' },
        { name: 'type', desc: '控件类型', type: "'input' | 'select' | 'date' | 'daterange' | 'number' | 'custom'", default: "'input'" },
        { name: 'placeholder', desc: '占位文案', type: 'string' },
        { name: 'options', desc: 'select 可选项', type: 'XfQueryFieldOption[]' },
        { name: 'defaultValue', desc: '默认值，重置时恢复', type: 'unknown' },
        { name: 'span', desc: '占用的列数', type: 'number', default: '1' },
        { name: 'alwaysShow', desc: '折叠状态下仍显示', type: 'boolean', default: 'false' },
        { name: 'valueFormat', desc: '日期格式', type: 'string' },
        { name: 'filterable', desc: 'select 可搜索', type: 'boolean', default: 'false' },
        { name: 'multiple', desc: 'select 多选', type: 'boolean', default: 'false' },
      ],
    },
    {
      title: 'Events & Slots',
      rows: [
        { name: 'search', desc: '点击查询或回车，参数已去掉空值', type: '(value: Record<string, unknown>) => void' },
        { name: 'reset', desc: '点击重置后恢复默认值', type: '(value: Record<string, unknown>) => void' },
        { name: 'update:modelValue', desc: '查询参数变化', type: '(value: Record<string, unknown>) => void' },
        { name: 'field-<name>', desc: '自定义某个字段的录入控件，参数 { field, value, setValue }', type: 'slot' },
        { name: 'actions', desc: '操作区左侧附加内容', type: 'slot' },
      ],
    },
  ],
  'pro-table': [
    {
      title: 'Props',
      rows: [
        { name: 'fields', desc: '查询字段配置，透传给 QueryFilter', type: 'XfQueryField[]', default: '[]' },
        { name: 'columns', desc: '表格列配置', type: 'XfTableColumn[]', default: '[]' },
        { name: 'request', desc: '服务端数据请求，传入后由组件托管分页、加载与请求时机', type: '(params: XfProTableParams) => Promise<XfProTableResult> | XfProTableResult' },
        { name: 'data', desc: '静态数据，不传 request 时直接展示', type: 'XfTableRow[]', default: '[]' },
        { name: 'title', desc: '表格标题', type: 'string' },
        { name: 'rowKey', desc: '行主键', type: 'string | ((row, index) => string | number)', default: "'id'" },
        { name: 'defaultPageSize', desc: '初始每页条数', type: 'number', default: '10' },
        { name: 'searchable', desc: '显示搜索区', type: 'boolean', default: 'true' },
        { name: 'queryProps', desc: '透传给 QueryFilter 的额外属性', type: 'Record<string, unknown>' },
        { name: 'tableProps', desc: '透传给 Table 的额外属性', type: 'Record<string, unknown>' },
        { name: 'transform', desc: '渲染前对请求结果再做一次变换', type: '(data: XfTableRow[]) => XfTableRow[]' },
      ],
    },
    {
      title: 'XfProTableParams / Result',
      rows: [
        { name: 'query', desc: '当前查询条件（已去掉空值）', type: 'Record<string, unknown>' },
        { name: 'page / pageSize', desc: '当前页码与每页条数', type: 'number' },
        { name: 'sorter / filters', desc: '表格排序与筛选状态', type: 'XfTableSortState | null' },
        { name: 'data', desc: '请求返回的数据行', type: 'XfTableRow[]' },
        { name: 'total', desc: '请求返回的总条数', type: 'number' },
      ],
    },
    {
      title: 'Events & Expose',
      rows: [
        { name: 'search / load / loaded', desc: '发起查询、请求开始、数据返回', type: '(params) => void' },
        { name: 'error', desc: '请求失败', type: '(error: unknown) => void' },
        { name: 'reload', desc: '手动重新请求（Expose）', type: '() => Promise<void>' },
        { name: 'search / reset', desc: '以指定条件触发查询或重置（Expose）', type: '(value) => void' },
      ],
    },
  ],
  'calendar-heatmap': [
    {
      title: 'Props',
      rows: [
        { name: 'data', desc: '数据：[{ date, value }] 或 { date: value }', type: 'XfHeatmapData', default: '[]' },
        { name: 'end', desc: '结束日期，默认今天', type: 'string | Date' },
        { name: 'weeks', desc: '显示周数', type: 'number', default: '26' },
        { name: 'cellSize', desc: '格子边长', type: 'number', default: '12' },
        { name: 'gap', desc: '格子间距', type: 'number', default: '3' },
        { name: 'levels', desc: '分级阈值，默认按最大值四等分', type: 'number[]' },
        { name: 'colors', desc: '色阶，从浅到深 5 档', type: 'string[]' },
        { name: 'weekStart', desc: '周起始日：0 周日，1 周一', type: '0 | 1', default: '1' },
        { name: 'showWeekdays', desc: '显示星期标签', type: 'boolean', default: 'true' },
        { name: 'showMonths', desc: '显示月份标签', type: 'boolean', default: 'true' },
        { name: 'showLegend', desc: '显示图例', type: 'boolean', default: 'true' },
        { name: 'legendLabels', desc: '图例两端文案', type: '[string, string]', default: "['少', '多']" },
        { name: 'tooltipUnit', desc: '悬浮提示与图例的单位', type: 'string' },
        { name: 'radius', desc: '格子圆角', type: 'number', default: '3' },
      ],
    },
    {
      title: 'Events & Slots',
      rows: [
        { name: 'select', desc: '点击某天', type: '(payload: { date: string; value: number }) => void' },
        { name: 'legend', desc: '自定义图例，参数 { thresholds, activeDays, totalValue }', type: 'slot' },
      ],
    },
  ],
  'json-viewer': [
    {
      title: 'Props',
      rows: [
        { name: 'data', desc: '要展示的 JSON 值或 JSON 字符串', type: 'unknown' },
        { name: 'rootName', desc: '根节点名称', type: 'string', default: "'root'" },
        { name: 'defaultExpandDepth', desc: '默认展开层级，0 只显示第一层', type: 'number', default: '2' },
        { name: 'copyable', desc: '显示复制按钮', type: 'boolean', default: 'true' },
        { name: 'showCount', desc: '显示对象或数组的子项数量', type: 'boolean', default: 'true' },
        { name: 'maxStringLength', desc: '字符串最大显示长度，超出加省略号', type: 'number' },
        { name: 'defaultCollapsed', desc: '初始折叠全部', type: 'boolean', default: 'false' },
        { name: 'showToolbar', desc: '显示顶部工具栏', type: 'boolean', default: 'true' },
        { name: 'emptyText', desc: '空数据占位文案', type: 'string', default: "'暂无数据'" },
      ],
    },
    {
      title: 'Events & Expose',
      rows: [
        { name: 'copy', desc: '复制某个节点，参数 { path, value }', type: '(payload) => void' },
        { name: 'expandAll / collapseAll', desc: '全部展开 / 收起（Expose）', type: '() => void' },
        { name: 'copyAll', desc: '复制全部内容（Expose）', type: '() => void' },
      ],
    },
  ],
  'diff-viewer': [
    {
      title: 'Props',
      rows: [
        { name: 'oldText', desc: '旧内容', type: 'string', default: "''" },
        { name: 'newText', desc: '新内容', type: 'string', default: "''" },
        { name: 'mode', desc: '对比粒度', type: "'line' | 'word'", default: "'line'" },
        { name: 'inlineDiff', desc: '行级对比时在修改行内再高亮词级差异', type: 'boolean', default: 'true' },
        { name: 'language', desc: '语言标识，按行对比时启用语法着色', type: 'string' },
        { name: 'context', desc: '上下文行数，0 表示全部显示', type: 'number', default: '3' },
        { name: 'onlyChanges', desc: '只显示差异行', type: 'boolean', default: 'false' },
        { name: 'showLineNumbers', desc: '显示新旧行号', type: 'boolean', default: 'true' },
        { name: 'title', desc: '标题', type: 'string' },
        { name: 'maxHeight', desc: '最大高度', type: 'number | string' },
        { name: 'labels', desc: '未传 title 时展示的新旧标签', type: '[string, string]', default: "['变更前', '变更后']" },
        { name: 'ignoreWhitespace', desc: '忽略首尾与多余空白差异', type: 'boolean', default: 'false' },
        { name: 'ignoreCase', desc: '忽略大小写差异', type: 'boolean', default: 'false' },
      ],
    },
    {
      title: 'Events & Slots',
      rows: [
        { name: 'toggle-gap', desc: '展开一段折叠的上下文', type: '(from: number, to: number) => void' },
        { name: 'header / actions', desc: '自定义头部标题 / 头部右侧操作', type: 'slot' },
      ],
    },
  ],
  'sortable-list': [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '数据项列表，支持 v-model', type: 'XfSortableItem[]', default: '[]' },
        { name: 'horizontal', desc: '横向排列', type: 'boolean', default: 'false' },
        { name: 'handleOnly', desc: '只允许按住左侧手柄开始拖动，关闭后整个条目都可拖动', type: 'boolean', default: 'false' },
        { name: 'disabled', desc: '禁用全部拖拽', type: 'boolean', default: 'false' },
        { name: 'keyboardStep', desc: '方向键每次移动的步数', type: 'number', default: '1' },
        { name: 'emptyText', desc: '空状态文案', type: 'string', default: "'暂无项目'" },
      ],
    },
    {
      title: 'XfSortableItem',
      rows: [
        { name: 'key', desc: '唯一标识，未提供时用索引', type: 'string | number' },
        { name: 'label', desc: '展示文字，或通过默认插槽自定义内容', type: 'string' },
        { name: 'disabled', desc: '禁用该项拖拽', type: 'boolean', default: 'false' },
        { name: 'data', desc: '自定义数据，原样传给插槽', type: 'unknown' },
      ],
    },
    {
      title: 'Events & Slots',
      rows: [
        { name: 'update:modelValue', desc: '顺序变化后的新列表', type: '(value: XfSortableItem[]) => void' },
        { name: 'change', desc: '顺序变化，附带 { from, to }', type: '(value, detail) => void' },
        { name: 'move', desc: '单项移动，附带 { from, to, item }', type: '(detail) => void' },
        { name: 'default', desc: '自定义项内容，参数 { item, index, dragging }', type: 'slot' },
        { name: 'empty', desc: '空状态内容', type: 'slot' },
      ],
    },
  ],
  'virtual-list': [
    {
      title: 'Props',
      rows: [
        { name: 'items', desc: '全部数据', type: 'unknown[]', default: '[]' },
        { name: 'itemHeight', desc: '固定行高（像素）', type: 'number', default: '40' },
        { name: 'height', desc: '可视高度', type: 'number | string', default: '320' },
        { name: 'overscan', desc: '预渲染的缓冲行数', type: 'number', default: '5' },
        { name: 'itemKey', desc: '取唯一键，默认使用索引', type: '(item, index) => string | number' },
        { name: 'emptyText', desc: '空状态文案', type: 'string', default: "'暂无数据'" },
      ],
    },
    {
      title: 'Events, Slots & Expose',
      rows: [
        { name: 'scroll', desc: '滚动，附带 { scrollTop, index }', type: '(payload) => void' },
        { name: 'default', desc: '自定义行内容，参数 { item, index, keyValue }', type: 'slot' },
        { name: 'scrollToIndex', desc: '滚动到指定项（Expose），可指定对齐方式', type: '(index, align?) => void' },
        { name: 'scrollToTop', desc: '回到顶部（Expose）', type: '() => void' },
      ],
    },
  ],
  'image-cropper': [
    {
      title: 'Props',
      rows: [
        { name: 'src', desc: '图片地址，同源或支持 CORS 才能导出', type: 'string', default: "''" },
        { name: 'aspectRatio', desc: '裁剪框宽高比', type: 'number', default: '1' },
        { name: 'shape', desc: '裁剪框形状', type: "'rect' | 'round'", default: "'rect'" },
        { name: 'width', desc: '容器宽度', type: 'number | string', default: '360' },
        { name: 'height', desc: '容器高度', type: 'number | string', default: '240' },
        { name: 'outputWidth', desc: '输出图片宽度，不传按裁剪区域宽度', type: 'number' },
        { name: 'outputHeight', desc: '输出图片高度，不传按比例缩放', type: 'number' },
        { name: 'format', desc: '输出格式', type: "'png' | 'jpeg' | 'webp'", default: "'png'" },
        { name: 'quality', desc: '输出质量（0-1），jpeg / webp 有效', type: 'number', default: '0.92' },
        { name: 'minZoom', desc: '最小缩放倍数', type: 'number', default: '1' },
        { name: 'maxZoom', desc: '最大缩放倍数', type: 'number', default: '3' },
        { name: 'disabled', desc: '禁用交互', type: 'boolean', default: 'false' },
        { name: 'uploadText', desc: '上传按钮文案，传空字符串隐藏', type: 'string', default: "'选择图片'" },
        { name: 'accept', desc: '文件选择器接受类型', type: 'string', default: "'image/*'" },
        { name: 'cropRatio', desc: '裁剪框占容器短边的比例（0.2-0.98）', type: 'number', default: '0.72' },
      ],
    },
    {
      title: 'Events, Slots & Expose',
      rows: [
        { name: 'change', desc: '缩放、位移或裁剪区域变化', type: '(payload: { zoom, offsetX, offsetY, source }) => void' },
        { name: 'ready', desc: '图片加载完成，返回自然宽高', type: '(payload: { width, height }) => void' },
        { name: 'error', desc: '图片加载或读取失败', type: '(message: string) => void' },
        { name: 'crop', desc: '裁剪并导出（Expose），返回 Promise<XfImageCropResult | null>', type: '() => Promise<XfImageCropResult | null>' },
        { name: 'reset / setZoom', desc: '重置变换 / 设置缩放（Expose）', type: '() => void | (zoom: number) => void' },
        { name: 'footer', desc: '自定义底部操作区，参数 { crop, zoom, source }', type: 'slot' },
      ],
    },
  ],
  'key-value-editor': [
    {
      title: 'Props',
      rows: [
        { name: 'modelValue', desc: '键值对列表，支持 v-model', type: 'XfKeyValueItem[]', default: '[]' },
        { name: 'keyPlaceholder', desc: '键输入占位', type: 'string', default: "'键'" },
        { name: 'valuePlaceholder', desc: '值输入占位', type: 'string', default: "'值'" },
        { name: 'disabled', desc: '禁用全部编辑', type: 'boolean', default: 'false' },
        { name: 'addable', desc: '允许添加新行', type: 'boolean', default: 'true' },
        { name: 'removable', desc: '允许删除行', type: 'boolean', default: 'true' },
        { name: 'addText', desc: '添加按钮文案', type: 'string', default: "'添加一项'" },
        { name: 'max', desc: '最多行数，0 不限制', type: 'number', default: '0' },
        { name: 'uniqueKeys', desc: '检查重复键并标红', type: 'boolean', default: 'true' },
        { name: 'emptyText', desc: '空状态文案', type: 'string', default: "'暂无键值对'" },
      ],
    },
    {
      title: 'Events & Slots',
      rows: [
        { name: 'update:modelValue', desc: '键值对变化', type: '(value: XfKeyValueItem[]) => void' },
        { name: 'change', desc: '键值对变化', type: '(value: XfKeyValueItem[]) => void' },
        { name: 'add / remove', desc: '添加一行 / 删除某一行', type: '() => void | (index: number) => void' },
        { name: 'actions', desc: '底部附加操作，参数 { items }', type: 'slot' },
        { name: 'empty', desc: '空状态内容', type: 'slot' },
      ],
    },
  ],
  'page-header': [
    {
      title: 'Props',
      rows: [
        { name: 'title', desc: '页面标题', type: 'string', default: "''" },
        { name: 'subtitle', desc: '副标题 / 描述', type: 'string' },
        { name: 'breadcrumbs', desc: '面包屑路径', type: 'XfPageHeaderBreadcrumb[]', default: '[]' },
        { name: 'back', desc: '返回按钮；传字符串时点击直接跳转', type: 'boolean | string', default: 'false' },
        { name: 'icon', desc: '标题前的图标名', type: 'string' },
        { name: 'tag', desc: '标题右侧标签文字', type: 'string' },
        { name: 'tagType', desc: '标签语义色', type: "'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'", default: "'default'" },
        { name: 'bordered', desc: '显示边框与底色', type: 'boolean', default: 'true' },
        { name: 'sticky', desc: '固定在滚动容器顶部', type: 'boolean', default: 'false' },
        { name: 'size', desc: '标题字号', type: "'sm' | 'md' | 'lg'", default: "'md'" },
        { name: 'footer', desc: '显示底部分割线槽位', type: 'boolean', default: 'false' },
      ],
    },
    {
      title: 'Events & Slots',
      rows: [
        { name: 'back', desc: '点击返回按钮', type: '(event: MouseEvent) => void' },
        { name: 'crumb-click', desc: '点击带链接的面包屑', type: '(crumb, index) => void' },
        { name: 'extra / default', desc: '右侧操作区', type: 'slot' },
        { name: 'tabs / extraRow / icon', desc: '标题下方标签页 / 附加行 / 标题图标', type: 'slot' },
      ],
    },
  ],
  'infinite-scroll': [
    {
      title: 'Props',
      rows: [
        { name: 'loading', desc: '正在加载，底部显示加载中并阻止重复触发', type: 'boolean', default: 'false' },
        { name: 'finished', desc: '已加载全部，显示结束文案', type: 'boolean', default: 'false' },
        { name: 'threshold', desc: '距离底部多少像素触发加载', type: 'number', default: '80' },
        { name: 'error', desc: '加载失败提示，显示后点击可重试', type: 'string' },
        { name: 'height', desc: '滚动容器高度，默认 100%', type: 'number | string' },
        { name: 'loadingText', desc: '加载中文案', type: 'string', default: "'加载中…'" },
        { name: 'finishedText', desc: '加载完成文案', type: 'string', default: "'没有更多了'" },
        { name: 'errorText', desc: '错误文案', type: 'string', default: "'加载失败，点击重试'" },
        { name: 'target', desc: '自定义滚动容器选择器或元素，不传监听自身', type: 'string | HTMLElement' },
      ],
    },
    {
      title: 'Events & Slots',
      rows: [
        { name: 'load-more', desc: '接近底部，需要加载下一页', type: '() => void' },
        { name: 'retry', desc: '点击错误重试', type: '() => void' },
        { name: 'default', desc: '列表内容', type: 'slot' },
        { name: 'status', desc: '自定义底部状态，参数 { loading, finished, error }', type: 'slot' },
      ],
    },
  ],
}
