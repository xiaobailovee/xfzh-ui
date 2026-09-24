<script setup lang="ts">
import { ref } from 'vue'
import { XfMentions, XfSpace } from 'xfzh-ui-vue'
const text = ref('')
const topic = ref('')
const people = [
  { value: 'xf', label: '溪浮' },
  { value: 'note', label: '札记' },
]
</script>
<template>
  <xf-space direction="vertical">
    <xf-mentions v-model="text" :options="people" placeholder="输入 @ 提及" />
    <xf-mentions v-model="topic" :prefix="['@', '#']" :options="[{ value: '发布', label: '发布' }, { value: '设计', label: '设计' }]" placeholder="也可以用 #" />
    <xf-mentions model-value="@xf" disabled :options="people" />
  </xf-space>
</template>
