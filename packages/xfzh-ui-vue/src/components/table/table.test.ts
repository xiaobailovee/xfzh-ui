import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import XfTable from './Table.vue'
import type { XfTableColumn, XfTableRow } from './table'

const columns: XfTableColumn[] = [
  { key: 'name', title: '姓名' },
  { key: 'dept', title: '部门' },
  { key: 'title', title: '岗位' },
]

const data: XfTableRow[] = [
  { id: 1, name: '陈溪', dept: '设计', title: '视觉设计' },
  { id: 2, name: '林舟', dept: '研发', title: '前端工程师' },
]

describe('XfTable', () => {
  it('renders columns and rows', () => {
    const wrapper = mount(XfTable, { props: { columns, data, toolbar: false } })
    const heads = wrapper.findAll('th').map((node) => node.text())
    expect(heads).toEqual(['姓名', '部门', '岗位'])
    expect(wrapper.findAll('tbody tr')).toHaveLength(2)
    expect(wrapper.text()).toContain('陈溪')
    expect(wrapper.text()).toContain('前端工程师')
  })

  it('applies stripe and grid modifiers', () => {
    const wrapper = mount(XfTable, {
      props: {
        columns,
        data,
        toolbar: false,
        stripe: true,
        borderHorizontal: true,
        borderVertical: true,
      },
    })
    expect(wrapper.classes()).toContain('is-stripe')
    expect(wrapper.classes()).toContain('is-border-h')
    expect(wrapper.classes()).toContain('is-border-v')
  })

  it('uses separate header and body alignment', () => {
    const wrapper = mount(XfTable, {
      props: {
        columns: [{ key: 'name', title: '姓名', headerAlign: 'left', align: 'right' }],
        data: [{ id: 1, name: '陈溪' }],
        toolbar: false,
        headerAlign: 'center',
        align: 'center',
      },
    })
    expect(wrapper.find('th').classes()).toContain('xf-table__cell--left')
    expect(wrapper.find('tbody td').classes()).toContain('xf-table__cell--right')
  })

  it('selects rows when selection is enabled', async () => {
    const wrapper = mount(XfTable, { props: { columns, data, selection: true, toolbar: false } })
    const boxes = wrapper.findAll('tbody input[type="checkbox"]')
    await boxes[0].setValue(true)
    expect(wrapper.emitted('update:selectedKeys')?.[0]?.[0]).toEqual([1])
    await wrapper.find('thead input[type="checkbox"]').setValue(true)
    expect(wrapper.emitted('select-all')?.[0]?.[0]).toBe(true)
    expect(wrapper.emitted('update:selectedKeys')?.[1]?.[0]).toEqual([1, 2])
  })

  it('renders action slot and pins the column when actionFixed', () => {
    const wrapper = mount(XfTable, {
      props: { columns, data, toolbar: false, actionFixed: true },
      slots: { action: '<button type="button">编辑</button>' },
    })
    expect(wrapper.text()).toContain('操作')
    expect(wrapper.text()).toContain('编辑')
    expect(wrapper.find('th.is-fixed-right').exists()).toBe(true)
    expect(wrapper.find('td.is-fixed-right').exists()).toBe(true)
  })

  it('renders configured action icons', async () => {
    const wrapper = mount(XfTable, {
      props: {
        columns,
        data,
        toolbar: false,
        actionFixed: true,
        actions: [
          { icon: 'Edit', label: '编辑' },
          { icon: 'Trash', label: '删除', type: 'danger' },
        ],
      },
    })
    const edit = wrapper.get('[aria-label="编辑"]')
    const remove = wrapper.get('[aria-label="删除"]')
    expect(edit.find('[aria-label="pencil"]').exists()).toBe(true)
    expect(remove.find('[aria-label="trash"]').exists()).toBe(true)
    expect(remove.classes()).toContain('is-danger')
    await edit.trigger('click')
    const payload = wrapper.emitted('action')?.[0]
    expect(payload?.[0]).toMatchObject({ icon: 'Edit', label: '编辑' })
    expect(payload?.[1]).toMatchObject({ id: 1, name: '陈溪' })
  })

  it('hides a column from the setting panel', async () => {
    const wrapper = mount(XfTable, { props: { columns, data } })
    await wrapper.get('[aria-label="列设置"]').trigger('click')
    const inputs = wrapper.findAll('.xf-table__panel input[type="checkbox"]')
    expect(inputs).toHaveLength(3)
    await inputs[1].setValue(false)
    await nextTick()
    const heads = wrapper.findAll('thead th').map((node) => node.text())
    expect(heads).toEqual(['姓名', '岗位'])
    expect(wrapper.emitted('visible-change')?.[0]?.[0]).toEqual(['name', 'title'])
  })

  it('emits refresh from the toolbar', async () => {
    const wrapper = mount(XfTable, { props: { columns, data } })
    await wrapper.get('[aria-label="刷新"]').trigger('click')
    expect(wrapper.emitted('refresh')).toHaveLength(1)
  })

  it('shows empty text when there is no data', () => {
    const wrapper = mount(XfTable, { props: { columns, data: [], toolbar: false, emptyText: '暂无数据' } })
    expect(wrapper.find('.xf-table__empty').text()).toBe('暂无数据')
  })

  it('sorts a column locally', async () => {
    const wrapper = mount(XfTable, {
      props: {
        toolbar: false,
        columns: [
          { key: 'name', title: '姓名' },
          { key: 'score', title: '绩效', sortable: true },
        ],
        data: [
          { id: 1, name: '陈溪', score: 92 },
          { id: 2, name: '林舟', score: 88 },
        ],
      },
    })
    await wrapper.get('.xf-table__th-sort').trigger('click')
    const first = wrapper.findAll('tbody tr')[0].text()
    expect(first).toContain('林舟')
    expect(wrapper.emitted('sort-change')?.[0]?.[0]).toEqual({ key: 'score', order: 'ascend' })
  })

  it('filters rows from the header menu', async () => {
    const wrapper = mount(XfTable, {
      props: {
        toolbar: false,
        columns: [
          { key: 'name', title: '姓名' },
          {
            key: 'dept',
            title: '部门',
            filters: [
              { text: '设计', value: '设计' },
              { text: '研发', value: '研发' },
            ],
          },
        ],
        data,
      },
    })
    await wrapper.get('[aria-label="筛选"]').trigger('click')
    await wrapper.find('.xf-table__filter-panel input').setValue(true)
    await wrapper.get('.xf-table__filter-actions .is-primary').trigger('click')
    expect(wrapper.findAll('tbody tr')).toHaveLength(1)
    expect(wrapper.text()).toContain('陈溪')
    expect(wrapper.text()).not.toContain('林舟')
  })

  it('expands a row', async () => {
    const wrapper = mount(XfTable, {
      props: { columns, data, toolbar: false, expandable: true },
      slots: { expand: '<div class="exp">展开内容</div>' },
    })
    await wrapper.get('[aria-label="展开"]').trigger('click')
    expect(wrapper.find('.exp').exists()).toBe(true)
    expect(wrapper.emitted('expand-change')?.[0]?.[1]).toBe(true)
  })

  it('virtualizes long lists', () => {
    const rows = Array.from({ length: 80 }, (_, i) => ({ id: i + 1, name: `行 ${i + 1}` }))
    const wrapper = mount(XfTable, {
      props: {
        toolbar: false,
        virtual: true,
        height: 160,
        rowHeight: 40,
        columns: [{ key: 'name', title: '姓名' }],
        data: rows,
      },
    })
    expect(wrapper.findAll('tbody tr').length).toBeLessThan(80)
    expect(wrapper.classes()).toContain('is-virtual')
  })

  it('exposes selection helpers', async () => {
    const wrapper = mount(XfTable, { props: { columns, data, selection: true, toolbar: false } })
    const vm = wrapper.vm as unknown as {
      toggleRowSelection: (row: XfTableRow, selected?: boolean) => void
      getSelectionRows: () => XfTableRow[]
      clearSelection: () => void
    }
    vm.toggleRowSelection(data[0], true)
    await nextTick()
    expect(vm.getSelectionRows()).toHaveLength(1)
    vm.clearSelection()
    await nextTick()
    expect(vm.getSelectionRows()).toHaveLength(0)
  })

  it('renders grouped headers', () => {
    const wrapper = mount(XfTable, {
      props: {
        toolbar: false,
        columns: [
          { key: 'name', title: '姓名' },
          {
            key: 'org',
            title: '组织',
            children: [
              { key: 'dept', title: '部门' },
              { key: 'title', title: '岗位' },
            ],
          },
        ],
        data,
      },
    })
    expect(wrapper.findAll('thead tr')).toHaveLength(2)
    expect(wrapper.find('th[colspan="2"]').text()).toContain('组织')
  })

  it('selects a single row in radio mode', async () => {
    const wrapper = mount(XfTable, {
      props: { columns, data, selection: true, selectionType: 'radio', toolbar: false },
    })
    const boxes = wrapper.findAll('tbody input[type="radio"]')
    await boxes[0].setValue(true)
    await boxes[1].setValue(true)
    expect(wrapper.emitted('update:selectedKeys')?.at(-1)?.[0]).toEqual([2])
    expect(wrapper.find('thead input[type="checkbox"]').exists()).toBe(false)
  })

  it('merges cells with spanMethod', () => {
    const wrapper = mount(XfTable, {
      props: {
        toolbar: false,
        columns,
        data,
        spanMethod: ({ column, rowIndex }: { column: XfTableColumn; rowIndex: number }) => {
          if (column.key === 'dept') {
            if (rowIndex === 0) return { rowspan: 2, colspan: 1 }
            if (rowIndex === 1) return { rowspan: 0, colspan: 0 }
          }
        },
      },
    })
    const first = wrapper.findAll('tbody tr')[0].findAll('td')
    const second = wrapper.findAll('tbody tr')[1].findAll('td')
    expect(first[1].attributes('rowspan')).toBe('2')
    expect(second).toHaveLength(2)
  })

  it('collapses tree rows when defaultExpandAll is on', async () => {
    const tree: XfTableRow[] = [
      { id: 1, name: '产品中心', children: [{ id: 11, name: '产品组' }] },
      { id: 2, name: '研发中心', children: [{ id: 21, name: '前端组' }] },
    ]
    const wrapper = mount(XfTable, {
      props: {
        toolbar: false,
        defaultExpandAll: true,
        columns: [{ key: 'name', title: '名称' }],
        data: tree,
      },
    })
    expect(wrapper.text()).toContain('产品组')
    await wrapper.get('[aria-label="收起"]').trigger('click')
    expect(wrapper.text()).not.toContain('产品组')
    expect(wrapper.text()).toContain('前端组')
    expect(wrapper.text()).toContain('研发中心')
  })

  it('expands a collapsed tree node', async () => {
    const tree: XfTableRow[] = [
      { id: 1, name: '产品中心', children: [{ id: 11, name: '产品组' }] },
    ]
    const wrapper = mount(XfTable, {
      props: {
        toolbar: false,
        columns: [{ key: 'name', title: '名称' }],
        data: tree,
      },
    })
    expect(wrapper.text()).not.toContain('产品组')
    await wrapper.get('[aria-label="展开"]').trigger('click')
    expect(wrapper.text()).toContain('产品组')
  })

  it('defaults table pagination to 10 per page', () => {
    const wrapper = mount(XfTable, {
      props: {
        toolbar: false,
        columns: [{ key: 'name', title: '名称' }],
        data: Array.from({ length: 25 }, (_, i) => ({ id: i + 1, name: `行 ${i + 1}` })),
        pagination: true,
      },
    })
    const select = wrapper.get('.xf-pagination__size')
    const values = wrapper.findAll('.xf-pagination__size option').map((node) => (node.element as HTMLOptionElement).value)
    expect(values).toEqual(['10', '20', '50', '100'])
    expect((select.element as HTMLSelectElement).value).toBe('10')
    expect(wrapper.findAll('tbody tr')).toHaveLength(10)
  })

  it('uses custom pageSizeOptions and keeps the current size selected', () => {
    const wrapper = mount(XfTable, {
      props: {
        toolbar: false,
        columns: [{ key: 'name', title: '名称' }],
        data: Array.from({ length: 8 }, (_, i) => ({ id: i + 1, name: `行 ${i + 1}` })),
        pagination: { pageSize: 8, pageSizeOptions: [8, 16, 32] },
      },
    })
    const select = wrapper.get('.xf-pagination__size')
    const values = wrapper.findAll('.xf-pagination__size option').map((node) => (node.element as HTMLOptionElement).value)
    expect(values).toEqual(['8', '16', '32'])
    expect((select.element as HTMLSelectElement).value).toBe('8')
    expect(select.text()).toContain('8 条/页')
  })
})
