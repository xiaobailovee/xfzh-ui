import type { App, Plugin } from 'vue'
import { XfConfigProvider } from './components/config-provider'
import { XfButton } from './components/button'
import { XfIcon } from './components/icon'
import { XfLink } from './components/link'
import { XfSwitch } from './components/switch'
import { XfSlider } from './components/slider'
import { XfForm, XfFormItem } from './components/form'
import { XfInput } from './components/input'
import { XfInputNumber } from './components/input-number'
import { XfInputTag } from './components/input-tag'
import { XfOtpInput } from './components/otp-input'
import { XfQrcode } from './components/qrcode'
import { XfTextarea } from './components/textarea'
import { XfSelect } from './components/select'
import { XfCheckbox, XfCheckboxGroup } from './components/checkbox'
import { XfRadio, XfRadioGroup } from './components/radio'
import { XfUpload } from './components/upload'
import { XfRate } from './components/rate'
import { XfColorPicker } from './components/color-picker'
import { XfCascader } from './components/cascader'
import { XfTreeSelect } from './components/tree-select'
import { XfAutoComplete } from './components/auto-complete'
import { XfTransfer } from './components/transfer'
import { XfMentions } from './components/mentions'
import { XfDatePicker } from './components/date-picker'
import { XfTimePicker } from './components/time-picker'
import { XfCalendar, parseHolidays } from './components/calendar'
import { XfAvatar, XfAvatarGroup } from './components/avatar'
import { XfImage } from './components/image'
import { XfTag } from './components/tag'
import { XfBadge } from './components/badge'
import { XfCard } from './components/card'
import { XfStatistic, XfCountdown } from './components/statistic'
import { XfWatermark } from './components/watermark'
import { XfSegmented } from './components/segmented'
import { XfDescriptions, XfDescriptionsItem } from './components/descriptions'
import { XfList, XfListItem } from './components/list'
import { XfTree } from './components/tree'
import { XfMasonry } from './components/masonry'
import { XfSkeleton } from './components/skeleton'
import { XfCarousel, XfCarouselItem } from './components/carousel'
import { XfEmpty } from './components/empty'
import { XfCollapse, XfCollapseItem } from './components/collapse'
import { XfPopover } from './components/popover'
import { XfPopconfirm } from './components/popconfirm'
import { XfTitle, XfText, XfParagraph } from './components/typography'
import { XfDivider } from './components/divider'
import { XfSpace } from './components/space'
import { XfRow, XfCol } from './components/grid'
import { XfFlex, XfFlexItem } from './components/flex'
import { XfSplitter, XfSplitterPanel } from './components/splitter'
import { XfAffix } from './components/affix'
import { XfScrollbar } from './components/scrollbar'
import { XfLayout, XfHeader, XfFooter, XfContent, XfSider } from './components/layout'
import { XfMenu, XfMenuItem, XfSubMenu, XfMenuGroup, XfMenuDivider } from './components/menu'
import { XfNavbar } from './components/navbar'
import { XfBreadcrumb, XfBreadcrumbItem } from './components/breadcrumb'
import { XfTabs, XfTabPane } from './components/tabs'
import { XfSteps, XfStep } from './components/steps'
import { XfDropdown, XfDropdownMenu, XfDropdownItem } from './components/dropdown'
import { XfAnchor, XfAnchorLink } from './components/anchor'
import { XfOverlay } from './components/overlay'
import { XfTimeline, XfTimelineItem } from './components/timeline'
import { XfModal } from './components/modal'
import { XfDrawer } from './components/drawer'
import { XfAlert } from './components/alert'
import { XfProgress } from './components/progress'
import { XfResult } from './components/result'
import { XfSpin } from './components/spin'
import { XfTour } from './components/tour'
import { XfTooltip } from './components/tooltip'
import { XfBackTop } from './components/back-top'

import { XfCalendarHeatmap } from './components/calendar-heatmap'
import { XfJsonViewer } from './components/json-viewer'
import { XfDiffViewer } from './components/diff-viewer'
import { XfSortableList } from './components/sortable-list'
import { XfVirtualList } from './components/virtual-list'
import { XfImageCropper } from './components/image-cropper'
import { XfKeyValueEditor } from './components/key-value-editor'
import { XfPageHeader } from './components/page-header'
import { XfInfiniteScroll } from './components/infinite-scroll'
import { XfFloatButton, XfFloatButtonGroup } from './components/float-button'
import { XfCodeBlock } from './components/code-block'
import { XfMarkdownViewer } from './components/markdown-viewer'
import { XfLogViewer } from './components/log-viewer'
import { XfChat, XfChatMessage, XfChatInput } from './components/chat'
import { XfQueryFilter } from './components/query-filter'
import { XfProTable } from './components/pro-table'
import { XfThemeToggle } from './components/theme-toggle'
import { XfPagination } from './components/pagination'
import { XfTable } from './components/table'
import { message, XfMessage } from './components/message'
import { notification, XfNotification } from './components/notification'
import { confirm, XfConfirm } from './components/confirm'

import '@xfzh/theme/variables.css'
import '@xfzh/theme/scrollbar.css'
import './styles/index.scss'

const components = [
  XfConfigProvider,
  XfButton,
  XfIcon,
  XfLink,
  XfTitle,
  XfText,
  XfParagraph,
  XfDivider,
  XfSpace,
  XfRow,
  XfCol,
  XfFlex,
  XfFlexItem,
  XfSplitter,
  XfSplitterPanel,
  XfAffix,
  XfScrollbar,
  XfLayout,
  XfHeader,
  XfFooter,
  XfContent,
  XfSider,
  XfMenu,
  XfMenuItem,
  XfSubMenu,
  XfMenuGroup,
  XfMenuDivider,
  XfNavbar,
  XfBreadcrumb,
  XfBreadcrumbItem,
  XfTabs,
  XfTabPane,
  XfSteps,
  XfStep,
  XfDropdown,
  XfDropdownMenu,
  XfDropdownItem,
  XfAnchor,
  XfAnchorLink,
  XfOverlay,
  XfTimeline,
  XfTimelineItem,
  XfModal,
  XfDrawer,
  XfAlert,
  XfProgress,
  XfResult,
  XfSpin,
  XfTour,
  XfTooltip,
  XfBackTop,
  XfThemeToggle,
  XfPagination,
  XfTable,
  XfSwitch,
  XfSlider,
  XfForm,
  XfFormItem,
  XfInput,
  XfInputNumber,
  XfInputTag,
  XfOtpInput,
  XfQrcode,
  XfTextarea,
  XfSelect,
  XfCheckbox,
  XfCheckboxGroup,
  XfRadio,
  XfRadioGroup,
  XfUpload,
  XfRate,
  XfColorPicker,
  XfCascader,
  XfTreeSelect,
  XfAutoComplete,
  XfTransfer,
  XfMentions,
  XfDatePicker,
  XfTimePicker,
  XfCalendar,
  XfAvatar,
  XfAvatarGroup,
  XfImage,
  XfTag,
  XfBadge,
  XfCard,
  XfStatistic,
  XfCountdown,
  XfWatermark,
  XfSegmented,
  XfDescriptions,
  XfDescriptionsItem,
  XfList,
  XfListItem,
  XfTree,
  XfMasonry,
  XfSkeleton,
  XfCarousel,
  XfCarouselItem,
  XfEmpty,
  XfCollapse,
  XfCollapseItem,
  XfPopover,
  XfPopconfirm,
  XfFloatButton,
  XfFloatButtonGroup,
  XfCodeBlock,
  XfMarkdownViewer,
  XfLogViewer,
  XfChat,
  XfChatMessage,
  XfChatInput,
  XfQueryFilter,

  XfCalendarHeatmap,
  XfJsonViewer,
  XfDiffViewer,
  XfProTable,
  XfSortableList,
  XfVirtualList,
  XfImageCropper,
  XfKeyValueEditor,
  XfPageHeader,
  XfInfiniteScroll,
]

export const XfzhUI: Plugin = {
  install(app: App) {
    for (const component of components) {
      app.component(component.name!, component)
    }
    app.config.globalProperties.$message = message
    app.config.globalProperties.$notification = notification
    app.config.globalProperties.$confirm = confirm
  },
}

export {
  XfConfigProvider,
  XfButton,
  XfIcon,
  XfLink,
  XfTitle,
  XfText,
  XfParagraph,
  XfDivider,
  XfSpace,
  XfRow,
  XfCol,
  XfFlex,
  XfFlexItem,
  XfSplitter,
  XfSplitterPanel,
  XfAffix,
  XfScrollbar,
  XfLayout,
  XfHeader,
  XfFooter,
  XfContent,
  XfSider,
  XfMenu,
  XfMenuItem,
  XfSubMenu,
  XfMenuGroup,
  XfMenuDivider,
  XfNavbar,
  XfBreadcrumb,
  XfBreadcrumbItem,
  XfTabs,
  XfTabPane,
  XfSteps,
  XfStep,
  XfDropdown,
  XfDropdownMenu,
  XfDropdownItem,
  XfAnchor,
  XfAnchorLink,
  XfOverlay,
  XfTimeline,
  XfTimelineItem,
  XfModal,
  XfDrawer,
  XfAlert,
  XfProgress,
  XfResult,
  XfSpin,
  XfTour,
  XfTooltip,
  XfBackTop,
  XfThemeToggle,
  XfPagination,
  XfTable,
  XfSwitch,
  XfSlider,
  XfForm,
  XfFormItem,
  XfInput,
  XfInputNumber,
  XfInputTag,
  XfOtpInput,
  XfQrcode,
  XfTextarea,
  XfSelect,
  XfCheckbox,
  XfCheckboxGroup,
  XfRadio,
  XfRadioGroup,
  XfUpload,
  XfRate,
  XfColorPicker,
  XfCascader,
  XfTreeSelect,
  XfAutoComplete,
  XfTransfer,
  XfMentions,
  XfDatePicker,
  XfTimePicker,
  XfCalendar,
  XfAvatar,
  XfAvatarGroup,
  XfImage,
  XfTag,
  XfBadge,
  XfCard,
  XfStatistic,
  XfCountdown,
  XfWatermark,
  XfSegmented,
  XfDescriptions,
  XfDescriptionsItem,
  XfList,
  XfListItem,
  XfTree,
  XfMasonry,
  XfSkeleton,
  XfCarousel,
  XfCarouselItem,
  XfEmpty,
  XfCollapse,
  XfCollapseItem,
  XfPopover,
  XfPopconfirm,
  XfFloatButton,
  XfFloatButtonGroup,
  XfCodeBlock,
  XfMarkdownViewer,
  XfLogViewer,
  XfChat,
  XfChatMessage,
  XfChatInput,
  XfQueryFilter,

  XfCalendarHeatmap,
  XfJsonViewer,
  XfDiffViewer,
  XfProTable,
  XfSortableList,
  XfVirtualList,
  XfImageCropper,
  XfKeyValueEditor,
  XfPageHeader,
  XfInfiniteScroll,
  parseHolidays,
  message,
  XfMessage,
  notification,
  XfNotification,
  confirm,
  XfConfirm,
}

export default XfzhUI

export type { XfConfig, XfSize, XfThemeMode } from './composables/useConfig'
export { en, resolveLocale, useLocale, zhCN } from './components/locale'
export type { XfLocale, XfLocaleName } from './components/locale'
export type { XfOverlayAlign, XfOverlayProps } from './components/overlay/overlay'
export type {
  XfDropdownItemData,
  XfDropdownItemProps,
  XfDropdownMenuProps,
  XfDropdownPlacement,
  XfDropdownProps,
  XfDropdownTrigger,
} from './components/dropdown/dropdown'
export type { XfStepData, XfStepProps, XfStepStatus, XfStepsDirection, XfStepsProps, XfStepsStatus } from './components/steps/steps'
export type { XfAnchorDirection, XfAnchorLinkData, XfAnchorProps } from './components/anchor/anchor'
export type { XfButtonProps, XfButtonType } from './components/button/button'
export type { XfLinkProps, XfLinkUnderline } from './components/link/link'
export type { XfSwitchProps } from './components/switch/switch'
export type { XfSliderMarks, XfSliderProps, XfSliderValue } from './components/slider/slider'
export type {
  XfAsteriskPosition,
  XfFormItemProps,
  XfFormLabelPosition,
  XfFormProps,
  XfFormRule,
  XfFormTrigger,
  XfFormValidateStatus,
} from './components/form/form'
export type { XfInputProps, XfInputType } from './components/input/input'
export type { XfInputTagProps } from './components/input-tag/input-tag'
export type { XfOtpInputProps, XfOtpInputType } from './components/otp-input/otp-input'
export type { XfQrcodeAnchor, XfQrcodeDot, XfQrcodeLevel, XfQrcodeProps, XfQrcodeStatus } from './components/qrcode/qrcode'
export type { XfConfirmOptions } from './components/confirm/confirm'
export type { XfInputNumberProps } from './components/input-number/input-number'
export type { XfTextareaAutosize, XfTextareaProps } from './components/textarea/textarea'
export type { XfSelectOption, XfSelectProps } from './components/select/select'
export type { XfCheckboxGroupProps, XfCheckboxOption, XfCheckboxProps, XfOptionValue } from './components/checkbox/checkbox'
export type { XfRadioGroupProps, XfRadioOption, XfRadioProps } from './components/radio/radio'
export type { XfUploadFile, XfUploadProps, XfUploadRequest, XfUploadStatus } from './components/upload/upload'
export type { XfRateProps } from './components/rate/rate'
export type { XfColorPickerProps } from './components/color-picker/color'
export type { XfCascaderOption, XfCascaderProps } from './components/cascader/cascader'
export type { XfTreeNode, XfTreeSelectProps } from './components/tree-select/tree-select'
export type { XfAutoCompleteOption, XfAutoCompleteProps } from './components/auto-complete/auto-complete'
export type { XfTransferItem, XfTransferProps } from './components/transfer/transfer'
export type { XfMentionOption, XfMentionsProps } from './components/mentions/mentions'
export type { XfDatePickerProps, XfDateShortcut, XfPickerType } from './components/date-picker'
export type { XfTimePickerProps } from './components/time-picker'
export type { XfCalendarExtraFestival, XfCalendarFestivalKind, XfCalendarHoliday, XfCalendarMarkShape, XfCalendarMarkStyle, XfCalendarMode, XfCalendarPanel, XfCalendarProps, XfCalendarValue, XfFestivalMark } from './components/calendar'
export type { XfAvatarFit, XfAvatarGroupProps, XfAvatarProps, XfAvatarShape, XfAvatarSize } from './components/avatar'
export type { XfImageFit, XfImageProps } from './components/image'
export type { XfTagProps, XfTagType } from './components/tag'
export type { XfBadgeProps, XfBadgeType } from './components/badge'
export type { XfCardProps, XfCardShadow } from './components/card'
export type { XfCountdownProps, XfStatisticProps, XfStatisticValue } from './components/statistic/statistic'
export type { XfWatermarkFont, XfWatermarkProps } from './components/watermark/watermark'
export type { XfSegmentedOption, XfSegmentedProps, XfSegmentedShape, XfSegmentedValue } from './components/segmented/segmented'
export type {
  XfDescriptionsAlign,
  XfDescriptionsItemData,
  XfDescriptionsItemProps,
  XfDescriptionsLayout,
  XfDescriptionsProps,
} from './components/descriptions/descriptions'
export type { XfListItemProps, XfListProps } from './components/list'
export type {
  XfTreeDropInfo,
  XfTreeDropPosition,
  XfTreeExpose,
  XfTreeNodeData,
  XfTreeNodeKey,
  XfTreeNodeOption,
  XfTreeProps,
} from './components/tree'
export type {
  XfMasonryColumns,
  XfMasonryGap,
  XfMasonryGutter,
  XfMasonryItem,
  XfMasonryProps,
} from './components/masonry'
export type { XfSkeletonProps } from './components/skeleton'
export type { XfCarouselArrow, XfCarouselEffect, XfCarouselIndicatorShape, XfCarouselProps } from './components/carousel'
export type { XfEmptyProps } from './components/empty'
export type { XfCollapseItemProps, XfCollapseName, XfCollapseProps } from './components/collapse'
export type { XfPopoverProps, XfPopoverTrigger } from './components/popover'
export type { XfPopconfirmProps } from './components/popconfirm'
export type {
  XfFloatButtonBadge,
  XfFloatButtonGroupPlacement,
  XfFloatButtonGroupProps,
  XfFloatButtonGroupShape,
  XfFloatButtonGroupTrigger,
  XfFloatButtonProps,
  XfFloatButtonShape,
  XfFloatButtonType,
} from './components/float-button'
export { CODE_LANGUAGES } from './components/code-block'
export type {
  XfCodeBlockProps,
  XfCodeLanguage,
  XfCodeLanguageOption,
  XfCodeLine,
  XfCodeToken,
  XfCodeTokenType,
} from './components/code-block'
export type { XfMarkdownOptions, XfMarkdownViewerProps } from './components/markdown-viewer'
export type { XfLogEntry, XfLogLevel, XfLogViewerProps, XfParsedLogLine } from './components/log-viewer'
export type {
  XfChatInputProps,
  XfChatMessageItem,
  XfChatMessageProps,
  XfChatProps,
  XfChatRole,
  XfChatStatus,
} from './components/chat'
export type { XfQueryField, XfQueryFieldOption, XfQueryFieldType, XfQueryFilterProps } from './components/query-filter'
export type { XfProTableParams, XfProTableProps, XfProTableResult } from './components/pro-table/pro-table'
export type { XfCalendarHeatmapProps, XfHeatmapCell, XfHeatmapData, XfHeatmapDay, XfHeatmapWeek } from './components/calendar-heatmap'
export type { XfJsonTreeState, XfJsonViewerProps } from './components/json-viewer'
export type { XfDiffChunk, XfDiffMode, XfDiffRow, XfDiffSegment, XfDiffViewerProps } from './components/diff-viewer'
export type { XfSortableItem, XfSortableKey, XfSortableListProps } from './components/sortable-list'
export type { XfVirtualListProps } from './components/virtual-list'
export type {
  XfCropPoint,
  XfImageCropResult,
  XfImageCropperFormat,
  XfImageCropperProps,
  XfImageCropperShape,
} from './components/image-cropper'
export type { XfKeyValueEditorProps, XfKeyValueItem, XfKeyValueRow } from './components/key-value-editor'
export type { XfPageHeaderBreadcrumb, XfPageHeaderProps } from './components/page-header'
export type { XfInfiniteScrollProps } from './components/infinite-scroll'
export type {
  XfBreakpoint,
  XfColProps,
  XfColSize,
  XfColSizeObject,
  XfGutter,
  XfResponsive,
  XfRowAlign,
  XfRowGutter,
  XfRowJustify,
  XfRowProps,
} from './components/grid/grid'
export { XF_BREAKPOINT_MIN, XF_BREAKPOINTS } from './components/grid/grid'
export type {
  XfFlexAlign,
  XfFlexDirection,
  XfFlexGap,
  XfFlexItemProps,
  XfFlexJustify,
  XfFlexProps,
  XfFlexWrap,
} from './components/flex/flex'
export type {
  XfSplitterLayout,
  XfSplitterPanelProps,
  XfSplitterProps,
  XfSplitterSize,
} from './components/splitter/splitter'
export type { XfAffixChange, XfAffixOffset, XfAffixProps } from './components/affix/affix'
export type { XfScrollbarProps, XfScrollbarSize, XfScrollbarTheme } from './components/scrollbar/scrollbar'
export type {
  XfContentProps,
  XfFooterProps,
  XfHeaderProps,
  XfLayoutDirection,
  XfLayoutOverflow,
  XfLayoutProps,
  XfSiderCollapseType,
  XfSiderPlacement,
  XfSiderProps,
  XfSiderTheme,
} from './components/layout/layout'
export type {
  XfMenuClickInfo,
  XfMenuGroupProps,
  XfMenuItemData,
  XfMenuItemProps,
  XfMenuItemType,
  XfMenuMode,
  XfMenuProps,
  XfMenuTheme,
  XfMenuTrigger,
  XfSubMenuProps,
} from './components/menu/menu'
export type { XfNavbarProps } from './components/navbar/navbar'
export type {
  XfBreadcrumbClickInfo,
  XfBreadcrumbItemData,
  XfBreadcrumbItemProps,
  XfBreadcrumbProps,
  XfBreadcrumbTo,
} from './components/breadcrumb/breadcrumb'
export type {
  XfTabItemData,
  XfTabPaneProps,
  XfTabPosition,
  XfTabsEditAction,
  XfTabsProps,
  XfTabsType,
} from './components/tabs/tabs'
export type {
  XfTimelineDirection,
  XfTimelineItemData,
  XfTimelineItemProps,
  XfTimelineMode,
  XfTimelinePlacement,
  XfTimelineProps,
  XfTimelineType,
} from './components/timeline/timeline'
export type {
  XfModalAction,
  XfModalAlign,
  XfModalCloseReason,
  XfModalFooterAlign,
  XfModalProps,
  XfModalSize,
} from './components/modal/modal'
export type { XfAlertType } from './components/alert/alert'
export type { XfProgressProps, XfProgressStatus, XfProgressType } from './components/progress/progress'
export type { XfResultProps, XfResultStatus } from './components/result/result'
export type { XfSpinProps } from './components/spin/spin'
export type { XfTourPlacement, XfTourProps, XfTourStep } from './components/tour/tour'
export type { XfMessageOptions, XfMessageType } from './components/message/message'
export type {
  XfNotificationOptions,
  XfNotificationPlacement,
  XfNotificationType,
} from './components/notification/notification'
export type {
  XfDrawerCloseReason,
  XfDrawerPlacement,
  XfDrawerProps,
} from './components/drawer/drawer'
export type { XfBackTopProps } from './components/back-top/back-top'
export type { XfThemeToggleProps } from './components/theme-toggle/theme-toggle'
export type {
  XfThemeTransition,
  XfThemeTransitionMeta,
  XfThemeTransitionOptions,
} from './composables/theme-transition'
export type { XfPaginationProps } from './components/pagination/pagination'
export type {
  XfTableAction,
  XfTableAlign,
  XfTableColumn,
  XfTableFilterOption,
  XfTableKey,
  XfTablePagination,
  XfTableProps,
  XfTableRow,
  XfTableSortOrder,
  XfTableSortState,
} from './components/table/table'
export { useBreakpoint } from './composables/useBreakpoint'
export { useConfig } from './composables/useConfig'
export { useNamespace } from './composables/useNamespace'
export { useZIndex } from './composables/useZIndex'
export { applyTheme, resolveTheme } from './composables/useTheme'
export {
  XF_THEME_TRANSITION_META,
  XF_THEME_TRANSITIONS,
  currentTheme,
  oppositeTheme,
  themeTransitionKeyframes,
  transitionTheme,
} from './composables/theme-transition'
