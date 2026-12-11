import type { InjectionKey } from 'vue'

export type XfTreeNodeKey = string | number

export interface XfTreeNodeData {
  /** 唯一标识 */
  key: XfTreeNodeKey
  /** 节点文字 */
  label: string
  /** 禁用节点：不可选中、不可勾选，展开仍可用 */
  disabled?: boolean
  /** 不可勾选的节点，可覆盖父级的 loading 与可勾选状态 */
  disableCheckbox?: boolean
  /** 节点前置图标名，showIcon 为 true 时显示；isLeaf 也会影响展开箭头 */
  icon?: string
  /** 是否叶子节点。未提供 children 时据此决定是否显示展开箭头 */
  isLeaf?: boolean
  children?: XfTreeNodeData[]
}

export interface XfTreeNodeOption extends XfTreeNodeData {
  /** 层级，根节点为 0 */
  depth: number
  /** 父节点 key */
  parentKey?: XfTreeNodeKey
}

/** 拖拽落点：目标节点的前半段、后半段，或内部 */
export type XfTreeDropPosition = 'before' | 'after' | 'inside'

export interface XfTreeDropInfo {
  /** 被拖拽的节点 key */
  dragKey: XfTreeNodeKey
  /** 拖拽经过的节点 key */
  dropKey: XfTreeNodeKey
  position: XfTreeDropPosition
  /** 是否拖到了自身的后代上，这种情况必须拒绝 */
  invalid: boolean
}

/** 展开箭头的位置，决定节点是否整行可点 */
export interface XfTreeInject {
  expanded: () => Set<XfTreeNodeKey>
  toggle: (node: XfTreeNodeData) => void | Promise<void>
  selectedKeys: () => XfTreeNodeKey[]
  select: (node: XfTreeNodeData, event?: Event) => void
  selectable: () => boolean
  multiple: () => boolean
  checkable: () => boolean
  checkStrictly: () => boolean
  checkedKeys: () => Set<XfTreeNodeKey>
  halfCheckedKeys: () => Set<XfTreeNodeKey>
  check: (node: XfTreeNodeData, checked: boolean) => void
  showLine: () => boolean
  showIcon: () => boolean
  draggable: () => boolean
  dragState: () => {
    dragKey?: XfTreeNodeKey
    overKey?: XfTreeNodeKey
    position?: XfTreeDropPosition
  } | null
  onDragStart: (node: XfTreeNodeData, event: DragEvent) => void
  onDragOver: (node: XfTreeNodeData, event: DragEvent) => void
  onDragLeave: () => void
  onDrop: (node: XfTreeNodeData, event: DragEvent) => void
  onDragEnd: () => void
  loading: () => Set<XfTreeNodeKey>
  isFiltering: () => boolean
  matchesFilter: (node: XfTreeNodeData) => boolean
}

export const TREE_KEY: InjectionKey<XfTreeInject> = Symbol('XfTree')

export interface XfTreeProps {
  data: XfTreeNodeData[]
  /** 默认展开全部节点 */
  defaultExpandAll?: boolean
  /** 默认展开的节点 key（非受控） */
  defaultExpandedKeys?: XfTreeNodeKey[]
  /** 受控展开的节点 key，提供后展开状态完全由外部驱动 */
  expandedKeys?: XfTreeNodeKey[]
  /** 节点可选中 */
  selectable?: boolean
  /** 允许选中多个节点 */
  multiple?: boolean
  /** 当前选中节点的 key，仅单选时可用；支持 v-model:selectedKey */
  selectedKey?: XfTreeNodeKey
  /** 默认选中（非受控），单选传数组的第一项，与 selectedKeys 共用 */
  defaultSelectedKeys?: XfTreeNodeKey[]
  /** 选中节点的 key 列表；支持 v-model:selectedKeys */
  selectedKeys?: XfTreeNodeKey[]
  /** 显示复选框 */
  checkable?: boolean
  /** 受控的勾选 key；支持 v-model:checkedKeys */
  checkedKeys?: XfTreeNodeKey[]
  /** 默认勾选的 key（非受控） */
  defaultCheckedKeys?: XfTreeNodeKey[]
  /** 父子勾选互不联动 */
  checkStrictly?: boolean
  /** 显示连接线 */
  showLine?: boolean
  /** 显示节点图标 */
  showIcon?: boolean
  /** 允许拖拽节点 */
  draggable?: boolean
  /** 异步加载子节点 */
  loadData?: (node: XfTreeNodeData) => Promise<void>
  /** 已加载完成的节点 key（配合 loadData 使用） */
  loadedKeys?: XfTreeNodeKey[]
  /** 过滤：返回 true 的节点保留，其祖先与后代一并保留 */
  filterTreeNode?: (query: string, node: XfTreeNodeData) => boolean
  /** 搜索关键词，配合 filterTreeNode 使用 */
  searchValue?: string
  /** 虚拟滚动容器高度，传入则开启虚拟滚动 */
  height?: number
  /** 每行高度，虚拟滚动用 */
  itemHeight?: number
  /** 点击整行选中（默认只有点文字与图标时选中） */
  blockNode?: boolean
}

export interface XfTreeExpose {
  /** 展开全部 */
  expandAll: () => void
  /** 收起全部 */
  collapseAll: () => void
  /** 获取全部节点 key */
  getAllKeys: () => XfTreeNodeKey[]
  /** 按 key 查找节点 */
  findNode: (key: XfTreeNodeKey) => XfTreeNodeData | undefined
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

/** 把树展平成带父级信息的列表，便于查找与遍历 */
export function flattenTree(
  data: XfTreeNodeData[],
  parentKey?: XfTreeNodeKey,
  depth = 0,
): XfTreeNodeOption[] {
  const out: XfTreeNodeOption[] = []
  for (const node of data) {
    out.push({ ...node, depth, parentKey })
    if (node.children?.length) out.push(...flattenTree(node.children, node.key, depth + 1))
  }
  return out
}

/** 建立 key 到节点及其父级的索引 */
export function indexTree(data: XfTreeNodeData[]) {
  const map = new Map<XfTreeNodeKey, XfTreeNodeData>()
  const parents = new Map<XfTreeNodeKey, XfTreeNodeKey | undefined>()
  const walk = (nodes: XfTreeNodeData[], parent?: XfTreeNodeKey) => {
    for (const node of nodes) {
      map.set(node.key, node)
      parents.set(node.key, parent)
      if (node.children?.length) walk(node.children, node.key)
    }
  }
  walk(data)
  return { map, parents }
}

/** 判断 candidate 是否是 key 自身或其后代 */
export function isSelfOrDescendant(
  roots: XfTreeNodeData[],
  key: XfTreeNodeKey,
  candidate: XfTreeNodeKey,
): boolean {
  const find = (nodes: XfTreeNodeData[]): XfTreeNodeData | undefined => {
    for (const node of nodes) {
      if (node.key === key) return node
      if (node.children?.length) {
        const hit = find(node.children)
        if (hit) return hit
      }
    }
    return undefined
  }
  const target = find(roots)
  if (!target) return false
  if (target.key === candidate) return true
  return collectChildKeys(target).includes(candidate)
}
