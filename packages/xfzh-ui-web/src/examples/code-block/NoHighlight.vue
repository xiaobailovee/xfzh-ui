<script setup lang="ts">
import { XfCodeBlock } from '@xfzh/ui'
const text = `$ pnpm add @xfzh/ui
$ pnpm build`
</script>

<template>
  <xf-code-block :code="text" language="bash" title="终端" :highlight="false" />
</template>
