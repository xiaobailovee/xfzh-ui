<script setup lang="ts">
import { useNamespace } from '../../composables/useNamespace'

defineOptions({ name: 'XfMenuDivider' })

const ns = useNamespace('menu')
</script>

<template>
  <div :class="ns.e('divider')" role="separator" />
</template>
