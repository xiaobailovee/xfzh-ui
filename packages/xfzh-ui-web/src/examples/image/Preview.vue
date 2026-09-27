<script setup lang="ts">
import { XfImage, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space :size="16" align="end">
    <div style="text-align: center">
      <xf-image
        src="/images/background.png"
        :preview-list="['/images/background.png', '/images/avatar.jpg']"
        :width="240"
        :height="140"
        alt="店铺"
      />
      <div style="margin-top: 8px">可切换预览</div>
    </div>
    <div style="text-align: center">
      <xf-image src="/images/avatar.jpg" :preview="false" :width="140" :height="140" alt="头像" />
      <div style="margin-top: 8px">关闭预览</div>
    </div>
  </xf-space>
</template>
