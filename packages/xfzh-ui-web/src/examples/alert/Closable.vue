<script setup lang="ts">
import { ref } from 'vue'
import { XfAlert, XfButton } from 'xfzh-ui-vue'

const seed = ref(0)

function restore() {
  seed.value += 1
}
</script>

<template>
  <div class="doc-demo-play">
    <xf-alert :key="seed" type="info" title="可关闭提示" closable>
      点击关闭后可通过下方按钮重新显示。
    </xf-alert>
    <xf-button size="sm" @click="restore">重新显示</xf-button>
  </div>
</template>
