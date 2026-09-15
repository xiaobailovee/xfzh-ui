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
        { name: 'circle', desc: '圆形，适合单图标', type: 'boolean', default: 'false' },
        { name: 'icon', desc: '前置图标名', type: 'string' },
        { name: 'nativeType', desc: '原生 type', type: "'button' | 'submit' | 'reset'", default: "'button'" },
      ],
    },
    {
      title: 'Events',
      rows: [{ name: 'click', desc: '点击，禁用或加载时不触发', type: '(event: MouseEvent) => void' }],
    },
  ],
  icon: [
    {
      title: 'Props',
      rows: [
        { name: 'name', desc: '图标名，见 xfzh-icons', type: 'string' },
        { name: 'size', desc: '边长', type: 'number | string', default: '18' },
        { name: 'color', desc: '颜色，默认继承', type: 'string' },
        { name: 'spin', desc: '旋转动画', type: 'boolean', default: 'false' },
      ],
    },
  ],
  link: [
    {
      title: 'Props',
      rows: [
        { name: 'href', desc: '链接地址', type: 'string' },
        { name: 'target', desc: '打开方式', type: 'string' },
        { name: 'type', desc: '语义色', type: '与 Button type 相同', default: "'default'" },
        { name: 'underline', desc: '下划线', type: "boolean | 'hover'", default: "'hover'" },
        { name: 'disabled', desc: '禁用', type: 'boolean', default: 'false' },
        { name: 'icon', desc: '前置图标', type: 'string' },
      ],
    },
  ],
  typography: [
    {
      title: 'XTitle Props',
      rows: [{ name: 'level', desc: '标题级别，渲染为 h1–h5', type: '1 | 2 | 3 | 4 | 5', default: '2' }],
    },
    {
      title: 'XText Props',
      rows: [
        { name: 'type', desc: '语义色', type: '与 Button type 相同' },
        { name: 'size', desc: '字号', type: "'s' | 'm' | 'l'", default: "'m'" },
        { name: 'strong / code / mark / underline / deleted / ellipsis', desc: '文字修饰', type: 'boolean' },
      ],
    },
  ],
  divider: [
    {
      title: 'Props',
      rows: [
        { name: 'direction', desc: '方向', type: "'horizontal' | 'vertical'", default: "'horizontal'" },
        { name: 'dashed', desc: '虚线', type: 'boolean', default: 'false' },
        { name: 'contentPosition', desc: '文字位置', type: "'left' | 'center' | 'right'", default: "'center'" },
      ],
    },
  ],
  space: [
    {
      title: 'Props',
      rows: [
        { name: 'direction', desc: '排列方向', type: "'horizontal' | 'vertical'", default: "'horizontal'" },
        { name: 'size', desc: '间距', type: 'number | string', default: '8' },
        { name: 'align', desc: '交叉轴对齐', type: "'start' | 'center' | 'end' | 'baseline'" },
        { name: 'wrap', desc: '换行', type: 'boolean', default: 'false' },
      ],
    },
  ],
  alert: [
    {
      title: 'Props',
      rows: [
        { name: 'type', desc: '状态', type: "'success' | 'warning' | 'danger' | 'info'", default: "'info'" },
        { name: 'title', desc: '标题', type: 'string' },
        { name: 'closable', desc: '显示关闭按钮', type: 'boolean', default: 'false' },
        { name: 'banner', desc: '通栏样式', type: 'boolean', default: 'false' },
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
        { name: 'delay', desc: '显示延迟毫秒', type: 'number', default: '80' },
      ],
    },
  ],
  message: [
    {
      title: '方法',
      rows: [
        { name: 'message.success / info / warning / danger', desc: '弹出对应类型提示，第二个参数为时长或传入配置对象', type: '(content: string | options, duration?: number) => number' },
        { name: 'message.open', desc: '完整配置', type: '(options | string) => number' },
        { name: 'message.close', desc: '关闭指定提示', type: '(id: number) => void' },
        { name: 'message.closeAll', desc: '关闭全部提示', type: '() => void' },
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
        { name: 'color', desc: '自定义文字与图标颜色', type: 'string' },
      ],
    },
  ],
  'config-provider': [
    {
      title: 'Props',
      rows: [
        { name: 'prefix', desc: '类名前缀', type: 'string', default: "'x'" },
        { name: 'theme', desc: '主题', type: "'light' | 'dark' | 'system'", default: "'system'" },
        { name: 'size', desc: '控件默认尺寸', type: "'sm' | 'md' | 'lg'", default: "'md'" },
        { name: 'zIndex', desc: '弹层起始层级', type: 'number', default: '2000' },
      ],
    },
  ],
  backtop: [
    {
      title: 'Props',
      rows: [
        { name: 'target', desc: '滚动容器，CSS 选择器或元素。默认监听 window', type: 'string | HTMLElement' },
        { name: 'visibilityHeight', desc: '滚动超过该高度后显示', type: 'number', default: '200' },
        { name: 'right', desc: '距离右边缘', type: 'number', default: '40' },
        { name: 'bottom', desc: '距离底边缘', type: 'number', default: '40' },
      ],
    },
    {
      title: 'Events',
      rows: [{ name: 'click', desc: '点击按钮时触发', type: '(event: MouseEvent) => void' }],
    },
    {
      title: 'Slots',
      rows: [{ name: 'default', desc: '自定义按钮内容', type: 'slot' }],
    },
  ],
}
