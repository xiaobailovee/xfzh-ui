<script setup lang="ts">
import { ref } from 'vue'
import { XfQrcode, XfSegmented } from 'xfzh-ui-vue'

const status = ref<'active' | 'expired' | 'loading' | 'scanned'>('expired')
</script>

<template>
  <xf-space direction="vertical" :size="16">
    <xf-segmented
      v-model="status"
      :options="[
        { value: 'active', label: '正常' },
        { value: 'expired', label: '过期' },
        { value: 'loading', label: '加载' },
        { value: 'scanned', label: '已扫' },
      ]"
    />
    <xf-qrcode value="login-token" :status="status" @refresh="status = 'active'" />
  </xf-space>
</template>
