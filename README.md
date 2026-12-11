# 溪浮札痕 UI

一套基于 Vue 3 与 TypeScript 的桌面端组件库，提供通用、布局、导航、数据录入、数据展示与反馈等 77 个组件。

设计变量与图标资源已内置在主包中，安装一个包即可完成接入。

[在线文档](https://ui.xfzh.top) · [更新日志](https://ui.xfzh.top/changelog) · [组件总览](https://ui.xfzh.top/components/button)

## 特性

- 使用 TypeScript 编写，提供完整的类型声明
- 组件、类名与 CSS 变量统一使用 `xf` 前缀，便于与既有工程共存
- 内置亮色、暗色与跟随系统三种主题，支持运行时切换
- 支持完整引入、按需自动导入与手动按需引入三种接入方式
- 全部设计变量以 CSS 自定义属性输出，可通过覆盖变量完成主题定制
- 内置中文、英文语言包，可扩展其他语言

## 环境要求

- Vue 3.4.0 及以上
- Node.js 18 及以上（仅开发需要）
- 现代浏览器，不支持 Internet Explorer

## 安装

```bash
# pnpm
pnpm add @xfzh/ui

# npm
npm install @xfzh/ui

# yarn
yarn add @xfzh/ui
```

## 使用

完整引入：

```ts
import { createApp } from 'vue'
import XfzhUI from '@xfzh/ui'
import '@xfzh/ui/style.css'

createApp(App).use(XfzhUI).mount('#app')
```

```vue
<template>
  <xf-button type="primary">主要按钮</xf-button>
</template>
```

按需自动导入：

```ts
// vite.config.ts
import Components from 'unplugin-vue-components/vite'
import { XfzhVueResolver } from '@xfzh/ui/resolver'

export default {
  plugins: [Components({ resolvers: [XfzhVueResolver()] })],
}
```

详细用法参见[快速开始](https://ui.xfzh.top/guide/quickstart)。

## 主题

所有颜色、圆角、间距与阴影均以 `--xf-*` CSS 变量定义。覆盖变量即可定制主题：

```css
:root {
  --xf-color-primary: #2e8ba8;
  --xf-radius-m: 10px;
}
```

暗色模式覆盖 `[data-theme='dark']` 下的同名变量。完整变量列表见[设计变量](https://ui.xfzh.top/theme/tokens)。

## 仓库结构

本仓库为 pnpm workspace，包含以下包：

| 目录 | 包名 | 说明 |
| --- | --- | --- |
| `packages/xfzh-ui-vue` | `@xfzh/ui` | Vue 3 组件库，对外发布 |
| `packages/xfzh-theme` | `@xfzh/theme` | 设计变量与主题定义，构建时内联进主包 |
| `packages/xfzh-icons` | `@xfzh/icons` | 线性图标，构建时内联进主包 |
| `packages/xfzh-ui-web` | — | 文档与示例站，部署于 ui.xfzh.top |

普通使用者只需安装 `@xfzh/ui`。

## 本地开发

```bash
pnpm install
pnpm dev        # 启动文档站 http://localhost:5800
pnpm test       # 运行单元测试
pnpm lint       # 代码与样式检查
pnpm build      # 构建全部包
```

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

## 参与贡献

欢迎提交 Issue 与 Pull Request。提交前请确认 `pnpm lint` 与 `pnpm test` 均通过。

## 许可证

[MIT](./LICENSE)
