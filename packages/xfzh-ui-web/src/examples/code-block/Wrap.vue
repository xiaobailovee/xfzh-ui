<script setup lang="ts">
import { XfCodeBlock } from '@xfzh/ui'

const longLine = `{ "theme": "light", "pageSize": 20, "locale": "zh-CN", "showFooter": true, "menus": ["home", "docs", "components", "playground", "changelog"], "searchable": true }`
</script>

<template>
  <xf-code-block :code="longLine" language="json" :wrap="true" :show-line-numbers="false" :max-height="120" />
</template>
