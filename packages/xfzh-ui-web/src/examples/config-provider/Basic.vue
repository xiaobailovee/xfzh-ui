<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfConfigProvider, XfSpace } from 'xfzh-ui-vue'

const size = ref<'sm' | 'md' | 'lg'>('md')
</script>

<template>
  <xf-config-provider :size="size">
    <xf-space direction="vertical">
      <xf-space>
        <xf-button size="sm" :type="size === 'sm' ? 'primary' : 'default'" @click="size = 'sm'">
          sm
        </xf-button>
        <xf-button size="md" :type="size === 'md' ? 'primary' : 'default'" @click="size = 'md'">
          md
        </xf-button>
        <xf-button size="lg" :type="size === 'lg' ? 'primary' : 'default'" @click="size = 'lg'">
          lg
        </xf-button>
      </xf-space>
      <xf-space>
        <xf-button>跟随全局尺寸</xf-button>
        <xf-button type="primary">溪蓝</xf-button>
      </xf-space>
    </xf-space>
  </xf-config-provider>
</template>
