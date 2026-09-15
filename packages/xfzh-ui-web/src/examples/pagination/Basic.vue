<script setup lang="ts">
import { ref } from 'vue'
import { XfPagination } from 'xfzh-ui-vue'

const current = ref(1)
const pageSize = ref(10)
</script>

<template>
  <xf-pagination v-model:current="current" v-model:page-size="pageSize" :total="95" />
</template>
