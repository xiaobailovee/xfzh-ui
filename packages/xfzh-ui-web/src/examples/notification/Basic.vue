<script setup lang="ts">
import { XfButton, XfSpace, notification } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space>
    <xf-button type="primary" @click="notification.success({ title: '已保存', content: '文档已同步到云端' })">
      成功
    </xf-button>
    <xf-button @click="notification.info({ title: '新版本', content: '刷新页面即可更新' })">
      信息
    </xf-button>
    <xf-button type="warning" @click="notification.warning({ title: '存储空间不足', content: '请清理后再上传' })">
      警告
    </xf-button>
    <xf-button type="danger" @click="notification.danger({ title: '同步失败', content: '网络连接已中断' })">
      错误
    </xf-button>
    <xf-button @click="notification.open('不带标题时只显示正文，图标按类型着色')">
      仅正文
    </xf-button>
  </xf-space>
</template>
