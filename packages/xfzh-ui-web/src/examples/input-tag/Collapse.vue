<script setup lang="ts">
import { ref } from 'vue'
import { XfInputTag } from 'xfzh-ui-vue'

const value = ref(['杭州', '余杭', '西湖', '滨江', '萧山'])
</script>

<template>
  <xf-input-tag v-model="value" collapse-tags :collapse-count="2" />
</template>
