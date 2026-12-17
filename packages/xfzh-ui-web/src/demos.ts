import type { Component } from 'vue'
import { formDemos } from './form-demos'
import { dateDemos } from './date-demos'
import { displayDemos } from './display-demos'
import { tier1Demos } from './tier1-demos'
import { tier2Demos, tier2ExtraDemos } from './tier2-demos'
import { tier3Demos } from './tier3-demos'
import { layoutDemos } from './layout-demos'
import ButtonBasic from './examples/button/Basic.vue'
import buttonBasicSrc from './examples/button/Basic.vue?raw'
import ButtonTypes from './examples/button/Types.vue'
import buttonTypesSrc from './examples/button/Types.vue?raw'
import ButtonPlain from './examples/button/Plain.vue'
import buttonPlainSrc from './examples/button/Plain.vue?raw'
import ButtonText from './examples/button/Text.vue'
import buttonTextSrc from './examples/button/Text.vue?raw'
import ButtonDashed from './examples/button/Dashed.vue'
import buttonDashedSrc from './examples/button/Dashed.vue?raw'
import ButtonSize from './examples/button/Size.vue'
import buttonSizeSrc from './examples/button/Size.vue?raw'
import ButtonRound from './examples/button/Round.vue'
import buttonRoundSrc from './examples/button/Round.vue?raw'
import ButtonCircle from './examples/button/Circle.vue'
import buttonCircleSrc from './examples/button/Circle.vue?raw'
import ButtonBlock from './examples/button/Block.vue'
import buttonBlockSrc from './examples/button/Block.vue?raw'
import ButtonIcon from './examples/button/Icon.vue'
import buttonIconSrc from './examples/button/Icon.vue?raw'
import ButtonLoading from './examples/button/Loading.vue'
import buttonLoadingSrc from './examples/button/Loading.vue?raw'
import ButtonDisabled from './examples/button/Disabled.vue'
import buttonDisabledSrc from './examples/button/Disabled.vue?raw'
import IconBasic from './examples/icon/Basic.vue'
import iconBasicSrc from './examples/icon/Basic.vue?raw'
import IconSize from './examples/icon/Size.vue'
import iconSizeSrc from './examples/icon/Size.vue?raw'
import IconColor from './examples/icon/Color.vue'
import iconColorSrc from './examples/icon/Color.vue?raw'
import IconSpin from './examples/icon/Spin.vue'
import iconSpinSrc from './examples/icon/Spin.vue?raw'
import LinkBasic from './examples/link/Basic.vue'
import linkBasicSrc from './examples/link/Basic.vue?raw'
import LinkTypes from './examples/link/Types.vue'
import linkTypesSrc from './examples/link/Types.vue?raw'
import LinkUnderline from './examples/link/Underline.vue'
import linkUnderlineSrc from './examples/link/Underline.vue?raw'
import LinkHoverColor from './examples/link/HoverColor.vue'
import linkHoverColorSrc from './examples/link/HoverColor.vue?raw'
import LinkColor from './examples/link/Color.vue'
import linkColorSrc from './examples/link/Color.vue?raw'
import LinkSize from './examples/link/Size.vue'
import linkSizeSrc from './examples/link/Size.vue?raw'
import LinkIcon from './examples/link/Icon.vue'
import linkIconSrc from './examples/link/Icon.vue?raw'
import LinkDisabled from './examples/link/Disabled.vue'
import linkDisabledSrc from './examples/link/Disabled.vue?raw'
import SwitchBasic from './examples/switch/Basic.vue'
import switchBasicSrc from './examples/switch/Basic.vue?raw'
import SwitchSize from './examples/switch/Size.vue'
import switchSizeSrc from './examples/switch/Size.vue?raw'
import SwitchState from './examples/switch/State.vue'
import switchStateSrc from './examples/switch/State.vue?raw'
import SwitchColor from './examples/switch/Color.vue'
import switchColorSrc from './examples/switch/Color.vue?raw'
import SliderBasic from './examples/slider/Basic.vue'
import sliderBasicSrc from './examples/slider/Basic.vue?raw'
import SliderStep from './examples/slider/Step.vue'
import sliderStepSrc from './examples/slider/Step.vue?raw'
import SliderRange from './examples/slider/Range.vue'
import sliderRangeSrc from './examples/slider/Range.vue?raw'
import SliderVertical from './examples/slider/Vertical.vue'
import sliderVerticalSrc from './examples/slider/Vertical.vue?raw'
import SliderDisabled from './examples/slider/Disabled.vue'
import sliderDisabledSrc from './examples/slider/Disabled.vue?raw'
import SliderMarks from './examples/slider/Marks.vue'
import sliderMarksSrc from './examples/slider/Marks.vue?raw'
import SliderTooltip from './examples/slider/Tooltip.vue'
import sliderTooltipSrc from './examples/slider/Tooltip.vue?raw'
import SliderSize from './examples/slider/Size.vue'
import sliderSizeSrc from './examples/slider/Size.vue?raw'
import TypographyBasic from './examples/typography/Basic.vue'
import typographyBasicSrc from './examples/typography/Basic.vue?raw'
import TypographyTitle from './examples/typography/Title.vue'
import typographyTitleSrc from './examples/typography/Title.vue?raw'
import TypographyTypes from './examples/typography/Types.vue'
import typographyTypesSrc from './examples/typography/Types.vue?raw'
import TypographySize from './examples/typography/Size.vue'
import typographySizeSrc from './examples/typography/Size.vue?raw'
import TypographyMark from './examples/typography/Mark.vue'
import typographyMarkSrc from './examples/typography/Mark.vue?raw'
import TypographyEllipsis from './examples/typography/Ellipsis.vue'
import typographyEllipsisSrc from './examples/typography/Ellipsis.vue?raw'
import DividerBasic from './examples/divider/Basic.vue'
import dividerBasicSrc from './examples/divider/Basic.vue?raw'
import DividerVertical from './examples/divider/Vertical.vue'
import dividerVerticalSrc from './examples/divider/Vertical.vue?raw'
import DividerDashed from './examples/divider/Dashed.vue'
import dividerDashedSrc from './examples/divider/Dashed.vue?raw'
import DividerPosition from './examples/divider/Position.vue'
import dividerPositionSrc from './examples/divider/Position.vue?raw'
import SpaceBasic from './examples/space/Basic.vue'
import spaceBasicSrc from './examples/space/Basic.vue?raw'
import SpaceDirection from './examples/space/Direction.vue'
import spaceDirectionSrc from './examples/space/Direction.vue?raw'
import SpaceSize from './examples/space/Size.vue'
import spaceSizeSrc from './examples/space/Size.vue?raw'
import SpaceAlign from './examples/space/Align.vue'
import spaceAlignSrc from './examples/space/Align.vue?raw'
import SpaceWrap from './examples/space/Wrap.vue'
import spaceWrapSrc from './examples/space/Wrap.vue?raw'
import GridBasic from './examples/grid/Basic.vue'
import gridBasicSrc from './examples/grid/Basic.vue?raw'
import GridGutter from './examples/grid/Gutter.vue'
import gridGutterSrc from './examples/grid/Gutter.vue?raw'
import GridOffset from './examples/grid/Offset.vue'
import gridOffsetSrc from './examples/grid/Offset.vue?raw'
import GridJustify from './examples/grid/Justify.vue'
import gridJustifySrc from './examples/grid/Justify.vue?raw'
import GridAlign from './examples/grid/Align.vue'
import gridAlignSrc from './examples/grid/Align.vue?raw'
import GridResponsive from './examples/grid/Responsive.vue'
import gridResponsiveSrc from './examples/grid/Responsive.vue?raw'
import GridNested from './examples/grid/Nested.vue'
import gridNestedSrc from './examples/grid/Nested.vue?raw'
import GridFlex from './examples/grid/Flex.vue'
import gridFlexSrc from './examples/grid/Flex.vue?raw'
import GridOrder from './examples/grid/Order.vue'
import gridOrderSrc from './examples/grid/Order.vue?raw'
import GridWrap from './examples/grid/Wrap.vue'
import gridWrapSrc from './examples/grid/Wrap.vue?raw'
import GridColumns from './examples/grid/Columns.vue'
import gridColumnsSrc from './examples/grid/Columns.vue?raw'
import LayoutBasic from './examples/layout/Basic.vue'
import layoutBasicSrc from './examples/layout/Basic.vue?raw'
import LayoutSider from './examples/layout/Sider.vue'
import layoutSiderSrc from './examples/layout/Sider.vue?raw'
import LayoutNested from './examples/layout/Nested.vue'
import layoutNestedSrc from './examples/layout/Nested.vue?raw'
import LayoutHeaderSider from './examples/layout/HeaderSider.vue'
import layoutHeaderSiderSrc from './examples/layout/HeaderSider.vue?raw'
import LayoutCollapsible from './examples/layout/Collapsible.vue'
import layoutCollapsibleSrc from './examples/layout/Collapsible.vue?raw'
import LayoutCustomTrigger from './examples/layout/CustomTrigger.vue'
import layoutCustomTriggerSrc from './examples/layout/CustomTrigger.vue?raw'
import LayoutSize from './examples/layout/Size.vue'
import layoutSizeSrc from './examples/layout/Size.vue?raw'
import LayoutTheme from './examples/layout/Theme.vue'
import layoutThemeSrc from './examples/layout/Theme.vue?raw'
import LayoutPlacement from './examples/layout/Placement.vue'
import layoutPlacementSrc from './examples/layout/Placement.vue?raw'
import LayoutResponsive from './examples/layout/Responsive.vue'
import layoutResponsiveSrc from './examples/layout/Responsive.vue?raw'
import LayoutSticky from './examples/layout/Sticky.vue'
import layoutStickySrc from './examples/layout/Sticky.vue?raw'
import LayoutOverlay from './examples/layout/Overlay.vue'
import layoutOverlaySrc from './examples/layout/Overlay.vue?raw'
import MenuBasic from './examples/menu/Basic.vue'
import menuBasicSrc from './examples/menu/Basic.vue?raw'
import MenuHorizontal from './examples/menu/Horizontal.vue'
import menuHorizontalSrc from './examples/menu/Horizontal.vue?raw'
import MenuVertical from './examples/menu/Vertical.vue'
import menuVerticalSrc from './examples/menu/Vertical.vue?raw'
import MenuCollapse from './examples/menu/Collapse.vue'
import menuCollapseSrc from './examples/menu/Collapse.vue?raw'
import MenuAccordion from './examples/menu/Accordion.vue'
import menuAccordionSrc from './examples/menu/Accordion.vue?raw'
import MenuGroup from './examples/menu/Group.vue'
import menuGroupSrc from './examples/menu/Group.vue?raw'
import MenuTheme from './examples/menu/Theme.vue'
import menuThemeSrc from './examples/menu/Theme.vue?raw'
import MenuColor from './examples/menu/Color.vue'
import menuColorSrc from './examples/menu/Color.vue?raw'
import MenuDisabled from './examples/menu/Disabled.vue'
import menuDisabledSrc from './examples/menu/Disabled.vue?raw'
import MenuSlot from './examples/menu/Slot.vue'
import menuSlotSrc from './examples/menu/Slot.vue?raw'
import MenuIndent from './examples/menu/Indent.vue'
import menuIndentSrc from './examples/menu/Indent.vue?raw'
import MenuSider from './examples/menu/Sider.vue'
import menuSiderSrc from './examples/menu/Sider.vue?raw'
import NavbarBasic from './examples/navbar/Basic.vue'
import navbarBasicSrc from './examples/navbar/Basic.vue?raw'
import NavbarExtra from './examples/navbar/Extra.vue'
import navbarExtraSrc from './examples/navbar/Extra.vue?raw'
import NavbarMenu from './examples/navbar/Menu.vue'
import navbarMenuSrc from './examples/navbar/Menu.vue?raw'
import NavbarGhost from './examples/navbar/Ghost.vue'
import navbarGhostSrc from './examples/navbar/Ghost.vue?raw'
import NavbarTheme from './examples/navbar/Theme.vue'
import navbarThemeSrc from './examples/navbar/Theme.vue?raw'
import NavbarLayout from './examples/navbar/Layout.vue'
import navbarLayoutSrc from './examples/navbar/Layout.vue?raw'
import BreadcrumbBasic from './examples/breadcrumb/Basic.vue'
import breadcrumbBasicSrc from './examples/breadcrumb/Basic.vue?raw'
import BreadcrumbSeparator from './examples/breadcrumb/Separator.vue'
import breadcrumbSeparatorSrc from './examples/breadcrumb/Separator.vue?raw'
import BreadcrumbSeparatorIcon from './examples/breadcrumb/SeparatorIcon.vue'
import breadcrumbSeparatorIconSrc from './examples/breadcrumb/SeparatorIcon.vue?raw'
import BreadcrumbIcon from './examples/breadcrumb/Icon.vue'
import breadcrumbIconSrc from './examples/breadcrumb/Icon.vue?raw'
import BreadcrumbDropdown from './examples/breadcrumb/Dropdown.vue'
import breadcrumbDropdownSrc from './examples/breadcrumb/Dropdown.vue?raw'
import BreadcrumbOverflow from './examples/breadcrumb/Overflow.vue'
import breadcrumbOverflowSrc from './examples/breadcrumb/Overflow.vue?raw'
import BreadcrumbSize from './examples/breadcrumb/Size.vue'
import breadcrumbSizeSrc from './examples/breadcrumb/Size.vue?raw'
import BreadcrumbSlot from './examples/breadcrumb/Slot.vue'
import breadcrumbSlotSrc from './examples/breadcrumb/Slot.vue?raw'
import BreadcrumbLayout from './examples/breadcrumb/Layout.vue'
import breadcrumbLayoutSrc from './examples/breadcrumb/Layout.vue?raw'
import TabsBasic from './examples/tabs/Basic.vue'
import tabsBasicSrc from './examples/tabs/Basic.vue?raw'
import TabsSlot from './examples/tabs/Slot.vue'
import tabsSlotSrc from './examples/tabs/Slot.vue?raw'
import TabsType from './examples/tabs/Type.vue'
import tabsTypeSrc from './examples/tabs/Type.vue?raw'
import TabsPosition from './examples/tabs/Position.vue'
import tabsPositionSrc from './examples/tabs/Position.vue?raw'
import TabsEditable from './examples/tabs/Editable.vue'
import tabsEditableSrc from './examples/tabs/Editable.vue?raw'
import TabsDisabled from './examples/tabs/Disabled.vue'
import tabsDisabledSrc from './examples/tabs/Disabled.vue?raw'
import TabsStretch from './examples/tabs/Stretch.vue'
import tabsStretchSrc from './examples/tabs/Stretch.vue?raw'
import TabsExtra from './examples/tabs/Extra.vue'
import tabsExtraSrc from './examples/tabs/Extra.vue?raw'
import TabsGutter from './examples/tabs/Gutter.vue'
import tabsGutterSrc from './examples/tabs/Gutter.vue?raw'
import TabsSize from './examples/tabs/Size.vue'
import tabsSizeSrc from './examples/tabs/Size.vue?raw'
import TabsIcon from './examples/tabs/Icon.vue'
import tabsIconSrc from './examples/tabs/Icon.vue?raw'
import TabsLazy from './examples/tabs/Lazy.vue'
import tabsLazySrc from './examples/tabs/Lazy.vue?raw'
import TabsBeforeLeave from './examples/tabs/BeforeLeave.vue'
import tabsBeforeLeaveSrc from './examples/tabs/BeforeLeave.vue?raw'
import TabsCentered from './examples/tabs/Centered.vue'
import tabsCenteredSrc from './examples/tabs/Centered.vue?raw'
import TabsOverflow from './examples/tabs/Overflow.vue'
import tabsOverflowSrc from './examples/tabs/Overflow.vue?raw'
import ModalBasic from './examples/modal/Basic.vue'
import modalBasicSrc from './examples/modal/Basic.vue?raw'
import ModalFooter from './examples/modal/Footer.vue'
import modalFooterSrc from './examples/modal/Footer.vue?raw'
import ModalBody from './examples/modal/Body.vue'
import modalBodySrc from './examples/modal/Body.vue?raw'
import ModalActions from './examples/modal/Actions.vue'
import modalActionsSrc from './examples/modal/Actions.vue?raw'
import ModalSlot from './examples/modal/Slot.vue'
import modalSlotSrc from './examples/modal/Slot.vue?raw'
import ModalSize from './examples/modal/Size.vue'
import modalSizeSrc from './examples/modal/Size.vue?raw'
import ModalPlacement from './examples/modal/Placement.vue'
import modalPlacementSrc from './examples/modal/Placement.vue?raw'
import ModalFullscreen from './examples/modal/Fullscreen.vue'
import modalFullscreenSrc from './examples/modal/Fullscreen.vue?raw'
import ModalClose from './examples/modal/Close.vue'
import modalCloseSrc from './examples/modal/Close.vue?raw'
import ModalLoading from './examples/modal/Loading.vue'
import modalLoadingSrc from './examples/modal/Loading.vue?raw'
import ModalBeforeClose from './examples/modal/BeforeClose.vue'
import modalBeforeCloseSrc from './examples/modal/BeforeClose.vue?raw'
import ModalDraggable from './examples/modal/Draggable.vue'
import modalDraggableSrc from './examples/modal/Draggable.vue?raw'
import ModalDestroy from './examples/modal/Destroy.vue'
import modalDestroySrc from './examples/modal/Destroy.vue?raw'
import ModalScroll from './examples/modal/Scroll.vue'
import modalScrollSrc from './examples/modal/Scroll.vue?raw'
import ModalNested from './examples/modal/Nested.vue'
import modalNestedSrc from './examples/modal/Nested.vue?raw'
import ModalColor from './examples/modal/Color.vue'
import modalColorSrc from './examples/modal/Color.vue?raw'
import ModalHeader from './examples/modal/Header.vue'
import modalHeaderSrc from './examples/modal/Header.vue?raw'
import AlertBasic from './examples/alert/Basic.vue'
import alertBasicSrc from './examples/alert/Basic.vue?raw'
import AlertClosable from './examples/alert/Closable.vue'
import alertClosableSrc from './examples/alert/Closable.vue?raw'
import AlertBanner from './examples/alert/Banner.vue'
import alertBannerSrc from './examples/alert/Banner.vue?raw'
import AlertTitle from './examples/alert/Title.vue'
import alertTitleSrc from './examples/alert/Title.vue?raw'
import TooltipBasic from './examples/tooltip/Basic.vue'
import tooltipBasicSrc from './examples/tooltip/Basic.vue?raw'
import TooltipDisabled from './examples/tooltip/Disabled.vue'
import tooltipDisabledSrc from './examples/tooltip/Disabled.vue?raw'
import TooltipDelay from './examples/tooltip/Delay.vue'
import tooltipDelaySrc from './examples/tooltip/Delay.vue?raw'
import TooltipContent from './examples/tooltip/Content.vue'
import tooltipContentSrc from './examples/tooltip/Content.vue?raw'
import MessageBasic from './examples/message/Basic.vue'
import messageBasicSrc from './examples/message/Basic.vue?raw'
import MessageClosable from './examples/message/Closable.vue'
import messageClosableSrc from './examples/message/Closable.vue?raw'
import MessageDuration from './examples/message/Duration.vue'
import messageDurationSrc from './examples/message/Duration.vue?raw'
import MessageCustom from './examples/message/Custom.vue'
import messageCustomSrc from './examples/message/Custom.vue?raw'
import MessageClose from './examples/message/Close.vue'
import messageCloseSrc from './examples/message/Close.vue?raw'
import ConfigBasic from './examples/config-provider/Basic.vue'
import configBasicSrc from './examples/config-provider/Basic.vue?raw'
import ThemeToggleBasic from './examples/theme-toggle/Basic.vue'
import themeToggleBasicSrc from './examples/theme-toggle/Basic.vue?raw'
import ThemeToggleModes from './examples/theme-toggle/Modes.vue'
import themeToggleModesSrc from './examples/theme-toggle/Modes.vue?raw'
import ThemeToggleSize from './examples/theme-toggle/Size.vue'
import themeToggleSizeSrc from './examples/theme-toggle/Size.vue?raw'
import ThemeToggleRound from './examples/theme-toggle/Round.vue'
import themeToggleRoundSrc from './examples/theme-toggle/Round.vue?raw'
import ThemeToggleDisabled from './examples/theme-toggle/Disabled.vue'
import themeToggleDisabledSrc from './examples/theme-toggle/Disabled.vue?raw'
import ThemeToggleDuration from './examples/theme-toggle/Duration.vue'
import themeToggleDurationSrc from './examples/theme-toggle/Duration.vue?raw'
import ThemeToggleCustom from './examples/theme-toggle/Custom.vue'
import themeToggleCustomSrc from './examples/theme-toggle/Custom.vue?raw'
import ThemeToggleNotes from './examples/theme-toggle/Notes.vue'
import BackTopBasic from './examples/backtop/Basic.vue'
import backTopBasicSrc from './examples/backtop/Basic.vue?raw'
import BackTopHeight from './examples/backtop/Height.vue'
import backTopHeightSrc from './examples/backtop/Height.vue?raw'
import BackTopPosition from './examples/backtop/Position.vue'
import backTopPositionSrc from './examples/backtop/Position.vue?raw'
import BackTopCustom from './examples/backtop/Custom.vue'
import backTopCustomSrc from './examples/backtop/Custom.vue?raw'
import PaginationBasic from './examples/pagination/Basic.vue'
import paginationBasicSrc from './examples/pagination/Basic.vue?raw'
import PaginationSizes from './examples/pagination/Sizes.vue'
import paginationSizesSrc from './examples/pagination/Sizes.vue?raw'
import PaginationJumper from './examples/pagination/Jumper.vue'
import paginationJumperSrc from './examples/pagination/Jumper.vue?raw'
import PaginationSimple from './examples/pagination/Simple.vue'
import paginationSimpleSrc from './examples/pagination/Simple.vue?raw'
import PaginationSize from './examples/pagination/Size.vue'
import paginationSizeSrc from './examples/pagination/Size.vue?raw'
import PaginationDisabled from './examples/pagination/Disabled.vue'
import paginationDisabledSrc from './examples/pagination/Disabled.vue?raw'
import PaginationDisplay from './examples/pagination/Display.vue'
import paginationDisplaySrc from './examples/pagination/Display.vue?raw'
import PaginationHide from './examples/pagination/Hide.vue'
import paginationHideSrc from './examples/pagination/Hide.vue?raw'
import TableBasic from './examples/table/Basic.vue'
import tableBasicSrc from './examples/table/Basic.vue?raw'
import TableAlign from './examples/table/Align.vue'
import tableAlignSrc from './examples/table/Align.vue?raw'
import TableSelection from './examples/table/Selection.vue'
import tableSelectionSrc from './examples/table/Selection.vue?raw'
import TableRadio from './examples/table/Radio.vue'
import tableRadioSrc from './examples/table/Radio.vue?raw'
import TableBorder from './examples/table/Border.vue'
import tableBorderSrc from './examples/table/Border.vue?raw'
import TableSort from './examples/table/Sort.vue'
import tableSortSrc from './examples/table/Sort.vue?raw'
import TableFilter from './examples/table/Filter.vue'
import tableFilterSrc from './examples/table/Filter.vue?raw'
import TableFixed from './examples/table/Fixed.vue'
import tableFixedSrc from './examples/table/Fixed.vue?raw'
import TableGroup from './examples/table/Group.vue'
import tableGroupSrc from './examples/table/Group.vue?raw'
import TableExpand from './examples/table/Expand.vue'
import tableExpandSrc from './examples/table/Expand.vue?raw'
import TableTree from './examples/table/Tree.vue'
import tableTreeSrc from './examples/table/Tree.vue?raw'
import TableSpan from './examples/table/Span.vue'
import tableSpanSrc from './examples/table/Span.vue?raw'
import TableVirtual from './examples/table/Virtual.vue'
import tableVirtualSrc from './examples/table/Virtual.vue?raw'
import TableSummary from './examples/table/Summary.vue'
import tableSummarySrc from './examples/table/Summary.vue?raw'
import TableLoading from './examples/table/Loading.vue'
import tableLoadingSrc from './examples/table/Loading.vue?raw'
import TableSize from './examples/table/Size.vue'
import tableSizeSrc from './examples/table/Size.vue?raw'
import TableToolbar from './examples/table/Toolbar.vue'
import tableToolbarSrc from './examples/table/Toolbar.vue?raw'
import TableHighlight from './examples/table/Highlight.vue'
import tableHighlightSrc from './examples/table/Highlight.vue?raw'
import TableOverflow from './examples/table/Overflow.vue'
import tableOverflowSrc from './examples/table/Overflow.vue?raw'
import TableIndex from './examples/table/Index.vue'
import tableIndexSrc from './examples/table/Index.vue?raw'
import TableResize from './examples/table/Resize.vue'
import tableResizeSrc from './examples/table/Resize.vue?raw'
import TimelineBasic from './examples/timeline/Basic.vue'
import timelineBasicSrc from './examples/timeline/Basic.vue?raw'
import TimelineMode from './examples/timeline/Mode.vue'
import timelineModeSrc from './examples/timeline/Mode.vue?raw'
import TimelineNode from './examples/timeline/Node.vue'
import timelineNodeSrc from './examples/timeline/Node.vue?raw'
import TimelineHorizontal from './examples/timeline/Horizontal.vue'
import timelineHorizontalSrc from './examples/timeline/Horizontal.vue?raw'
import TimelineReverse from './examples/timeline/Reverse.vue'
import timelineReverseSrc from './examples/timeline/Reverse.vue?raw'
import TimelinePending from './examples/timeline/Pending.vue'
import timelinePendingSrc from './examples/timeline/Pending.vue?raw'
import TimelineSize from './examples/timeline/Size.vue'
import timelineSizeSrc from './examples/timeline/Size.vue?raw'
import TimelineSlot from './examples/timeline/Slot.vue'
import timelineSlotSrc from './examples/timeline/Slot.vue?raw'
import TimelineStatus from './examples/timeline/Status.vue'
import timelineStatusSrc from './examples/timeline/Status.vue?raw'

export interface DemoEntry {
  title: string
  component: Component
  source: string
}

export const notes: Record<string, Component> = {
  'theme-toggle': ThemeToggleNotes,
}

export const demos: Record<string, DemoEntry[]> = {
  ...formDemos,
  ...dateDemos,
  ...displayDemos,
  ...layoutDemos,
  ...tier1Demos,
  ...tier2Demos,
  ...tier3Demos,
  button: [
    { title: '基础用法', component: ButtonBasic, source: buttonBasicSrc },
    { title: '不同类型', component: ButtonTypes, source: buttonTypesSrc },
    { title: '朴素按钮', component: ButtonPlain, source: buttonPlainSrc },
    { title: '文字按钮', component: ButtonText, source: buttonTextSrc },
    { title: '虚线按钮', component: ButtonDashed, source: buttonDashedSrc },
    { title: '不同尺寸', component: ButtonSize, source: buttonSizeSrc },
    { title: '圆角', component: ButtonRound, source: buttonRoundSrc },
    { title: '圆形', component: ButtonCircle, source: buttonCircleSrc },
    { title: '块级', component: ButtonBlock, source: buttonBlockSrc },
    { title: '图标', component: ButtonIcon, source: buttonIconSrc },
    { title: '加载', component: ButtonLoading, source: buttonLoadingSrc },
    { title: '禁用', component: ButtonDisabled, source: buttonDisabledSrc },
  ],
  icon: [
    { title: '图标列表', component: IconBasic, source: iconBasicSrc },
    { title: '不同尺寸', component: IconSize, source: iconSizeSrc },
    { title: '自定义颜色', component: IconColor, source: iconColorSrc },
    { title: '旋转', component: IconSpin, source: iconSpinSrc },
  ],
  link: [
    { title: '基础用法', component: LinkBasic, source: linkBasicSrc },
    { title: '不同类型', component: LinkTypes, source: linkTypesSrc },
    { title: '下划线', component: LinkUnderline, source: linkUnderlineSrc },
    { title: '悬停颜色', component: LinkHoverColor, source: linkHoverColorSrc },
    { title: '自定义颜色', component: LinkColor, source: linkColorSrc },
    { title: '不同尺寸', component: LinkSize, source: linkSizeSrc },
    { title: '图标', component: LinkIcon, source: linkIconSrc },
    { title: '禁用', component: LinkDisabled, source: linkDisabledSrc },
  ],
  typography: [
    { title: '基础用法', component: TypographyBasic, source: typographyBasicSrc },
    { title: '标题级别', component: TypographyTitle, source: typographyTitleSrc },
    { title: '文本类型', component: TypographyTypes, source: typographyTypesSrc },
    { title: '文本尺寸', component: TypographySize, source: typographySizeSrc },
    { title: '文本修饰', component: TypographyMark, source: typographyMarkSrc },
    { title: '省略', component: TypographyEllipsis, source: typographyEllipsisSrc },
  ],
  divider: [
    { title: '基础用法', component: DividerBasic, source: dividerBasicSrc },
    { title: '垂直分割', component: DividerVertical, source: dividerVerticalSrc },
    { title: '虚线', component: DividerDashed, source: dividerDashedSrc },
    { title: '文字位置', component: DividerPosition, source: dividerPositionSrc },
  ],
  space: [
    { title: '基础用法', component: SpaceBasic, source: spaceBasicSrc },
    { title: '排列方向', component: SpaceDirection, source: spaceDirectionSrc },
    { title: '间距', component: SpaceSize, source: spaceSizeSrc },
    { title: '对齐', component: SpaceAlign, source: spaceAlignSrc },
    { title: '换行', component: SpaceWrap, source: spaceWrapSrc },
  ],
  grid: [
    { title: '基础栏数', component: GridBasic, source: gridBasicSrc },
    { title: '区块间隔', component: GridGutter, source: gridGutterSrc },
    { title: '左右偏移', component: GridOffset, source: gridOffsetSrc },
    { title: '水平对齐', component: GridJustify, source: gridJustifySrc },
    { title: '垂直对齐', component: GridAlign, source: gridAlignSrc },
    { title: '响应式', component: GridResponsive, source: gridResponsiveSrc },
    { title: '栅格嵌套', component: GridNested, source: gridNestedSrc },
    { title: 'Flex 填充', component: GridFlex, source: gridFlexSrc },
    { title: '排序与推移', component: GridOrder, source: gridOrderSrc },
    { title: '换行', component: GridWrap, source: gridWrapSrc },
    { title: '自定义栏数', component: GridColumns, source: gridColumnsSrc },
  ],
  layout: [
    { title: '基础结构', component: LayoutBasic, source: layoutBasicSrc },
    { title: '侧栏', component: LayoutSider, source: layoutSiderSrc },
    { title: '侧栏通高', component: LayoutNested, source: layoutNestedSrc },
    { title: '页头通栏', component: LayoutHeaderSider, source: layoutHeaderSiderSrc },
    { title: '可折叠', component: LayoutCollapsible, source: layoutCollapsibleSrc },
    { title: '自定义触发', component: LayoutCustomTrigger, source: layoutCustomTriggerSrc },
    { title: '尺寸', component: LayoutSize, source: layoutSizeSrc },
    { title: '浅色与深色', component: LayoutTheme, source: layoutThemeSrc },
    { title: '右侧侧栏', component: LayoutPlacement, source: layoutPlacementSrc },
    { title: '响应式', component: LayoutResponsive, source: layoutResponsiveSrc },
    { title: '吸顶页头', component: LayoutSticky, source: layoutStickySrc },
    { title: '覆盖式侧栏', component: LayoutOverlay, source: layoutOverlaySrc },
  ],
  menu: [
    { title: '内嵌菜单', component: MenuBasic, source: menuBasicSrc },
    { title: '水平菜单', component: MenuHorizontal, source: menuHorizontalSrc },
    { title: '垂直菜单', component: MenuVertical, source: menuVerticalSrc },
    { title: '收起', component: MenuCollapse, source: menuCollapseSrc },
    { title: '手风琴', component: MenuAccordion, source: menuAccordionSrc },
    { title: '分组与分割', component: MenuGroup, source: menuGroupSrc },
    { title: '浅色与深色', component: MenuTheme, source: menuThemeSrc },
    { title: '颜色', component: MenuColor, source: menuColorSrc },
    { title: '禁用与危险', component: MenuDisabled, source: menuDisabledSrc },
    { title: '插槽结构', component: MenuSlot, source: menuSlotSrc },
    { title: '缩进', component: MenuIndent, source: menuIndentSrc },
    { title: '侧栏中使用', component: MenuSider, source: menuSiderSrc },
  ],
  navbar: [
    { title: '基础用法', component: NavbarBasic, source: navbarBasicSrc },
    { title: '品牌与操作', component: NavbarExtra, source: navbarExtraSrc },
    { title: '嵌入水平菜单', component: NavbarMenu, source: navbarMenuSrc },
    { title: '透明', component: NavbarGhost, source: navbarGhostSrc },
    { title: '深色', component: NavbarTheme, source: navbarThemeSrc },
    { title: '在布局中使用', component: NavbarLayout, source: navbarLayoutSrc },
  ],
  breadcrumb: [
    { title: '基础用法', component: BreadcrumbBasic, source: breadcrumbBasicSrc },
    { title: '分隔符', component: BreadcrumbSeparator, source: breadcrumbSeparatorSrc },
    { title: '图标分隔', component: BreadcrumbSeparatorIcon, source: breadcrumbSeparatorIconSrc },
    { title: '图标', component: BreadcrumbIcon, source: breadcrumbIconSrc },
    { title: '下拉子项', component: BreadcrumbDropdown, source: breadcrumbDropdownSrc },
    { title: '溢出折叠', component: BreadcrumbOverflow, source: breadcrumbOverflowSrc },
    { title: '不同尺寸', component: BreadcrumbSize, source: breadcrumbSizeSrc },
    { title: '插槽结构', component: BreadcrumbSlot, source: breadcrumbSlotSrc },
    { title: '在布局中使用', component: BreadcrumbLayout, source: breadcrumbLayoutSrc },
  ],
  tabs: [
    { title: '基础用法', component: TabsBasic, source: tabsBasicSrc },
    { title: '插槽结构', component: TabsSlot, source: tabsSlotSrc },
    { title: '样式', component: TabsType, source: tabsTypeSrc },
    { title: '位置', component: TabsPosition, source: tabsPositionSrc },
    { title: '可编辑', component: TabsEditable, source: tabsEditableSrc },
    { title: '禁用', component: TabsDisabled, source: tabsDisabledSrc },
    { title: '拉伸', component: TabsStretch, source: tabsStretchSrc },
    { title: '额外操作', component: TabsExtra, source: tabsExtraSrc },
    { title: '间距', component: TabsGutter, source: tabsGutterSrc },
    { title: '不同尺寸', component: TabsSize, source: tabsSizeSrc },
    { title: '图标', component: TabsIcon, source: tabsIconSrc },
    { title: '延迟渲染', component: TabsLazy, source: tabsLazySrc },
    { title: '切换前确认', component: TabsBeforeLeave, source: tabsBeforeLeaveSrc },
    { title: '居中', component: TabsCentered, source: tabsCenteredSrc },
    { title: '溢出滚动', component: TabsOverflow, source: tabsOverflowSrc },
  ],
  modal: [
    { title: '基础用法', component: ModalBasic, source: modalBasicSrc },
    { title: '底部按钮', component: ModalFooter, source: modalFooterSrc },
    { title: '自定义主体', component: ModalBody, source: modalBodySrc },
    { title: '自定义按钮', component: ModalActions, source: modalActionsSrc },
    { title: '自定义底部', component: ModalSlot, source: modalSlotSrc },
    { title: '尺寸', component: ModalSize, source: modalSizeSrc },
    { title: '位置', component: ModalPlacement, source: modalPlacementSrc },
    { title: '全屏', component: ModalFullscreen, source: modalFullscreenSrc },
    { title: '关闭方式', component: ModalClose, source: modalCloseSrc },
    { title: '加载', component: ModalLoading, source: modalLoadingSrc },
    { title: '关闭前确认', component: ModalBeforeClose, source: modalBeforeCloseSrc },
    { title: '拖拽', component: ModalDraggable, source: modalDraggableSrc },
    { title: '关闭后销毁', component: ModalDestroy, source: modalDestroySrc },
    { title: '内容滚动', component: ModalScroll, source: modalScrollSrc },
    { title: '多层', component: ModalNested, source: modalNestedSrc },
    { title: '遮罩颜色', component: ModalColor, source: modalColorSrc },
    { title: '标题栏', component: ModalHeader, source: modalHeaderSrc },
  ],
  alert: [
    { title: '提示类型', component: AlertBasic, source: alertBasicSrc },
    { title: '可关闭', component: AlertClosable, source: alertClosableSrc },
    { title: '通栏', component: AlertBanner, source: alertBannerSrc },
    { title: '自定义标题', component: AlertTitle, source: alertTitleSrc },
  ],
  tooltip: [
    { title: '不同位置', component: TooltipBasic, source: tooltipBasicSrc },
    { title: '禁用', component: TooltipDisabled, source: tooltipDisabledSrc },
    { title: '延迟', component: TooltipDelay, source: tooltipDelaySrc },
    { title: '自定义内容', component: TooltipContent, source: tooltipContentSrc },
  ],
  timeline: [
    { title: '基础用法', component: TimelineBasic, source: timelineBasicSrc },
    { title: '位置', component: TimelineMode, source: timelineModeSrc },
    { title: '节点', component: TimelineNode, source: timelineNodeSrc },
    { title: '横向', component: TimelineHorizontal, source: timelineHorizontalSrc },
    { title: '倒序', component: TimelineReverse, source: timelineReverseSrc },
    { title: '尾节点', component: TimelinePending, source: timelinePendingSrc },
    { title: '不同尺寸', component: TimelineSize, source: timelineSizeSrc },
    { title: '插槽', component: TimelineSlot, source: timelineSlotSrc },
    { title: '状态标签', component: TimelineStatus, source: timelineStatusSrc },
  ],
  message: [
    { title: '基础用法', component: MessageBasic, source: messageBasicSrc },
    { title: '可关闭', component: MessageClosable, source: messageClosableSrc },
    { title: '显示时长', component: MessageDuration, source: messageDurationSrc },
    { title: '自定义图标与颜色', component: MessageCustom, source: messageCustomSrc },
    { title: '手动关闭', component: MessageClose, source: messageCloseSrc },
  ],
  'config-provider': [{ title: '全局尺寸', component: ConfigBasic, source: configBasicSrc }],
  switch: [
    { title: '基础用法', component: SwitchBasic, source: switchBasicSrc },
    { title: '不同尺寸', component: SwitchSize, source: switchSizeSrc },
    { title: '禁用与加载', component: SwitchState, source: switchStateSrc },
    { title: '自定义颜色', component: SwitchColor, source: switchColorSrc },
  ],
  slider: [
    { title: '基础用法', component: SliderBasic, source: sliderBasicSrc },
    { title: '步进与间断点', component: SliderStep, source: sliderStepSrc },
    { title: '范围选择', component: SliderRange, source: sliderRangeSrc },
    { title: '竖向', component: SliderVertical, source: sliderVerticalSrc },
    { title: '禁用', component: SliderDisabled, source: sliderDisabledSrc },
    { title: '刻度标记', component: SliderMarks, source: sliderMarksSrc },
    { title: '提示', component: SliderTooltip, source: sliderTooltipSrc },
    { title: '不同尺寸', component: SliderSize, source: sliderSizeSrc },
  ],
  'theme-toggle': [
    { title: '基础用法', component: ThemeToggleBasic, source: themeToggleBasicSrc },
    { title: '过渡模式', component: ThemeToggleModes, source: themeToggleModesSrc },
    { title: '不同尺寸', component: ThemeToggleSize, source: themeToggleSizeSrc },
    { title: '圆形', component: ThemeToggleRound, source: themeToggleRoundSrc },
    { title: '禁用', component: ThemeToggleDisabled, source: themeToggleDisabledSrc },
    { title: '过渡时长', component: ThemeToggleDuration, source: themeToggleDurationSrc },
    { title: '自定义内容', component: ThemeToggleCustom, source: themeToggleCustomSrc },
  ],
  backtop: [
    { title: '基础用法', component: BackTopBasic, source: backTopBasicSrc },
    { title: '显示高度', component: BackTopHeight, source: backTopHeightSrc },
    { title: '位置', component: BackTopPosition, source: backTopPositionSrc },
    { title: '自定义内容', component: BackTopCustom, source: backTopCustomSrc },
  ],
  pagination: [
    { title: '基础用法', component: PaginationBasic, source: paginationBasicSrc },
    { title: '每页条数档位', component: PaginationSizes, source: paginationSizesSrc },
    { title: '页码跳转', component: PaginationJumper, source: paginationJumperSrc },
    { title: '简洁模式', component: PaginationSimple, source: paginationSimpleSrc },
    { title: '不同尺寸', component: PaginationSize, source: paginationSizeSrc },
    { title: '禁用', component: PaginationDisabled, source: paginationDisabledSrc },
    { title: '总条数与档位选择', component: PaginationDisplay, source: paginationDisplaySrc },
    { title: '仅一页时隐藏', component: PaginationHide, source: paginationHideSrc },
  ],
  table: [
    { title: '基础用法', component: TableBasic, source: tableBasicSrc },
    { title: '对齐方式', component: TableAlign, source: tableAlignSrc },
    { title: '勾选与固定操作列', component: TableSelection, source: tableSelectionSrc },
    { title: '单选', component: TableRadio, source: tableRadioSrc },
    { title: '边框与斑马纹', component: TableBorder, source: tableBorderSrc },
    { title: '排序', component: TableSort, source: tableSortSrc },
    { title: '筛选', component: TableFilter, source: tableFilterSrc },
    { title: '固定表头与列', component: TableFixed, source: tableFixedSrc },
    { title: '表头分组', component: TableGroup, source: tableGroupSrc },
    { title: '展开行', component: TableExpand, source: tableExpandSrc },
    { title: '树形数据', component: TableTree, source: tableTreeSrc },
    { title: '合并单元格', component: TableSpan, source: tableSpanSrc },
    { title: '虚拟滚动', component: TableVirtual, source: tableVirtualSrc },
    { title: '合计与分页', component: TableSummary, source: tableSummarySrc },
    { title: '加载与空状态', component: TableLoading, source: tableLoadingSrc },
    { title: '不同尺寸', component: TableSize, source: tableSizeSrc },
    { title: '工具栏', component: TableToolbar, source: tableToolbarSrc },
    { title: '当前行高亮', component: TableHighlight, source: tableHighlightSrc },
    { title: '省略与提示', component: TableOverflow, source: tableOverflowSrc },
    { title: '序号列', component: TableIndex, source: tableIndexSrc },
    { title: '拖拽列宽', component: TableResize, source: tableResizeSrc },
  ],
}
