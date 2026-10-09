<script setup lang="ts">
import { ref } from 'vue'
import { XfInputTag } from 'xfzh-ui-vue'

const value = ref(['溪蓝', '札痕'])
</script>

<template>
  <xf-input-tag v-model="value" placeholder="输入后回车添加" />
</template>
