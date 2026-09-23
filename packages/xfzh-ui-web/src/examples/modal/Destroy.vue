<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfModal, XfSpace } from 'xfzh-ui-vue'

const kept = ref(false)
const destroyed = ref(false)
</script>

<template>
  <div class="doc-demo-play">
    <xf-space>
      <xf-button size="sm" @click="kept = true">关闭后保留</xf-button>
      <xf-button size="sm" @click="destroyed = true">关闭后销毁</xf-button>
    </xf-space>
    <xf-modal v-model="kept" title="保留内容" footer>
      <input class="doc-modal-input" placeholder="输入文字后关闭，再次打开仍在" />
    </xf-modal>
    <xf-modal v-model="destroyed" title="销毁内容" destroy-on-close footer>
      <input class="doc-modal-input" placeholder="输入文字后关闭，再次打开已清空" />
    </xf-modal>
  </div>
</template>
