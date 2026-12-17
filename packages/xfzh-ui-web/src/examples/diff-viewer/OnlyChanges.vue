<script setup lang="ts">
import { XfDiffViewer } from '@xfzh/ui'

const oldText = 'alpha\nbeta\ngamma\ndelta'
const newText = 'alpha\nBETA\ngamma\ndelta\nepsilon'
</script>

<template>
  <xf-diff-viewer :old-text="oldText" :new-text="newText" :labels="['变更前', '变更后']" only-changes :inline-diff="true" />
</template>
