<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfPopconfirm } from 'xfzh-ui-vue'

const result = ref('')
</script>

<template>
  <xf-space direction="vertical" :size="16">
    <xf-space :size="16">
      <xf-popconfirm title="要删除这条会话吗" @confirm="result = '已删除'" @cancel="result = '已取消'">
        <xf-button type="danger" plain>删除会话</xf-button>
      </xf-popconfirm>
      <xf-popconfirm title="确认发布这篇内容吗" confirm-type="primary" confirm-text="发布" cancel-text="存草稿" placement="bottom">
        <xf-button type="primary">发布内容</xf-button>
      </xf-popconfirm>
    </xf-space>
    <span v-if="result" style="font-size: var(--xf-font-size-s); color: var(--xf-color-text-secondary)">{{ result }}</span>
  </xf-space>
</template>
