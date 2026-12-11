# @xfzh/ui

一套基于 Vue 3 与 TypeScript 的桌面端组件库，包含 77 个组件，提供亮色与暗色两套主题。

- 文档：https://ui.xfzh.top
- 更新日志：https://ui.xfzh.top/changelog
- 问题反馈：https://github.com/xiaobailovee/xfzh-ui/issues

## 特性

- 使用 TypeScript 编写，提供完整的类型声明
- 组件、类名与 CSS 变量统一使用 `xf` 前缀
- 内置亮色、暗色与跟随系统三种主题，支持运行时切换
- 支持完整引入、按需自动导入与手动按需引入
- 全部设计变量以 CSS 自定义属性输出，可覆盖变量定制主题
- 内置中文、英文语言包
- 图标与设计变量已包含在主包中，无需额外安装

## 环境要求

- Vue 3.4.0 及以上
- 现代浏览器，不支持 Internet Explorer

## 安装

```bash
pnpm add @xfzh/ui
# 或
npm install @xfzh/ui
```

## 使用

### 完整引入

```ts
import { createApp } from 'vue'
import XfzhUI from '@xfzh/ui'
import '@xfzh/ui/style.css'

createApp(App).use(XfzhUI).mount('#app')
```

### 按需自动导入

```ts
// vite.config.ts
import Components from 'unplugin-vue-components/vite'
import { XfzhVueResolver } from '@xfzh/ui/resolver'

export default {
  plugins: [Components({ resolvers: [XfzhVueResolver()] })],
}
```

解析器默认为每个组件注入 `@xfzh/ui/style.css`。如需自行控制样式引入时机，可传入 `XfzhVueResolver({ importStyle: false })`。

### 手动引入

```ts
import { XfButton } from '@xfzh/ui'
import '@xfzh/ui/style.css'
```

命令式方法同样按需引入：

```ts
import { message, notification, confirm } from '@xfzh/ui'
```

## 主题

所有颜色、圆角、间距与阴影均以 `--xf-*` CSS 变量定义，随 `style.css` 一同输出。覆盖变量即可定制主题：

```css
:root {
  --xf-color-primary: #2e8ba8;
  --xf-radius-m: 10px;
}
```

暗色模式覆盖 `[data-theme='dark']` 下的同名变量，或通过 `XfConfigProvider` 的 `theme` 属性切换。完整变量列表见文档站的「设计变量」页面。

## 组件

| 分类 | 组件 |
| --- | --- |
| 通用 | ConfigProvider、ThemeToggle、Button、Icon、Link、Typography、Divider、Space |
| 布局 | Grid、Layout、Flex、Splitter、Affix、Scrollbar |
| 导航 | Menu、Navbar、Breadcrumb、Tabs、Pagination、Steps、Dropdown、Anchor、BackTop |
| 数据录入 | Form、Input、InputNumber、InputTag、OtpInput、Textarea、Select、Checkbox、Radio、Switch、Slider、DatePicker、TimePicker、Upload、Rate、ColorPicker、Cascader、TreeSelect、AutoComplete、Transfer、Mentions |
| 数据展示 | Table、Tag、Avatar、Badge、Card、Collapse、Empty、QRCode、Image、List、Tooltip、Popover、Tree、Timeline、Statistic、Skeleton、Carousel、Calendar、Watermark、Segmented、Descriptions |
| 反馈 | Alert、Modal、Drawer、Message、Notification、Popconfirm、Confirm、Progress、Result、Spin、Tour |
| 其他 | Overlay |

## 浏览器支持

| 浏览器 | 版本 |
| --- | --- |
| Chrome / Edge | 最近两个大版本 |
| Firefox | 最近两个大版本 |
| Safari | 15 及以上 |

## 许可证

[MIT](https://github.com/xiaobailovee/xfzh-ui/blob/main/LICENSE)
