<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfModal } from 'xfzh-ui-vue'

const outer = ref(false)
const inner = ref(false)
</script>

<template>
  <xf-button type="primary" @click="outer = true">打开外层</xf-button>
  <xf-modal v-model="outer" title="外层" :width="560">
    外层仍然留在后面。内层会叠在更高的层级上，Esc 只关闭当前这一层。
    <div style="margin-top: 16px">
      <xf-button type="primary" @click="inner = true">打开内层</xf-button>
    </div>
  </xf-modal>
  <xf-modal v-model="inner" title="内层" :width="420" footer>
    这是叠在上面的第二层。
  </xf-modal>
</template>
