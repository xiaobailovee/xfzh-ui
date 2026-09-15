<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { findComponent } from '../catalog'
import { demos } from '../demos'
import { apis } from '../apis'
import DemoBlock from '../components/DemoBlock.vue'
import ApiTable from '../components/ApiTable.vue'
import StatusBadge from '../components/StatusBadge.vue'

const route = useRoute()
const item = computed(() => findComponent(String(route.params.name)))
const currentDemos = computed(() => (item.value ? demos[item.value.name] ?? [] : []))
const currentApis = computed(() => (item.value ? apis[item.value.name] ?? [] : []))
</script>

<template>
  <article v-if="item" class="doc-prose">
    <p class="doc-kicker">{{ item.group }} · {{ item.title }}</p>
    <h1>
      {{ item.titleZh }}
      <StatusBadge :status="item.status" />
    </h1>
    <p class="doc-lead">{{ item.description }}</p>

    <template v-if="item.status === 'done' && currentDemos.length">
      <DemoBlock v-for="demo in currentDemos" :key="demo.title" :title="demo.title" :source="demo.source">
        <component :is="demo.component" />
      </DemoBlock>
      <ApiTable v-if="currentApis.length" :sections="currentApis" />
    </template>

    <div v-else class="doc-empty">
      <p>这一页还在规划里。侧栏会一直留着它，避免目录说有、打开却是 404。</p>
      <p>标签名预定为 <code>&lt;xf-{{ item.name }}&gt;</code>，组件名 <code>Xf{{ item.title }}</code>。</p>
    </div>
  </article>
  <article v-else class="doc-prose">
    <h1>未找到组件</h1>
    <p>目录里没有这一项。</p>
  </article>
</template>
