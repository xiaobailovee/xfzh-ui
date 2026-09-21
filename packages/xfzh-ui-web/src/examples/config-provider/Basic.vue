<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfConfigProvider, XfPagination, XfSpace, XfSwitch } from 'xfzh-ui-vue'

const size = ref<'sm' | 'md' | 'lg'>('md')
const on = ref(true)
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
      <xf-space align="center" wrap>
        <xf-button>默认按钮</xf-button>
        <xf-button type="primary">主要按钮</xf-button>
        <xf-switch v-model="on" />
      </xf-space>
      <xf-pagination :total="42" />
    </xf-space>
  </xf-config-provider>
</template>
