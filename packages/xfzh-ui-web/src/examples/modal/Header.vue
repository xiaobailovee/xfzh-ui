<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfModal, XfSpace } from 'xfzh-ui-vue'

const rich = ref(false)
const plain = ref(false)
const quiet = ref(false)
</script>

<template>
  <div class="doc-demo-play">
    <xf-space wrap>
      <xf-button size="sm" @click="rich = true">图标与副标题</xf-button>
      <xf-button size="sm" @click="plain = true">无标题栏</xf-button>
      <xf-button size="sm" @click="quiet = true">无分隔线</xf-button>
    </xf-space>
    <xf-modal v-model="rich" title="编辑札记" subtitle="上次保存于今天 09:20" icon="info">
      <template #extra>
        <span class="doc-demo-field">草稿</span>
      </template>
      标题栏可以放图标、副标题，以及右侧的补充信息。
    </xf-modal>
    <xf-modal v-model="plain" :header="false" footer>
      不显示标题栏时，关闭按钮浮在内容右上角。
    </xf-modal>
    <xf-modal v-model="quiet" title="无分隔线" :bordered="false" footer>
      标题栏和底部不再用线条隔开。
    </xf-modal>
  </div>
</template>
