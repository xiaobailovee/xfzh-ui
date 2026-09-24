<script setup lang="ts">
import { ref } from 'vue'
import { XfUpload } from 'xfzh-ui-vue'
const files = ref([])
</script>
<template><xf-upload v-model="files" list-type="picture" accept="image/*" /></template>
