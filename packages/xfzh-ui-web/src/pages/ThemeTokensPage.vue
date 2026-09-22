<script setup lang="ts">
import { tokens } from 'xfzh-theme'
import { useDocTheme } from '../theme'

const { resolved } = useDocTheme()
const shared = tokens.shared
</script>

<template>
  <article class="doc-prose">
    <h1>设计变量</h1>
    <p>当前主题：<strong>{{ resolved }}</strong>。切换右上角主题后，色板同步更新。</p>

    <h2>颜色</h2>
    <div class="doc-swatches">
      <div class="doc-swatch">
        <i style="background: var(--xf-color-primary)" />
        <span>primary 溪蓝</span>
      </div>
      <div class="doc-swatch">
        <i style="background: var(--xf-color-bg)" />
        <span>bg 宣纸 / 松烟</span>
      </div>
      <div class="doc-swatch">
        <i style="background: var(--xf-color-text)" />
        <span>text</span>
      </div>
      <div class="doc-swatch">
        <i style="background: var(--xf-color-accent)" />
        <span>accent 札木</span>
      </div>
      <div class="doc-swatch">
        <i style="background: var(--xf-color-success)" />
        <span>success 浮萍</span>
      </div>
      <div class="doc-swatch">
        <i style="background: var(--xf-color-warning)" />
        <span>warning 萱草</span>
      </div>
      <div class="doc-swatch">
        <i style="background: var(--xf-color-danger)" />
        <span>danger 朱砂</span>
      </div>
      <div class="doc-swatch">
        <i style="background: var(--xf-color-info)" />
        <span>info 花青</span>
      </div>
      <div class="doc-swatch">
        <i style="background: var(--xf-color-border)" />
        <span>border</span>
      </div>
    </div>

    <h2>圆角</h2>
    <p v-for="(value, key) in shared.radius" :key="key">
      <code>--xf-radius-{{ key }}</code> · {{ value }}
    </p>

    <h2>间距</h2>
    <p v-for="(value, key) in shared.space" :key="key">
      <code>--xf-space-{{ key }}</code> · {{ value }}
    </p>

    <h2>断点</h2>
    <p v-for="(value, key) in shared.screen" :key="key">
      <code>--xf-screen-{{ key }}</code> · {{ value }}
    </p>

    <h2>动效</h2>
    <p>duration {{ shared.duration.normal }} · easing {{ shared.easing }}</p>
  </article>
</template>
