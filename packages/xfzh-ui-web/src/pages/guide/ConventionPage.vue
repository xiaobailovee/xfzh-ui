<script setup lang="ts">
import LocaleBasic from '../../examples/locale/Basic.vue'
</script>

<template>
  <article class="doc-prose">
    <h1>国际化</h1>
    <p>
      组件内置中文与英文文案，默认使用中文。通过
      <code>ConfigProvider</code>
      的
      <code>locale</code>
      切换语言。语言包不是独立组件。
    </p>
    <h2>切换语言</h2>
    <p>
      <code>locale</code>
      可传入
      <code>zhCN</code>、<code>en</code>
      ，或
      <code>'zh-CN'</code>、<code>'en'</code>。未设置时使用中文。
    </p>
    <div class="doc-guide-demo">
      <LocaleBasic />
    </div>
    <h2>覆盖文案</h2>
    <p>如需调整个别文案，可在语言包对象上覆盖对应字段后再传入 <code>locale</code>。</p>
  </article>
</template>
