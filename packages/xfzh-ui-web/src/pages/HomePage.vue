<script setup lang="ts">
import { useRouter } from 'vue-router'
import { XfButton, XfSpace } from '@xfzh/ui'
import { catalog } from '../catalog'

const router = useRouter()
const componentCount = catalog.length
</script>

<template>
  <div class="doc-home">
    <p class="doc-kicker">@xfzh/ui</p>
    <h1>溪浮札痕 UI</h1>
    <p class="doc-lead">
      一套基于 Vue 3 与 TypeScript 的桌面端组件库，提供 77 个开箱即用的组件与完整的设计变量体系。
    </p>
    <xf-space>
      <xf-button type="primary" size="lg" @click="router.push('/guide/install')">开始使用</xf-button>
      <xf-button size="lg" @click="router.push('/components/button')">浏览组件</xf-button>
    </xf-space>
    <ul class="doc-home__facts">
      <li>
        <strong>{{ componentCount }}</strong>
        <span>组件</span>
      </li>
      <li>
        <strong>亮 / 暗</strong>
        <span>双主题</span>
      </li>
      <li>
        <strong>zh / en</strong>
        <span>语言包</span>
      </li>
    </ul>
    <section class="doc-home__principles">
      <article>
        <h2>TypeScript</h2>
        <p>全部组件以 TypeScript 编写并附带类型声明，支持完整引入与按需引入。</p>
      </article>
      <article>
        <h2>设计变量</h2>
        <p>颜色、圆角、间距与阴影均以 CSS 变量定义，覆盖变量即可完成主题定制。</p>
      </article>
      <article>
        <h2>明暗主题</h2>
        <p>内置 light、dark 与 system 三种模式，可通过 ThemeToggle 或 data-theme 切换。</p>
      </article>
    </section>
  </div>
</template>
