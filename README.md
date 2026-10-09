# 溪浮札痕 UI

溪蓝 × 宣纸。XF 的 Vue 3 组件库与自研文档站。

- 主题名：**溪浮札痕 / xfzh**
- 组件前缀：**xf**（`<xf-button>` / `XfButton` / `.xf-button`）
- CSS 变量：**`--xf-*`**（主题 token，跟包名 xfzh 走）
- 作者：**XF**

当前只在本仓库本地使用，不发 npm。

## 包

| 包 | 职责 |
| --- | --- |
| `xfzh-theme` | 设计 token、亮/暗 CSS 变量 |
| `xfzh-icons` | 框架无关线性 SVG |
| `xfzh-ui-vue` | Vue 3 组件 |
| `xfzh-ui-web` | 文档与演示站 |

## 命令

```bash
pnpm install
pnpm dev          # 文档站 http://localhost:5800
pnpm test         # Vue 组件单测
pnpm build        # 构建各包
```

## 在页面里用

```ts
import { createApp } from 'vue'
import XfzhUI from 'xfzh-ui-vue'
import 'xfzh-theme/variables.css'
import 'xfzh-ui-vue/style.css'

createApp(App).use(XfzhUI).mount('#app')
```

```vue
<xf-button type="primary">主要按钮</xf-button>
```

按需自动导入用 `unplugin-vue-components` + `unplugin-auto-import`，解析器从 `xfzh-ui-vue/resolver` 引入 `XfzhVueResolver`。

语言包通过 `ConfigProvider` 的 `locale` 切换，默认中文，也可传入 `en`。

## 组件进度

目录共 78 项，已全部实现。

- 通用：ConfigProvider、ThemeToggle、Button、Icon、Link、Typography、Divider、Space
- 布局：Grid、Layout、Flex、Splitter、Affix、Scrollbar
- 导航：Menu、Navbar、Breadcrumb、Tabs、Pagination、Steps、Dropdown、Anchor、BackTop
- 数据录入：Form、Input、InputTag、OtpInput、InputNumber、Textarea、Select、Checkbox、Radio、Switch、Slider、DatePicker、TimePicker、Upload、Rate、ColorPicker、Cascader、TreeSelect、AutoComplete、Transfer、Mentions
- 数据展示：Table、Tag、Avatar、Badge、Card、Collapse、Empty、Qrcode、Image、List、Tooltip、Popover、Tree、Timeline、Statistic、Skeleton、Carousel、Calendar、Watermark、Segmented、Descriptions
- 反馈：Alert、Modal、Drawer、Message、Notification、Popconfirm、Confirm、Progress、Result、Spin、Tour
- 其他：Locale、Overlay
