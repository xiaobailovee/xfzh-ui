<script setup lang="ts">
import { useRouter } from 'vue-router'
import { XfButton, XfSpace } from 'xfzh-ui-vue'
import { progress } from '../catalog'

const router = useRouter()
const stats = progress()
</script>

<template>
  <div class="doc-home">
    <p class="doc-kicker">xfzh · 溪蓝 × 宣纸</p>
    <h1>溪浮札痕 UI</h1>
    <p class="doc-lead">
      溪是水色，墨是字色，札是纸面。这是一套给 Vue 3 用的组件库，token 与框架解开，以后 React 也能喝同一碗墨。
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
        <span>第一期双主题</span>
      </li>
    </ul>
    <section class="doc-home__principles">
      <article>
        <h2>溪蓝</h2>
        <p>主色 #2E8BA8。清澈溪水映着天，不是博客的 sky，也不是闷青的墨。</p>
      </article>
      <article>
        <h2>宣纸</h2>
        <p>页面底 #F8F7F4，卡片纯白。阴影贴着纸面走，圆角克制，动效只做 200ms 的收束。</p>
      </article>
      <article>
        <h2>朱砂</h2>
        <p>朱红只出现在危险上。印章可以醒目，但不能当默认按钮。</p>
      </article>
    </section>
  </div>
</template>
