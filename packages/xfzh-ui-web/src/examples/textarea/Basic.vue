<script setup lang="ts">
import { ref } from 'vue'
import { XfTextarea } from 'xfzh-ui-vue'
const value = ref('把需要说明的内容写在这里。')
</script>
<template><xf-textarea v-model="value" /></template>
