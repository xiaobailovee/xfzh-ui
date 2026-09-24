<script setup lang="ts">
import { ref } from 'vue'
import { XfUpload } from 'xfzh-ui-vue'
const files = ref([])
</script>
<template><xf-upload v-model="files" drag :limit="3" /></template>
