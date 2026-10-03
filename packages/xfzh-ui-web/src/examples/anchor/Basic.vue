<script setup lang="ts">
import { XfAnchor } from 'xfzh-ui-vue'
</script>

<template>
  <div class="doc-anchor-stage">
    <xf-anchor
      class="doc-anchor-nav"
      target=".doc-anchor-scroll"
      :offset="8"
      :items="[
        { href: '#anchor-intro', title: '介绍' },
        { href: '#anchor-install', title: '安装' },
        { href: '#anchor-usage', title: '使用', children: [{ href: '#anchor-api', title: 'API' }] },
      ]"
    />
    <div class="doc-anchor-scroll">
      <section id="anchor-intro">
        <h4>介绍</h4>
        <p v-for="n in 6" :key="`i-${n}`">介绍段落 {{ n }}。滚动右侧内容，左侧锚点会同步高亮。</p>
      </section>
      <section id="anchor-install">
        <h4>安装</h4>
        <p v-for="n in 6" :key="`s-${n}`">安装段落 {{ n }}。</p>
      </section>
      <section id="anchor-usage">
        <h4>使用</h4>
        <p v-for="n in 4" :key="`u-${n}`">使用段落 {{ n }}。</p>
      </section>
      <section id="anchor-api">
        <h4>API</h4>
        <p v-for="n in 6" :key="`a-${n}`">API 段落 {{ n }}。</p>
      </section>
    </div>
  </div>
</template>
