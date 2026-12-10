# @xfzh/ui

溪浮札痕 UI — 一套面向 Vue 3 的组件库，77 个组件，内置溪蓝主题与亮暗双主题。

在线文档：**https://ui.xfzh.top**

## 特性

- 基于 Vue 3 与 TypeScript，完整类型声明
- 组件、类名与 CSS 变量统一使用 `xf` 前缀
- 内置亮色 / 暗色 / 跟随系统三种主题
- 支持完整引入、按需自动导入与手动按需引入
- 内置中文、英文语言包
- 图标已打包在内，无需额外安装

## 安装

```bash
pnpm add @xfzh/ui
# 或
npm i @xfzh/ui
```

需要 Vue 3.4 及以上。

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

### 手动按需引入

```ts
import { XfButton } from '@xfzh/ui'
import '@xfzh/ui/style.css'
```

## 组件

| 分类 | 组件 |
| --- | --- |
| 通用 | Button、Icon、Link、Typography、Divider、Space、ThemeToggle、ConfigProvider |
| 布局 | Grid、Flex、Layout、Splitter、Affix、Scrollbar |
| 导航 | Menu、Navbar、Breadcrumb、Tabs、Steps、Dropdown、Anchor |
| 数据录入 | Form、Input、InputNumber、Textarea、Select、Checkbox、Radio、Switch、Slider、Upload、Rate、ColorPicker、Cascader、TreeSelect、AutoComplete、Transfer、Mentions、DatePicker、TimePicker、Calendar、InputTag、OtpInput |
| 数据展示 | Table、Pagination、Tree、List、Descriptions、Card、Statistic、Timeline、Carousel、Collapse、Qrcode、Calendar、Avatar、Image、Tag、Badge、Skeleton、Empty、Watermark、Segmented |
| 反馈 | Modal、Drawer、Alert、Tooltip、Popover、Popconfirm、Message、Notification、Progress、Result、Spin、Tour、BackTop、Confirm |

完整清单见文档站。

## 主题

所有颜色、圆角、间距、阴影都走 CSS 变量（`--xf-*`）。覆盖变量即可定制：

```css
:root {
  --xf-color-primary: #2e8ba8;
  --xf-radius-m: 10px;
}
```

## 许可

MIT
