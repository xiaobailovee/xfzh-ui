<script setup lang="ts">
import { ref } from 'vue'
import { XfRadioGroup } from 'xfzh-ui-vue'
const value = ref('open')
</script>
<template>
  <xf-radio-group v-model="value" disabled direction="vertical" :options="[{ label: '公开', value: 'open' }, { label: '私密', value: 'private' }]" />
</template>
