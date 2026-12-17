<script setup lang="ts">
import { ref } from 'vue'
import { XfJsonViewer } from '@xfzh/ui'

const source = ref('{"code":0,"message":"ok","data":{"list":[1,2,3]}}')
</script>

<template>
  <xf-json-viewer :data="source" root-name="响应" :max-string-length="10" />
</template>
