# @xfzh/theme

溪浮札痕设计 token — 溪蓝 × 宣纸。颜色、圆角、间距、阴影与动效的 CSS 变量来源。

```bash
npm i @xfzh/theme
```

```ts
import '@xfzh/theme/variables.css'
import '@xfzh/theme/scrollbar.css'
```

供 SCSS 使用的 mixin（`xf-focus-ring`、`xf-ellipsis`、`xf-reset-button` 等）：

```scss
@use '@xfzh/theme/mixins' as *;
```

`@xfzh/ui` 的 `style.css` 已内联这些变量，只有需要单独取用 token 或 mixin 时才需安装。

## 许可

MIT
