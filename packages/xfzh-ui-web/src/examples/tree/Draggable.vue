<script setup lang="ts">
import { ref } from 'vue'
import { XfTree } from '@xfzh/ui'
import type { XfTreeDropPosition, XfTreeNodeData } from '@xfzh/ui'

const data = ref<XfTreeNodeData[]>([
  { key: 'a', label: '第一章' },
  { key: 'b', label: '第二章' },
  { key: 'c', label: '第三章' },
  {
    key: 'd',
    label: '附录',
    children: [
      { key: 'd1', label: '术语表' },
      { key: 'd2', label: '参考书目' },
    ],
  },
])

const lastDrop = ref('')

/** Plain deep copy — the tree data is reactive, and proxies are not cloneable. */
function cloneNodes(nodes: XfTreeNodeData[]): XfTreeNodeData[] {
  return nodes.map((node) => ({
    ...node,
    children: node.children ? cloneNodes(node.children) : undefined,
  }))
}

/** Move the dragged node next to (or inside) the target without mutating in place. */
function move(
  nodes: XfTreeNodeData[],
  dragKey: string,
  dropKey: string,
  position: XfTreeDropPosition,
): XfTreeNodeData[] {
  const clone = cloneNodes(nodes)
  let dragged: XfTreeNodeData | undefined

  const remove = (list: XfTreeNodeData[]): XfTreeNodeData[] =>
    list.filter((node) => {
      if (node.key === dragKey) {
        dragged = node
        return false
      }
      if (node.children) node.children = remove(node.children)
      return true
    })

  const cleaned = remove(clone)
  if (!dragged) return nodes

  const insert = (list: XfTreeNodeData[]): boolean => {
    for (let i = 0; i < list.length; i++) {
      const node = list[i]
      if (node.key === dropKey) {
        if (position === 'inside') {
          node.children = [...(node.children ?? []), dragged!]
        } else {
          list.splice(position === 'before' ? i : i + 1, 0, dragged!)
        }
        return true
      }
      if (node.children && insert(node.children)) return true
    }
    return false
  }
  insert(cleaned)
  return cleaned
}

function onDrop(info: {
  dragKey: string | number
  dropKey: string | number
  position: XfTreeDropPosition
}) {
  lastDrop.value = `${info.dragKey} → ${info.dropKey}（${info.position}）`
  data.value = move(data.value, String(info.dragKey), String(info.dropKey), info.position)
}
</script>

<template>
  <xf-space direction="vertical" :size="12" style="width: 100%">
    <xf-tree :data="data" draggable default-expand-all @drop="onDrop" />
    <p style="margin: 0; font-size: 13px; color: var(--xf-color-text-secondary)">
      拖动节点到另一节点的上缘、下缘或中部，分别表示前置、后置与放入内部。
      {{ lastDrop ? '最近一次：' + lastDrop : '' }}
    </p>
  </xf-space>
</template>
