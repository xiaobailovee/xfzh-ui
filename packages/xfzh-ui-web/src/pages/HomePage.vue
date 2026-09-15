<script setup lang="ts">
import { useRouter } from 'vue-router'
import { XfButton, XfSpace } from 'xfzh-ui-vue'
import { progress } from '../catalog'

const router = useRouter()
const stats = progress()
</script>

<template>
  <div class="doc-home">
    <p class="doc-kicker">xfzh-ui</p>
    <h1>溪浮札痕 UI</h1>
    <p class="doc-lead">
      基于 Vue 3 的组件库。设计 token 与框架解耦，可在后续 React 实现中复用。
    </p>
    <xf-space>
      <xf-button type="primary" size="lg" @click="router.push('/guide/install')">开始使用</xf-button>
      <xf-button size="lg" @click="router.push('/components/button')">浏览组件</xf-button>
    </xf-space>
    <ul class="doc-home__facts">
      <li>
        <strong>{{ stats.done }}</strong>
        <span>已完成组件</span>
      </li>
      <li>
        <strong>{{ stats.total }}</strong>
        <span>完整目录</span>
      </li>
      <li>
        <strong>亮 / 暗</strong>
        <span>双主题</span>
      </li>
    </ul>
    <section class="doc-home__principles">
      <article>
        <h2>Vue 3</h2>
        <p>组件以 TypeScript 编写，支持完整引入与按需引入。</p>
      </article>
      <article>
        <h2>CSS 变量</h2>
        <p>颜色、圆角、间距、阴影均通过 token 配置，覆盖变量即可定制主题。</p>
      </article>
      <article>
        <h2>亮暗主题</h2>
        <p>内置 light / dark / system，由 <code>ConfigProvider</code> 或 <code>data-theme</code> 切换。</p>
      </article>
    </section>
  </div>
</template>
