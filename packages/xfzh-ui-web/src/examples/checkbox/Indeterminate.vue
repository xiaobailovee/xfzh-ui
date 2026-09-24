<script setup lang="ts">
import { computed, ref } from 'vue'
import { XfCheckbox, XfCheckboxGroup } from 'xfzh-ui-vue'
const options = [
  { label: '标题', value: 'title' },
  { label: '正文', value: 'body' },
  { label: '附录', value: 'extra' },
]
const picked = ref(['title'])
const all = computed(() => picked.value.length === options.length)
const half = computed(() => picked.value.length > 0 && !all.value)
function toggle(on: boolean) {
  picked.value = on ? options.map((item) => item.value) : []
}
</script>
<template>
  <div>
    <xf-checkbox :model-value="all" :indeterminate="half" @update:model-value="toggle">全选</xf-checkbox>
    <xf-checkbox-group v-model="picked" :options="options" direction="vertical" style="margin-top: 8px" />
  </div>
</template>
