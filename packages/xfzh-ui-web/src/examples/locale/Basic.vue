<script setup lang="ts">
import { ref } from 'vue'
import { XfConfigProvider, XfEmpty, XfPagination, XfSegmented, XfSpace } from 'xfzh-ui-vue'

const locale = ref<'zh-CN' | 'en'>('zh-CN')
</script>

<template>
  <xf-space direction="vertical" :size="16" style="width: 100%">
    <xf-segmented v-model="locale" :options="[{ value: 'zh-CN', label: '中文' }, { value: 'en', label: 'English' }]" />
    <xf-config-provider :locale="locale">
      <xf-space direction="vertical" :size="16" style="width: 100%">
        <xf-empty />
        <xf-pagination :total="86" show-quick-jumper />
      </xf-space>
    </xf-config-provider>
  </xf-space>
</template>
