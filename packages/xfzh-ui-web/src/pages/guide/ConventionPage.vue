<script setup lang="ts">
import LocaleBasic from '../../examples/locale/Basic.vue'
</script>

<template>
  <article class="doc-prose">
    <h1>国际化</h1>
    <p>
      组件的内置文案提供中文与英文两种语言，默认使用中文。通过
      <code>ConfigProvider</code>
      的
      <code>locale</code>
      属性切换。语言包以对象形式导出，不是独立组件。
    </p>
    <h2>切换语言</h2>
    <p>
      <code>locale</code>
      可传入
      <code>zhCN</code>、<code>en</code>
      ，或
      <code>'zh-CN'</code>、<code>'en'</code>。未指定时使用中文。
    </p>
    <div class="doc-guide-demo">
      <LocaleBasic />
    </div>
    <h2>覆盖文案</h2>
    <p>如需调整个别文案，可在语言包对象上覆盖对应字段后再传入 <code>locale</code>。</p>
  </article>
</template>
