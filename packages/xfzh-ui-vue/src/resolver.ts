export interface XfzhVueResolverOptions {
  /**
   * 自动注入样式。默认 true，会带上主题变量与组件样式。
   * 当前样式仍是整包 `style.css`，多次引用会被打包器去重。
   */
  importStyle?: boolean
}

export interface XfzhVueResolveResult {
  name: string
  as?: string
  from: string
  sideEffects?: string[]
}

const COMPONENTS: Record<string, { dir: string; name: string }> = {
  XfConfigProvider: { dir: 'config-provider', name: 'XfConfigProvider' },
  XfButton: { dir: 'button', name: 'XfButton' },
  XfIcon: { dir: 'icon', name: 'XfIcon' },
  XfLink: { dir: 'link', name: 'XfLink' },
  XfTitle: { dir: 'typography', name: 'XfTitle' },
  XfText: { dir: 'typography', name: 'XfText' },
  XfParagraph: { dir: 'typography', name: 'XfParagraph' },
  XfDivider: { dir: 'divider', name: 'XfDivider' },
  XfSpace: { dir: 'space', name: 'XfSpace' },
  XfRow: { dir: 'grid', name: 'XfRow' },
  XfCol: { dir: 'grid', name: 'XfCol' },
  XfFlex: { dir: 'flex', name: 'XfFlex' },
  XfFlexItem: { dir: 'flex', name: 'XfFlexItem' },
  XfSplitter: { dir: 'splitter', name: 'XfSplitter' },
  XfSplitterPanel: { dir: 'splitter', name: 'XfSplitterPanel' },
  XfAffix: { dir: 'affix', name: 'XfAffix' },
  XfScrollbar: { dir: 'scrollbar', name: 'XfScrollbar' },
  XfLayout: { dir: 'layout', name: 'XfLayout' },
  XfHeader: { dir: 'layout', name: 'XfHeader' },
  XfFooter: { dir: 'layout', name: 'XfFooter' },
  XfContent: { dir: 'layout', name: 'XfContent' },
  XfSider: { dir: 'layout', name: 'XfSider' },
  XfMenu: { dir: 'menu', name: 'XfMenu' },
  XfMenuItem: { dir: 'menu', name: 'XfMenuItem' },
  XfSubMenu: { dir: 'menu', name: 'XfSubMenu' },
  XfMenuGroup: { dir: 'menu', name: 'XfMenuGroup' },
  XfMenuDivider: { dir: 'menu', name: 'XfMenuDivider' },
  XfNavbar: { dir: 'navbar', name: 'XfNavbar' },
  XfBreadcrumb: { dir: 'breadcrumb', name: 'XfBreadcrumb' },
  XfBreadcrumbItem: { dir: 'breadcrumb', name: 'XfBreadcrumbItem' },
  XfTabs: { dir: 'tabs', name: 'XfTabs' },
  XfTabPane: { dir: 'tabs', name: 'XfTabPane' },
  XfSteps: { dir: 'steps', name: 'XfSteps' },
  XfStep: { dir: 'steps', name: 'XfStep' },
  XfDropdown: { dir: 'dropdown', name: 'XfDropdown' },
  XfDropdownMenu: { dir: 'dropdown', name: 'XfDropdownMenu' },
  XfDropdownItem: { dir: 'dropdown', name: 'XfDropdownItem' },
  XfAnchor: { dir: 'anchor', name: 'XfAnchor' },
  XfAnchorLink: { dir: 'anchor', name: 'XfAnchorLink' },
  XfOverlay: { dir: 'overlay', name: 'XfOverlay' },
  XfTimeline: { dir: 'timeline', name: 'XfTimeline' },
  XfTimelineItem: { dir: 'timeline', name: 'XfTimelineItem' },
  XfModal: { dir: 'modal', name: 'XfModal' },
  XfDrawer: { dir: 'drawer', name: 'XfDrawer' },
  XfAlert: { dir: 'alert', name: 'XfAlert' },
  XfProgress: { dir: 'progress', name: 'XfProgress' },
  XfResult: { dir: 'result', name: 'XfResult' },
  XfSpin: { dir: 'spin', name: 'XfSpin' },
  XfTour: { dir: 'tour', name: 'XfTour' },
  XfTooltip: { dir: 'tooltip', name: 'XfTooltip' },
  XfBackTop: { dir: 'back-top', name: 'XfBackTop' },
  XfThemeToggle: { dir: 'theme-toggle', name: 'XfThemeToggle' },
  XfPagination: { dir: 'pagination', name: 'XfPagination' },
  XfTable: { dir: 'table', name: 'XfTable' },
  XfSwitch: { dir: 'switch', name: 'XfSwitch' },
  XfSlider: { dir: 'slider', name: 'XfSlider' },
  XfForm: { dir: 'form', name: 'XfForm' },
  XfFormItem: { dir: 'form', name: 'XfFormItem' },
  XfInput: { dir: 'input', name: 'XfInput' },
  XfInputNumber: { dir: 'input-number', name: 'XfInputNumber' },
  XfInputTag: { dir: 'input-tag', name: 'XfInputTag' },
  XfOtpInput: { dir: 'otp-input', name: 'XfOtpInput' },
  XfQrcode: { dir: 'qrcode', name: 'XfQrcode' },
  XfTextarea: { dir: 'textarea', name: 'XfTextarea' },
  XfSelect: { dir: 'select', name: 'XfSelect' },
  XfCheckbox: { dir: 'checkbox', name: 'XfCheckbox' },
  XfCheckboxGroup: { dir: 'checkbox', name: 'XfCheckboxGroup' },
  XfRadio: { dir: 'radio', name: 'XfRadio' },
  XfRadioGroup: { dir: 'radio', name: 'XfRadioGroup' },
  XfUpload: { dir: 'upload', name: 'XfUpload' },
  XfRate: { dir: 'rate', name: 'XfRate' },
  XfColorPicker: { dir: 'color-picker', name: 'XfColorPicker' },
  XfCascader: { dir: 'cascader', name: 'XfCascader' },
  XfTreeSelect: { dir: 'tree-select', name: 'XfTreeSelect' },
  XfAutoComplete: { dir: 'auto-complete', name: 'XfAutoComplete' },
  XfTransfer: { dir: 'transfer', name: 'XfTransfer' },
  XfMentions: { dir: 'mentions', name: 'XfMentions' },
  XfDatePicker: { dir: 'date-picker', name: 'XfDatePicker' },
  XfTimePicker: { dir: 'time-picker', name: 'XfTimePicker' },
  XfCalendar: { dir: 'calendar', name: 'XfCalendar' },
  XfAvatar: { dir: 'avatar', name: 'XfAvatar' },
  XfAvatarGroup: { dir: 'avatar', name: 'XfAvatarGroup' },
  XfImage: { dir: 'image', name: 'XfImage' },
  XfTag: { dir: 'tag', name: 'XfTag' },
  XfBadge: { dir: 'badge', name: 'XfBadge' },
  XfCard: { dir: 'card', name: 'XfCard' },
  XfStatistic: { dir: 'statistic', name: 'XfStatistic' },
  XfCountdown: { dir: 'statistic', name: 'XfCountdown' },
  XfWatermark: { dir: 'watermark', name: 'XfWatermark' },
  XfSegmented: { dir: 'segmented', name: 'XfSegmented' },
  XfDescriptions: { dir: 'descriptions', name: 'XfDescriptions' },
  XfDescriptionsItem: { dir: 'descriptions', name: 'XfDescriptionsItem' },
  XfList: { dir: 'list', name: 'XfList' },
  XfListItem: { dir: 'list', name: 'XfListItem' },
  XfTree: { dir: 'tree', name: 'XfTree' },
  XfSkeleton: { dir: 'skeleton', name: 'XfSkeleton' },
  XfCarousel: { dir: 'carousel', name: 'XfCarousel' },
  XfCarouselItem: { dir: 'carousel', name: 'XfCarouselItem' },
  XfEmpty: { dir: 'empty', name: 'XfEmpty' },
  XfCollapse: { dir: 'collapse', name: 'XfCollapse' },
  XfCollapseItem: { dir: 'collapse', name: 'XfCollapseItem' },
  XfPopover: { dir: 'popover', name: 'XfPopover' },
  XfPopconfirm: { dir: 'popconfirm', name: 'XfPopconfirm' },
  XfMasonry: { dir: 'masonry', name: 'XfMasonry' },
  XfFloatButton: { dir: 'float-button', name: 'XfFloatButton' },
  XfFloatButtonGroup: { dir: 'float-button', name: 'XfFloatButtonGroup' },
  XfCodeBlock: { dir: 'code-block', name: 'XfCodeBlock' },
  XfMarkdownViewer: { dir: 'markdown-viewer', name: 'XfMarkdownViewer' },
  XfLogViewer: { dir: 'log-viewer', name: 'XfLogViewer' },
  XfChat: { dir: 'chat', name: 'XfChat' },
  XfChatMessage: { dir: 'chat', name: 'XfChatMessage' },
  XfChatInput: { dir: 'chat', name: 'XfChatInput' },
  XfQueryFilter: { dir: 'query-filter', name: 'XfQueryFilter' },
  XfProTable: { dir: 'pro-table', name: 'XfProTable' },
  XfCalendarHeatmap: { dir: 'calendar-heatmap', name: 'XfCalendarHeatmap' },
  XfJsonViewer: { dir: 'json-viewer', name: 'XfJsonViewer' },
  XfDiffViewer: { dir: 'diff-viewer', name: 'XfDiffViewer' },
  XfSortableList: { dir: 'sortable-list', name: 'XfSortableList' },
  XfVirtualList: { dir: 'virtual-list', name: 'XfVirtualList' },
  XfImageCropper: { dir: 'image-cropper', name: 'XfImageCropper' },
  XfKeyValueEditor: { dir: 'key-value-editor', name: 'XfKeyValueEditor' },
  XfPageHeader: { dir: 'page-header', name: 'XfPageHeader' },
  XfInfiniteScroll: { dir: 'infinite-scroll', name: 'XfInfiniteScroll' },
}

const APIS: Record<string, { dir: string; name: string; as?: string }> = {
  message: { dir: 'message', name: 'message' },
  XfMessage: { dir: 'message', name: 'message', as: 'XfMessage' },
  notification: { dir: 'notification', name: 'notification' },
  XfNotification: { dir: 'notification', name: 'notification', as: 'XfNotification' },
  confirm: { dir: 'confirm', name: 'confirm' },
  XfConfirm: { dir: 'confirm', name: 'confirm', as: 'XfConfirm' },
}

function sideEffectsOf(importStyle: boolean): string[] | undefined {
  if (!importStyle) return undefined
  // Theme variables and scrollbar styles are inlined into style.css, so a single
  // import covers everything. Listing @xfzh/theme here would break consumers: that
  // package is neither published nor installed alongside @xfzh/ui.
  return ['@xfzh/ui/style.css']
}

export function XfzhVueResolver(options: XfzhVueResolverOptions = {}) {
  const importStyle = options.importStyle !== false
  const sideEffects = sideEffectsOf(importStyle)

  return {
    type: 'component' as const,
    resolve(name: string): XfzhVueResolveResult | undefined {
      const api = APIS[name]
      if (api) {
        return {
          name: api.name,
          ...(api.as ? { as: api.as } : {}),
          from: `@xfzh/ui/components/${api.dir}`,
          ...(sideEffects ? { sideEffects } : {}),
        }
      }
      const component = COMPONENTS[name]
      if (!component) return undefined
      return {
        name: component.name,
        from: `@xfzh/ui/components/${component.dir}`,
        ...(sideEffects ? { sideEffects } : {}),
      }
    },
  }
}

export const xfzhVueComponentNames = Object.keys(COMPONENTS)
