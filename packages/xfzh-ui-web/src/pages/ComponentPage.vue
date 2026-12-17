<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { findComponent, neighbors } from '../catalog'
import { relatedItems } from '../relations'
import { demos, notes } from '../demos'
import { demoDescriptions } from '../demo-desc'
import { componentUsage } from '../usage'
import { apis } from '../apis'
import DemoBlock from '../components/DemoBlock.vue'
import ApiTable from '../components/ApiTable.vue'

const route = useRoute()
const item = computed(() => findComponent(String(route.params.name)))
const currentDemos = computed(() => (item.value ? demos[item.value.name] ?? [] : []))
const demoDesc = (title: string) => (item.value ? demoDescriptions[`${item.value.name}/${title}`] : undefined)
const currentNotes = computed(() => (item.value ? notes[item.value.name] : undefined))
const currentUsage = computed(() => (item.value ? componentUsage[item.value.name] ?? [] : []))
const currentApis = computed(() => (item.value ? apis[item.value.name] ?? [] : []))
const related = computed(() => (item.value ? relatedItems(item.value.name) : []))
const around = computed(() => (item.value ? neighbors(item.value.name) : { prev: undefined, next: undefined }))
</script>

<template>
  <article v-if="item" class="doc-prose">
    <p class="doc-kicker">{{ item.group }} · {{ item.title }}</p>
    <h1>{{ item.titleZh }}</h1>
    <p class="doc-lead">{{ item.description }}</p>

    <p v-if="related.length" class="doc-related">
      本组件可与
      <template v-for="(peer, index) in related" :key="peer.name">
        <router-link class="doc-related__link" :to="`/components/${peer.name}`">{{ peer.titleZh }}组件</router-link>
        <template v-if="index < related.length - 2">、</template>
        <template v-else-if="index === related.length - 2"> 与 </template>
      </template>
      搭配使用，点击可查看对应文档。
    </p>

    <section v-if="currentUsage.length" class="doc-usage">
      <h2>何时使用</h2>
      <ul>
        <li v-for="line in currentUsage" :key="line">{{ line }}</li>
      </ul>
    </section>

    <DemoBlock
      v-for="demo in currentDemos"
      :key="demo.title"
      :title="demo.title"
      :source="demo.source"
      :desc="demoDesc(demo.title)"
    >
      <component :is="demo.component" />
    </DemoBlock>

    <template v-if="currentNotes">
      <h2>注意点</h2>
      <component :is="currentNotes" />
    </template>

    <ApiTable v-if="currentApis.length" :sections="currentApis" />

    <nav class="doc-pager">
      <router-link v-if="around.prev" class="doc-pager__link is-prev" :to="`/components/${around.prev.name}`">
        <small>上一篇</small>
        <span>{{ around.prev.titleZh }}</span>
      </router-link>
      <span v-else />
      <router-link v-if="around.next" class="doc-pager__link is-next" :to="`/components/${around.next.name}`">
        <small>下一篇</small>
        <span>{{ around.next.titleZh }}</span>
      </router-link>
    </nav>
  </article>
  <article v-else class="doc-prose">
    <h1>未找到组件</h1>
    <p>文档中暂无该组件，请从左侧目录选择。</p>
  </article>
</template>
