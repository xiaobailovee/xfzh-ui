# @xfzh/icons

溪浮札痕线性图标集 —— 框架无关的 SVG 数据，可直接取用图标路径。

本包是组件库的内部依赖，已内联进 `@xfzh/ui`，使用组件库时无需单独安装。仅在需要图标原始数据、不引入组件库的场景下才需直接引用。

```ts
import { getIcon, iconNames } from '@xfzh/icons'

const arrow = getIcon('arrow-up') // { name, viewBox, nodes }
```

## 许可

MIT
