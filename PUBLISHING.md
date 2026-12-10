# 发布到 npm

包名：`@xfzh/ui`（scoped）。`@xfzh/icons` 和 `@xfzh/theme` 已经**打包进** `@xfzh/ui`，不需要单独发布。

## 一次性准备

### 1. 注册 / 登录 npm

```bash
npm login
```

浏览器会打开 npm 登录页。**先确认 registry 是官方源**，本机被设成了国内镜像：

```bash
npm config get registry          # 若是 registry.npmmirror.com 需要临时切换
npm config set registry https://registry.npmjs.org/ --location=project
```

### 2. 认领 `@xfzh` scope

npm 的 scope 必须属于某个用户或组织。两种方式：

- **用组织名**：去 https://www.npmjs.com/org/create 建一个名为 `xfzh` 的组织（免费，public 包不收费），把你的账号加为 owner。
- **用用户名**：如果你的 npm 用户名正好是 `xfzh`，那 `@xfzh` 自然归你。

`@xfzh` 下目前没有任何包（已查证），先到先得。

### 3. 开启 2FA

npm 对发布要求二次验证。在 https://www.npmjs.com/settings/<你的用户名>/profile 里开 "Two-Factor Authentication"。

## 发布

```bash
cd packages/xfzh-ui-vue
pnpm build                       # 必须先构建，dist 是唯一发布内容
pnpm publish --access public
```

`pnpm publish` 会自动做两件 npm 不会做的事：

1. 把 `workspace:*` 依赖替换成真实版本号
2. 走 `publishConfig` 里声明的官方 registry（绕过本机的镜像配置）

> 用 `npm publish` 会因 `workspace:` 协议直接失败，别用。

发布后验证：

```bash
npm view @xfzh/ui version
npm view @xfzh/ui dist-tags
```

## 发布前自检

```bash
# 1. 构建必须干净
pnpm build

# 2. 看清单（不实际发布）
cd packages/xfzh-ui-vue && pnpm pack --dry-run

# 3. 装到空项目里真跑一遍
mkdir /tmp/pkgtest && cd /tmp/pkgtest && npm init -y
npm i vue@3 /path/to/@xfzh-ui-1.0.0.tgz
node -e "import('@xfzh/ui').then(m => console.log(Object.keys(m).length, 'exports'))"
```

## 版本号

```bash
pnpm version patch    # 1.0.0 → 1.0.1  修 bug
pnpm version minor    # 1.0.0 → 1.1.0  加组件/加功能
pnpm version major    # 1.0.0 → 2.0.0  破坏性改动
```

`pnpm version` 会自动改 package.json 并打 git tag。发布后推 tag：

```bash
git push && git push --tags
```

## 废弃上一版

每发一个新版，就给**上一个**版本打废弃标记，让仍在旧版上的用户看到升级提示：

```bash
npm deprecate "@xfzh/ui@<旧版本>" "<原因，说明为什么要升级>" \
  --registry=https://registry.npmjs.org/ --otp=<6位码>
```

例如：

```bash
npm deprecate "@xfzh/ui@1.0.0" "resolver 注入了不存在的 @xfzh/theme，按需导入会报错，请升级到 1.0.1" \
  --registry=https://registry.npmjs.org/
```

- **例外**：新版本只是兼容性 / 性能优化类改动时可以不打。判断标准是「旧版会不会让人踩到坑」。
- `deprecate` 和 `publish` 一样**需要 2FA**，不带 `--otp` 会报 `EOTP`。
- 废弃只影响 `npm install` 时的告警与 npm 页面上的标记，不删除任何已发布内容。

## 常见问题

### `ERR_PNPM_GIT_UNCLEAN` / 要求工作区干净
`pnpm publish` 默认检查 git 状态。先提交，或加 `--no-git-checks`（不推荐）。

### `E402` / 403 Forbidden
没登录、scope 不属于你、或没开 2FA。

### 装包后报 `Failed to resolve module specifier`
说明 dist 里残留了裸导入。检查：

```bash
grep -oE 'from "[^"]+"' packages/xfzh-ui-vue/dist/index.js | sort -u
```
只应该看到 `vue`。

### 样式不生效
使用者必须引入 `@xfzh/ui/style.css`。主题变量已内联在该文件里，不需要额外引入 `@xfzh/theme`。

## 包结构说明

| 文件 | 内容 |
| --- | --- |
| `dist/index.js` | 全部组件 + 图标数据（已内联），唯一外部依赖是 `vue` |
| `dist/style.css` | 全部样式 + 主题变量 + 滚动条样式 |
| `dist/resolver.js` | `unplugin-vue-components` 用的按需导入解析器 |
| `dist/**/*.d.ts` | 类型声明 |

`qrcode` 是唯一的运行时依赖，只在 `XfQrcode` 组件里动态 `import()`，不用二维码就不会加载。
