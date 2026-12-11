// Keeps document title, description and canonical URL in sync with the route.
// The prerender script also reads the description right after render, so this
// has to run during setup — not only in a client-only hook.
import type { RouteLocationNormalized } from 'vue-router'
import { findComponent } from './catalog'

const SITE = 'https://ui.xfzh.top'
const DEFAULT_TITLE = '溪浮札痕 UI · Vue 3 组件库'
const DEFAULT_DESC =
  '溪浮札痕 UI（@xfzh/ui）是一套基于 Vue 3 与 TypeScript 的桌面端组件库，提供 77 个开箱即用的组件、亮色与暗色双主题，以及完整的设计变量体系。'

interface PageMeta {
  title: string
  description: string
  path: string
}

function setMeta(name: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('name', name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function metaFor(route: RouteLocationNormalized): PageMeta {
  const path = route.path
  const component = route.params?.name ? findComponent(String(route.params.name)) : undefined

  if (component) {
    return {
      title: `${component.titleZh} ${component.title} · 溪浮札痕 UI`,
      description: `${component.description}。溪浮札痕 UI 的 ${component.titleZh}（${component.title}）组件用法、示例与 API。`,
      path,
    }
  }

  const pages: Record<string, { title: string; description: string }> = {
    '/': { title: DEFAULT_TITLE, description: DEFAULT_DESC },
    '/guide/intro': {
      title: '介绍 · 溪浮札痕 UI',
      description: '溪浮札痕 UI 的定位、特性、环境要求与浏览器支持。',
    },
    '/guide/install': {
      title: '安装 · 溪浮札痕 UI',
      description: '通过 pnpm、npm 或 yarn 安装 @xfzh/ui 组件库，并了解运行时依赖。',
    },
    '/guide/quickstart': {
      title: '快速开始 · 溪浮札痕 UI',
      description: '完整引入、按需自动导入与手动引入三种接入方式。',
    },
    '/guide/theme': {
      title: '定制主题 · 溪浮札痕 UI',
      description: '通过覆盖 --xf-* CSS 变量定制组件库的主题。',
    },
    '/guide/dark': {
      title: '暗色模式 · 溪浮札痕 UI',
      description: '通过 data-theme 属性或 ConfigProvider 切换亮色与暗色主题。',
    },
    '/guide/convention': {
      title: '国际化 · 溪浮札痕 UI',
      description: '组件内置中文与英文语言包，可通过 ConfigProvider 切换。',
    },
    '/theme/tokens': {
      title: '设计变量 · 溪浮札痕 UI',
      description: '组件库使用的颜色、圆角、间距与断点设计变量。',
    },
    '/changelog': {
      title: '更新日志 · 溪浮札痕 UI',
      description: '溪浮札痕 UI 的版本更新记录。',
    },
    '/playground': {
      title: 'Playground · 溪浮札痕 UI',
      description: '在浏览器中实时编辑并预览组件代码。',
    },
  }

  const page = pages[path]
  if (page) return { ...page, path }

  return { title: DEFAULT_TITLE, description: DEFAULT_DESC, path }
}

export function applyMeta(route: RouteLocationNormalized) {
  if (typeof document === 'undefined') return
  const meta = metaFor(route)
  document.title = meta.title
  setMeta('description', meta.description)
  setCanonical(`${SITE}${meta.path === '/' ? '/' : meta.path}`)
}
