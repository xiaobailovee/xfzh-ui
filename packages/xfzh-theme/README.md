# @xfzh/theme

溪浮札痕设计变量 —— 颜色、圆角、间距、阴影与动效的 CSS 变量来源。

本包是组件库的内部依赖，这些变量已内联进 `@xfzh/ui` 的 `style.css`，使用组件库时无需单独安装。仅在需要单独取用设计变量或 SCSS mixin（`xf-focus-ring`、`xf-ellipsis`、`xf-reset-button` 等）时才需直接引用。

```scss
@use '@xfzh/theme/mixins' as *;
```

## 许可

MIT
