<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { formatCountdown, toTimestamp, type XfCountdownProps } from './statistic'

defineOptions({ name: 'XfCountdown' })

const props = withDefaults(defineProps<XfCountdownProps>(), {
  format: 'HH:mm:ss',
})

const emit = defineEmits<{
  finish: []
  change: [remain: number]
}>()

const ns = useNamespace('statistic')
const remain = ref(0)
let timer = 0
let finished = false

function deadline() {
  return toTimestamp(props.value)
}

function sync() {
  const target = deadline()
  if (!Number.isFinite(target)) {
    remain.value = 0
    return
  }
  const next = Math.max(0, target - Date.now())
  remain.value = next
  emit('change', next)
  if (next <= 0 && !finished) {
    finished = true
    emit('finish')
  }
}

function loop() {
  sync()
  if (remain.value > 0) timer = window.setTimeout(loop, 250)
}

function start() {
  window.clearTimeout(timer)
  finished = false
  loop()
}

onMounted(start)
watch(
  () => [props.value, props.format],
  () => start(),
)
onBeforeUnmount(() => window.clearTimeout(timer))

const text = computed(() => formatCountdown(remain.value, props.format))
</script>

<template>
  <div :class="[ns.b(), ns.m('countdown')]">
    <div v-if="title || $slots.title" :class="ns.e('head')">
      <slot name="title">{{ title }}</slot>
    </div>
    <div :class="ns.e('content')">
      <span v-if="prefix || $slots.prefix" :class="ns.e('prefix')">
        <slot name="prefix">{{ prefix }}</slot>
      </span>
      <span :class="ns.e('value')" :style="valueStyle">{{ text }}</span>
      <span v-if="suffix || $slots.suffix" :class="ns.e('suffix')">
        <slot name="suffix">{{ suffix }}</slot>
      </span>
    </div>
  </div>
</template>
