import type { DemoEntry } from './demos'
import FlexBasic from './examples/flex/Basic.vue'
import flexBasicSrc from './examples/flex/Basic.vue?raw'
import FlexDirection from './examples/flex/Direction.vue'
import flexDirectionSrc from './examples/flex/Direction.vue?raw'
import FlexJustify from './examples/flex/Justify.vue'
import flexJustifySrc from './examples/flex/Justify.vue?raw'
import FlexAlign from './examples/flex/Align.vue'
import flexAlignSrc from './examples/flex/Align.vue?raw'
import FlexGap from './examples/flex/Gap.vue'
import flexGapSrc from './examples/flex/Gap.vue?raw'
import FlexWrap from './examples/flex/Wrap.vue'
import flexWrapSrc from './examples/flex/Wrap.vue?raw'
import FlexFill from './examples/flex/Fill.vue'
import flexFillSrc from './examples/flex/Fill.vue?raw'
import FlexInline from './examples/flex/Inline.vue'
import flexInlineSrc from './examples/flex/Inline.vue?raw'
import SplitterBasic from './examples/splitter/Basic.vue'
import splitterBasicSrc from './examples/splitter/Basic.vue?raw'
import SplitterVertical from './examples/splitter/Vertical.vue'
import splitterVerticalSrc from './examples/splitter/Vertical.vue?raw'
import SplitterNested from './examples/splitter/Nested.vue'
import splitterNestedSrc from './examples/splitter/Nested.vue?raw'
import SplitterCollapsible from './examples/splitter/Collapsible.vue'
import splitterCollapsibleSrc from './examples/splitter/Collapsible.vue?raw'
import SplitterLimit from './examples/splitter/Limit.vue'
import splitterLimitSrc from './examples/splitter/Limit.vue?raw'
import SplitterDisabled from './examples/splitter/Disabled.vue'
import splitterDisabledSrc from './examples/splitter/Disabled.vue?raw'
import SplitterLazy from './examples/splitter/Lazy.vue'
import splitterLazySrc from './examples/splitter/Lazy.vue?raw'
import AffixBasic from './examples/affix/Basic.vue'
import affixBasicSrc from './examples/affix/Basic.vue?raw'
import AffixBottom from './examples/affix/Bottom.vue'
import affixBottomSrc from './examples/affix/Bottom.vue?raw'
import AffixOffset from './examples/affix/Offset.vue'
import affixOffsetSrc from './examples/affix/Offset.vue?raw'
import AffixTarget from './examples/affix/Target.vue'
import affixTargetSrc from './examples/affix/Target.vue?raw'
import AffixDisabled from './examples/affix/Disabled.vue'
import affixDisabledSrc from './examples/affix/Disabled.vue?raw'
import ScrollbarBasic from './examples/scrollbar/Basic.vue'
import scrollbarBasicSrc from './examples/scrollbar/Basic.vue?raw'
import ScrollbarAlways from './examples/scrollbar/Always.vue'
import scrollbarAlwaysSrc from './examples/scrollbar/Always.vue?raw'
import ScrollbarHorizontal from './examples/scrollbar/Horizontal.vue'
import scrollbarHorizontalSrc from './examples/scrollbar/Horizontal.vue?raw'
import ScrollbarSize from './examples/scrollbar/Size.vue'
import scrollbarSizeSrc from './examples/scrollbar/Size.vue?raw'
import ScrollbarTheme from './examples/scrollbar/Theme.vue'
import scrollbarThemeSrc from './examples/scrollbar/Theme.vue?raw'
import ScrollbarMaxHeight from './examples/scrollbar/MaxHeight.vue'
import scrollbarMaxHeightSrc from './examples/scrollbar/MaxHeight.vue?raw'
import ScrollbarNative from './examples/scrollbar/Native.vue'
import scrollbarNativeSrc from './examples/scrollbar/Native.vue?raw'
import StepsBasic from './examples/steps/Basic.vue'
import stepsBasicSrc from './examples/steps/Basic.vue?raw'
import StepsVertical from './examples/steps/Vertical.vue'
import stepsVerticalSrc from './examples/steps/Vertical.vue?raw'
import StepsStatus from './examples/steps/Status.vue'
import stepsStatusSrc from './examples/steps/Status.vue?raw'
import StepsSimple from './examples/steps/Simple.vue'
import stepsSimpleSrc from './examples/steps/Simple.vue?raw'
import StepsClickable from './examples/steps/Clickable.vue'
import stepsClickableSrc from './examples/steps/Clickable.vue?raw'
import DropdownBasic from './examples/dropdown/Basic.vue'
import dropdownBasicSrc from './examples/dropdown/Basic.vue?raw'
import DropdownTrigger from './examples/dropdown/Trigger.vue'
import dropdownTriggerSrc from './examples/dropdown/Trigger.vue?raw'
import DropdownIcon from './examples/dropdown/Icon.vue'
import dropdownIconSrc from './examples/dropdown/Icon.vue?raw'
import DropdownSlot from './examples/dropdown/Slot.vue'
import dropdownSlotSrc from './examples/dropdown/Slot.vue?raw'
import AnchorBasic from './examples/anchor/Basic.vue'
import anchorBasicSrc from './examples/anchor/Basic.vue?raw'
import AnchorHorizontal from './examples/anchor/Horizontal.vue'
import anchorHorizontalSrc from './examples/anchor/Horizontal.vue?raw'
import OverlayBasic from './examples/overlay/Basic.vue'
import overlayBasicSrc from './examples/overlay/Basic.vue?raw'
import OverlayColor from './examples/overlay/Color.vue'
import overlayColorSrc from './examples/overlay/Color.vue?raw'
import LocaleBasic from './examples/locale/Basic.vue'
import localeBasicSrc from './examples/locale/Basic.vue?raw'

export const layoutDemos: Record<string, DemoEntry[]> = {
  flex: [
    { title: '基础用法', component: FlexBasic, source: flexBasicSrc },
    { title: '排列方向', component: FlexDirection, source: flexDirectionSrc },
    { title: '主轴对齐', component: FlexJustify, source: flexJustifySrc },
    { title: '交叉轴对齐', component: FlexAlign, source: flexAlignSrc },
    { title: '间距', component: FlexGap, source: flexGapSrc },
    { title: '换行', component: FlexWrap, source: flexWrapSrc },
    { title: '占比填充', component: FlexFill, source: flexFillSrc },
    { title: '行内排列', component: FlexInline, source: flexInlineSrc },
  ],
  splitter: [
    { title: '基础用法', component: SplitterBasic, source: splitterBasicSrc },
    { title: '纵向', component: SplitterVertical, source: splitterVerticalSrc },
    { title: '嵌套', component: SplitterNested, source: splitterNestedSrc },
    { title: '可折叠', component: SplitterCollapsible, source: splitterCollapsibleSrc },
    { title: '尺寸限制', component: SplitterLimit, source: splitterLimitSrc },
    { title: '禁用拖拽', component: SplitterDisabled, source: splitterDisabledSrc },
    { title: '延迟拖拽', component: SplitterLazy, source: splitterLazySrc },
  ],
  affix: [
    { title: '基础用法', component: AffixBasic, source: affixBasicSrc },
    { title: '吸底', component: AffixBottom, source: affixBottomSrc },
    { title: '偏移', component: AffixOffset, source: affixOffsetSrc },
    { title: '指定滚动容器', component: AffixTarget, source: affixTargetSrc },
    { title: '禁用', component: AffixDisabled, source: affixDisabledSrc },
  ],
  scrollbar: [
    { title: '基础用法', component: ScrollbarBasic, source: scrollbarBasicSrc },
    { title: '始终显示', component: ScrollbarAlways, source: scrollbarAlwaysSrc },
    { title: '横向滚动', component: ScrollbarHorizontal, source: scrollbarHorizontalSrc },
    { title: '不同尺寸', component: ScrollbarSize, source: scrollbarSizeSrc },
    { title: '深色', component: ScrollbarTheme, source: scrollbarThemeSrc },
    { title: '最大高度', component: ScrollbarMaxHeight, source: scrollbarMaxHeightSrc },
    { title: '原生滚动条', component: ScrollbarNative, source: scrollbarNativeSrc },
  ],
  steps: [
    { title: '基础用法', component: StepsBasic, source: stepsBasicSrc },
    { title: '纵向', component: StepsVertical, source: stepsVerticalSrc },
    { title: '出错状态', component: StepsStatus, source: stepsStatusSrc },
    { title: '简洁', component: StepsSimple, source: stepsSimpleSrc },
    { title: '可点击', component: StepsClickable, source: stepsClickableSrc },
  ],
  dropdown: [
    { title: '基础用法', component: DropdownBasic, source: dropdownBasicSrc },
    { title: '触发方式', component: DropdownTrigger, source: dropdownTriggerSrc },
    { title: '图标', component: DropdownIcon, source: dropdownIconSrc },
    { title: '插槽结构', component: DropdownSlot, source: dropdownSlotSrc },
  ],
  anchor: [
    { title: '基础用法', component: AnchorBasic, source: anchorBasicSrc },
    { title: '横向', component: AnchorHorizontal, source: anchorHorizontalSrc },
  ],
  overlay: [
    { title: '基础用法', component: OverlayBasic, source: overlayBasicSrc },
    { title: '遮罩颜色', component: OverlayColor, source: overlayColorSrc },
  ],
  locale: [
    { title: '语言切换', component: LocaleBasic, source: localeBasicSrc },
  ],
}
