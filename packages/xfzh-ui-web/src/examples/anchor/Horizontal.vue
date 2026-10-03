<script setup lang="ts">
import { XfAnchor } from 'xfzh-ui-vue'
</script>

<template>
  <div>
    <xf-anchor
      direction="horizontal"
      target=".doc-anchor-wide"
      :items="[
        { href: '#h-one', title: '概览' },
        { href: '#h-two', title: '能力' },
        { href: '#h-three', title: '注意' },
      ]"
    />
    <div class="doc-anchor-wide">
      <section id="h-one">
        <h4>概览</h4>
        <p>横向锚点适合章节较少的短页。</p>
      </section>
      <section id="h-two">
        <h4>能力</h4>
        <p>点击或滚动都会更新当前项。</p>
      </section>
      <section id="h-three">
        <h4>注意</h4>
        <p>横向模式下不再展开子级。</p>
      </section>
    </div>
  </div>
</template>
