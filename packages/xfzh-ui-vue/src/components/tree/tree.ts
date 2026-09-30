import type { InjectionKey } from 'vue'

export type XfTreeNodeKey = string | number

export interface XfTreeNodeData {
  /** 唯一标识 */
  key: XfTreeNodeKey
  /** 节点文字 */
  label: string
  /** 禁用节点：不可选中，展开仍可用 */
  disabled?: boolean
  children?: XfTreeNodeData[]
}

export interface XfTreeNodeOption extends XfTreeNodeData {
  /** 层级，根节点为 0 */
  depth: number
}

export interface XfTreeInject {
  expanded: () => Set<XfTreeNodeKey>
  toggle: (node: XfTreeNodeData) => void
  selectedKey: () => XfTreeNodeKey | undefined
  select: (node: XfTreeNodeData) => void
  selectable: () => boolean
}

export const TREE_KEY: InjectionKey<XfTreeInject> = Symbol('XfTree')

export interface XfTreeProps {
  data: XfTreeNodeData[]
  /** 默认展开全部节点 */
  defaultExpandAll?: boolean
  /** 默认展开的节点 key */
  defaultExpandedKeys?: XfTreeNodeKey[]
  /** 节点可选中，支持 v-model:selectedKey */
  selectable?: boolean
  /** 当前选中节点的 key */
  selectedKey?: XfTreeNodeKey
}

/** 收集一棵子树里全部节点的 key（不含自身） */
export function collectChildKeys(node: XfTreeNodeData): XfTreeNodeKey[] {
  if (!node.children?.length) return []
  const keys: XfTreeNodeKey[] = []
  for (const child of node.children) {
    keys.push(child.key, ...collectChildKeys(child))
  }
  return keys
}
