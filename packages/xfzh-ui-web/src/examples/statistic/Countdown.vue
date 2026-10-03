<script setup lang="ts">
import { XfCountdown } from 'xfzh-ui-vue'

const deadline = Date.now() + 1000 * 60 * 60 * 26
</script>

<template>
  <xf-flex :gap="48">
    <xf-countdown title="距活动开始" :value="deadline" />
    <xf-countdown title="含天数" :value="deadline" format="DD 天 HH:mm:ss" />
  </xf-flex>
</template>
