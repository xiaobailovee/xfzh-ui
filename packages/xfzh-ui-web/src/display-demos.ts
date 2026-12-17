import type { DemoEntry } from './demos'
import { tier2ExtraDemos } from './tier2-demos'
import AvatarBasic from './examples/avatar/Basic.vue'
import avatarBasicSrc from './examples/avatar/Basic.vue?raw'
import AvatarTypes from './examples/avatar/Types.vue'
import avatarTypesSrc from './examples/avatar/Types.vue?raw'
import AvatarSize from './examples/avatar/Size.vue'
import avatarSizeSrc from './examples/avatar/Size.vue?raw'
import AvatarShape from './examples/avatar/Shape.vue'
import avatarShapeSrc from './examples/avatar/Shape.vue?raw'
import AvatarFit from './examples/avatar/Fit.vue'
import avatarFitSrc from './examples/avatar/Fit.vue?raw'
import AvatarFallback from './examples/avatar/Fallback.vue'
import avatarFallbackSrc from './examples/avatar/Fallback.vue?raw'
import AvatarGroup from './examples/avatar/Group.vue'
import avatarGroupSrc from './examples/avatar/Group.vue?raw'
import ImageBasic from './examples/image/Basic.vue'
import imageBasicSrc from './examples/image/Basic.vue?raw'
import ImageFit from './examples/image/Fit.vue'
import imageFitSrc from './examples/image/Fit.vue?raw'
import ImageStatus from './examples/image/Status.vue'
import imageStatusSrc from './examples/image/Status.vue?raw'
import ImagePreview from './examples/image/Preview.vue'
import imagePreviewSrc from './examples/image/Preview.vue?raw'
import ImageLazy from './examples/image/Lazy.vue'
import imageLazySrc from './examples/image/Lazy.vue?raw'
import TagBasic from './examples/tag/Basic.vue'
import tagBasicSrc from './examples/tag/Basic.vue?raw'
import TagSize from './examples/tag/Size.vue'
import tagSizeSrc from './examples/tag/Size.vue?raw'
import TagClose from './examples/tag/Close.vue'
import tagCloseSrc from './examples/tag/Close.vue?raw'
import TagDynamic from './examples/tag/Dynamic.vue'
import tagDynamicSrc from './examples/tag/Dynamic.vue?raw'
import BadgeBasic from './examples/badge/Basic.vue'
import badgeBasicSrc from './examples/badge/Basic.vue?raw'
import BadgeMax from './examples/badge/Max.vue'
import badgeMaxSrc from './examples/badge/Max.vue?raw'
import BadgeDot from './examples/badge/Dot.vue'
import badgeDotSrc from './examples/badge/Dot.vue?raw'
import BadgeTypes from './examples/badge/Types.vue'
import badgeTypesSrc from './examples/badge/Types.vue?raw'
import BadgeStandalone from './examples/badge/Standalone.vue'
import badgeStandaloneSrc from './examples/badge/Standalone.vue?raw'
import BadgeRead from './examples/badge/Read.vue'
import badgeReadSrc from './examples/badge/Read.vue?raw'
import EmptyBasic from './examples/empty/Basic.vue'
import emptyBasicSrc from './examples/empty/Basic.vue?raw'
import EmptyCustom from './examples/empty/Custom.vue'
import emptyCustomSrc from './examples/empty/Custom.vue?raw'
import EmptyIcon from './examples/empty/Icon.vue'
import emptyIconSrc from './examples/empty/Icon.vue?raw'
import CollapseBasic from './examples/collapse/Basic.vue'
import collapseBasicSrc from './examples/collapse/Basic.vue?raw'
import CollapseAccordion from './examples/collapse/Accordion.vue'
import collapseAccordionSrc from './examples/collapse/Accordion.vue?raw'
import CollapseDisabled from './examples/collapse/Disabled.vue'
import collapseDisabledSrc from './examples/collapse/Disabled.vue?raw'
import CollapseTitle from './examples/collapse/Title.vue'
import collapseTitleSrc from './examples/collapse/Title.vue?raw'
import PopoverBasic from './examples/popover/Basic.vue'
import popoverBasicSrc from './examples/popover/Basic.vue?raw'
import PopoverTrigger from './examples/popover/Trigger.vue'
import popoverTriggerSrc from './examples/popover/Trigger.vue?raw'
import PopoverPlacement from './examples/popover/Placement.vue'
import popoverPlacementSrc from './examples/popover/Placement.vue?raw'
import PopconfirmBasic from './examples/popconfirm/Basic.vue'
import popconfirmBasicSrc from './examples/popconfirm/Basic.vue?raw'
import CardBasic from './examples/card/Basic.vue'
import cardBasicSrc from './examples/card/Basic.vue?raw'
import CardSimple from './examples/card/Simple.vue'
import cardSimpleSrc from './examples/card/Simple.vue?raw'
import CardShadow from './examples/card/Shadow.vue'
import cardShadowSrc from './examples/card/Shadow.vue?raw'
import CardMedia from './examples/card/Media.vue'
import cardMediaSrc from './examples/card/Media.vue?raw'
import ListBasic from './examples/list/Basic.vue'
import listBasicSrc from './examples/list/Basic.vue?raw'
import ListSize from './examples/list/Size.vue'
import listSizeSrc from './examples/list/Size.vue?raw'
import TreeBasic from './examples/tree/Basic.vue'
import treeBasicSrc from './examples/tree/Basic.vue?raw'
import TreeSelect from './examples/tree/Select.vue'
import treeSelectSrc from './examples/tree/Select.vue?raw'
import TreeCheckable from './examples/tree/Checkable.vue'
import treeCheckableSrc from './examples/tree/Checkable.vue?raw'
import TreeMultiple from './examples/tree/Multiple.vue'
import treeMultipleSrc from './examples/tree/Multiple.vue?raw'
import TreeLineIcon from './examples/tree/LineIcon.vue'
import treeLineIconSrc from './examples/tree/LineIcon.vue?raw'
import TreeFilter from './examples/tree/Filter.vue'
import treeFilterSrc from './examples/tree/Filter.vue?raw'
import TreeDraggable from './examples/tree/Draggable.vue'
import treeDraggableSrc from './examples/tree/Draggable.vue?raw'
import TreeLazy from './examples/tree/Lazy.vue'
import treeLazySrc from './examples/tree/Lazy.vue?raw'
import TreeVirtual from './examples/tree/Virtual.vue'
import treeVirtualSrc from './examples/tree/Virtual.vue?raw'
import SkeletonBasic from './examples/skeleton/Basic.vue'
import skeletonBasicSrc from './examples/skeleton/Basic.vue?raw'
import SkeletonMix from './examples/skeleton/Mix.vue'
import skeletonMixSrc from './examples/skeleton/Mix.vue?raw'
import CarouselBasic from './examples/carousel/Basic.vue'
import carouselBasicSrc from './examples/carousel/Basic.vue?raw'
import CarouselAutoplay from './examples/carousel/Autoplay.vue'
import carouselAutoplaySrc from './examples/carousel/Autoplay.vue?raw'
import CarouselIndicator from './examples/carousel/Indicator.vue'
import carouselIndicatorSrc from './examples/carousel/Indicator.vue?raw'
import CarouselEffect from './examples/carousel/Effect.vue'
import carouselEffectSrc from './examples/carousel/Effect.vue?raw'
import CarouselShape from './examples/carousel/Shape.vue'
import carouselShapeSrc from './examples/carousel/Shape.vue?raw'
import ProgressBasic from './examples/progress/Basic.vue'
import progressBasicSrc from './examples/progress/Basic.vue?raw'
import ProgressCircle from './examples/progress/Circle.vue'
import progressCircleSrc from './examples/progress/Circle.vue?raw'
import ProgressCustom from './examples/progress/Custom.vue'
import progressCustomSrc from './examples/progress/Custom.vue?raw'
import ResultBasic from './examples/result/Basic.vue'
import resultBasicSrc from './examples/result/Basic.vue?raw'
import ResultStatus from './examples/result/Status.vue'
import resultStatusSrc from './examples/result/Status.vue?raw'
import SpinBasic from './examples/spin/Basic.vue'
import spinBasicSrc from './examples/spin/Basic.vue?raw'
import SpinFullscreen from './examples/spin/Fullscreen.vue'
import spinFullscreenSrc from './examples/spin/Fullscreen.vue?raw'
import TourBasic from './examples/tour/Basic.vue'
import tourBasicSrc from './examples/tour/Basic.vue?raw'
import TourControlled from './examples/tour/Controlled.vue'
import tourControlledSrc from './examples/tour/Controlled.vue?raw'
import StatisticBasic from './examples/statistic/Basic.vue'
import statisticBasicSrc from './examples/statistic/Basic.vue?raw'
import StatisticUnit from './examples/statistic/Unit.vue'
import statisticUnitSrc from './examples/statistic/Unit.vue?raw'
import StatisticPrecision from './examples/statistic/Precision.vue'
import statisticPrecisionSrc from './examples/statistic/Precision.vue?raw'
import StatisticLoading from './examples/statistic/Loading.vue'
import statisticLoadingSrc from './examples/statistic/Loading.vue?raw'
import StatisticCountdown from './examples/statistic/Countdown.vue'
import statisticCountdownSrc from './examples/statistic/Countdown.vue?raw'
import WatermarkBasic from './examples/watermark/Basic.vue'
import watermarkBasicSrc from './examples/watermark/Basic.vue?raw'
import WatermarkMulti from './examples/watermark/Multi.vue'
import watermarkMultiSrc from './examples/watermark/Multi.vue?raw'
import WatermarkCustom from './examples/watermark/Custom.vue'
import watermarkCustomSrc from './examples/watermark/Custom.vue?raw'
import WatermarkImage from './examples/watermark/Image.vue'
import watermarkImageSrc from './examples/watermark/Image.vue?raw'
import SegmentedBasic from './examples/segmented/Basic.vue'
import segmentedBasicSrc from './examples/segmented/Basic.vue?raw'
import SegmentedBlock from './examples/segmented/Block.vue'
import segmentedBlockSrc from './examples/segmented/Block.vue?raw'
import SegmentedSize from './examples/segmented/Size.vue'
import segmentedSizeSrc from './examples/segmented/Size.vue?raw'
import SegmentedIcon from './examples/segmented/Icon.vue'
import segmentedIconSrc from './examples/segmented/Icon.vue?raw'
import SegmentedDisabled from './examples/segmented/Disabled.vue'
import segmentedDisabledSrc from './examples/segmented/Disabled.vue?raw'
import SegmentedShape from './examples/segmented/Shape.vue'
import segmentedShapeSrc from './examples/segmented/Shape.vue?raw'
import DescriptionsBasic from './examples/descriptions/Basic.vue'
import descriptionsBasicSrc from './examples/descriptions/Basic.vue?raw'
import DescriptionsBordered from './examples/descriptions/Bordered.vue'
import descriptionsBorderedSrc from './examples/descriptions/Bordered.vue?raw'
import DescriptionsVertical from './examples/descriptions/Vertical.vue'
import descriptionsVerticalSrc from './examples/descriptions/Vertical.vue?raw'
import DescriptionsSize from './examples/descriptions/Size.vue'
import descriptionsSizeSrc from './examples/descriptions/Size.vue?raw'
import DescriptionsColumn from './examples/descriptions/Column.vue'
import descriptionsColumnSrc from './examples/descriptions/Column.vue?raw'
import DescriptionsColon from './examples/descriptions/Colon.vue'
import descriptionsColonSrc from './examples/descriptions/Colon.vue?raw'
import DescriptionsAlign from './examples/descriptions/Align.vue'
import descriptionsAlignSrc from './examples/descriptions/Align.vue?raw'
import MasonryBasic from './examples/masonry/Basic.vue'
import masonryBasicSrc from './examples/masonry/Basic.vue?raw'
import MasonryResponsive from './examples/masonry/Responsive.vue'
import masonryResponsiveSrc from './examples/masonry/Responsive.vue?raw'
import MasonryCards from './examples/masonry/Cards.vue'
import masonryCardsSrc from './examples/masonry/Cards.vue?raw'
import MasonryGutter from './examples/masonry/Gutter.vue'
import masonryGutterSrc from './examples/masonry/Gutter.vue?raw'
import FloatButtonBasic from './examples/float-button/Basic.vue'
import floatButtonBasicSrc from './examples/float-button/Basic.vue?raw'
import FloatButtonTypes from './examples/float-button/Types.vue'
import floatButtonTypesSrc from './examples/float-button/Types.vue?raw'
import FloatButtonBadgeTooltip from './examples/float-button/BadgeTooltip.vue'
import floatButtonBadgeTooltipSrc from './examples/float-button/BadgeTooltip.vue?raw'
import FloatButtonGroup from './examples/float-button/Group.vue'
import floatButtonGroupSrc from './examples/float-button/Group.vue?raw'
import FloatButtonHover from './examples/float-button/Hover.vue'
import floatButtonHoverSrc from './examples/float-button/Hover.vue?raw'
import FloatButtonControlled from './examples/float-button/Controlled.vue'
import floatButtonControlledSrc from './examples/float-button/Controlled.vue?raw'
import DrawerBasic from './examples/drawer/Basic.vue'
import drawerBasicSrc from './examples/drawer/Basic.vue?raw'
import DrawerPlacement from './examples/drawer/Placement.vue'
import drawerPlacementSrc from './examples/drawer/Placement.vue?raw'
import DrawerSize from './examples/drawer/Size.vue'
import drawerSizeSrc from './examples/drawer/Size.vue?raw'
import DrawerFooter from './examples/drawer/Footer.vue'
import drawerFooterSrc from './examples/drawer/Footer.vue?raw'
import NotificationBasic from './examples/notification/Basic.vue'
import notificationBasicSrc from './examples/notification/Basic.vue?raw'
import NotificationPlacement from './examples/notification/Placement.vue'
import notificationPlacementSrc from './examples/notification/Placement.vue?raw'
import NotificationClosable from './examples/notification/Closable.vue'
import notificationClosableSrc from './examples/notification/Closable.vue?raw'
import NotificationClick from './examples/notification/Click.vue'
import notificationClickSrc from './examples/notification/Click.vue?raw'
import QrcodeBasic from './examples/qrcode/Basic.vue'
import qrcodeBasicSrc from './examples/qrcode/Basic.vue?raw'
import QrcodeColor from './examples/qrcode/Color.vue'
import qrcodeColorSrc from './examples/qrcode/Color.vue?raw'
import QrcodeDot from './examples/qrcode/Dot.vue'
import qrcodeDotSrc from './examples/qrcode/Dot.vue?raw'
import QrcodeIcon from './examples/qrcode/Icon.vue'
import qrcodeIconSrc from './examples/qrcode/Icon.vue?raw'
import QrcodeStatus from './examples/qrcode/Status.vue'
import qrcodeStatusSrc from './examples/qrcode/Status.vue?raw'
import QrcodeDownload from './examples/qrcode/Download.vue'
import qrcodeDownloadSrc from './examples/qrcode/Download.vue?raw'
import ConfirmBasic from './examples/confirm/Basic.vue'
import confirmBasicSrc from './examples/confirm/Basic.vue?raw'
import ConfirmTypes from './examples/confirm/Types.vue'
import confirmTypesSrc from './examples/confirm/Types.vue?raw'

export const displayDemos: Record<string, DemoEntry[]> = {
  avatar: [
    { title: '基础用法', component: AvatarBasic, source: avatarBasicSrc },
    { title: '类型', component: AvatarTypes, source: avatarTypesSrc },
    { title: '尺寸', component: AvatarSize, source: avatarSizeSrc },
    { title: '形状', component: AvatarShape, source: avatarShapeSrc },
    { title: '适应', component: AvatarFit, source: avatarFitSrc },
    { title: '加载失败', component: AvatarFallback, source: avatarFallbackSrc },
    { title: '头像组', component: AvatarGroup, source: avatarGroupSrc },
  ],
  image: [
    { title: '基础用法', component: ImageBasic, source: imageBasicSrc },
    { title: '适应方式', component: ImageFit, source: imageFitSrc },
    { title: '加载失败', component: ImageStatus, source: imageStatusSrc },
    { title: '预览', component: ImagePreview, source: imagePreviewSrc },
    { title: '懒加载', component: ImageLazy, source: imageLazySrc },
  ],
  tag: [
    { title: '基础用法', component: TagBasic, source: tagBasicSrc },
    { title: '不同尺寸', component: TagSize, source: tagSizeSrc },
    { title: '可关闭', component: TagClose, source: tagCloseSrc },
    { title: '动态编辑', component: TagDynamic, source: tagDynamicSrc },
  ],
  badge: [
    { title: '基础用法', component: BadgeBasic, source: badgeBasicSrc },
    { title: '最大值', component: BadgeMax, source: badgeMaxSrc },
    { title: '圆点', component: BadgeDot, source: badgeDotSrc },
    { title: '不同类型', component: BadgeTypes, source: badgeTypesSrc },
    { title: '独立使用', component: BadgeStandalone, source: badgeStandaloneSrc },
    { title: '拖动已读', component: BadgeRead, source: badgeReadSrc },
  ],
  card: [
    { title: '基础用法', component: CardBasic, source: cardBasicSrc },
    { title: '简单卡片', component: CardSimple, source: cardSimpleSrc },
    { title: '阴影', component: CardShadow, source: cardShadowSrc },
    { title: '带图片', component: CardMedia, source: cardMediaSrc },
  ],
  empty: [
    { title: '基础用法', component: EmptyBasic, source: emptyBasicSrc },
    { title: '自定义内容', component: EmptyCustom, source: emptyCustomSrc },
    { title: '自定义图标', component: EmptyIcon, source: emptyIconSrc },
  ],
  collapse: [
    { title: '基础用法', component: CollapseBasic, source: collapseBasicSrc },
    { title: '手风琴', component: CollapseAccordion, source: collapseAccordionSrc },
    { title: '禁用', component: CollapseDisabled, source: collapseDisabledSrc },
    { title: '自定义标题', component: CollapseTitle, source: collapseTitleSrc },
  ],
  popover: [
    { title: '基础用法', component: PopoverBasic, source: popoverBasicSrc },
    { title: '触发方式', component: PopoverTrigger, source: popoverTriggerSrc },
    { title: '不同位置', component: PopoverPlacement, source: popoverPlacementSrc },
  ],
  popconfirm: [{ title: '基础用法', component: PopconfirmBasic, source: popconfirmBasicSrc }],
  drawer: [
    { title: '基础用法', component: DrawerBasic, source: drawerBasicSrc },
    { title: '方向', component: DrawerPlacement, source: drawerPlacementSrc },
    { title: '尺寸', component: DrawerSize, source: drawerSizeSrc },
    { title: '底部操作', component: DrawerFooter, source: drawerFooterSrc },
  ],
  notification: [
    { title: '基础用法', component: NotificationBasic, source: notificationBasicSrc },
    { title: '不同位置', component: NotificationPlacement, source: notificationPlacementSrc },
    { title: '关闭方式', component: NotificationClosable, source: notificationClosableSrc },
    { title: '点击通知', component: NotificationClick, source: notificationClickSrc },
  ],
  list: [
    { title: '基础用法', component: ListBasic, source: listBasicSrc },
    { title: '不同尺寸', component: ListSize, source: listSizeSrc },
  ],
  tree: [
    { title: '基础用法', component: TreeBasic, source: treeBasicSrc },
    { title: '节点选中', component: TreeSelect, source: treeSelectSrc },
    { title: '复选框', component: TreeCheckable, source: treeCheckableSrc },
    { title: '多选', component: TreeMultiple, source: treeMultipleSrc },
    { title: '连接线与图标', component: TreeLineIcon, source: treeLineIconSrc },
    { title: '搜索过滤', component: TreeFilter, source: treeFilterSrc },
    { title: '拖拽排序', component: TreeDraggable, source: treeDraggableSrc },
    { title: '异步加载', component: TreeLazy, source: treeLazySrc },
    { title: '虚拟滚动', component: TreeVirtual, source: treeVirtualSrc },
  ],
  skeleton: [
    { title: '基础用法', component: SkeletonBasic, source: skeletonBasicSrc },
    { title: '组合样式', component: SkeletonMix, source: skeletonMixSrc },
  ],
  carousel: [
    { title: '基础用法', component: CarouselBasic, source: carouselBasicSrc },
    { title: '切换效果', component: CarouselEffect, source: carouselEffectSrc },
    { title: '自动轮播', component: CarouselAutoplay, source: carouselAutoplaySrc },
    { title: '指示器样式', component: CarouselShape, source: carouselShapeSrc },
    { title: '受控切换', component: CarouselIndicator, source: carouselIndicatorSrc },
  ],
  progress: [
    { title: '基础用法', component: ProgressBasic, source: progressBasicSrc },
    { title: '环形进度', component: ProgressCircle, source: progressCircleSrc },
    { title: '自定义', component: ProgressCustom, source: progressCustomSrc },
  ],
  result: [
    { title: '基础用法', component: ResultBasic, source: resultBasicSrc },
    { title: '四种状态', component: ResultStatus, source: resultStatusSrc },
  ],
  spin: [
    { title: '基础用法', component: SpinBasic, source: spinBasicSrc },
    { title: '全屏加载', component: SpinFullscreen, source: spinFullscreenSrc },
  ],
  tour: [
    { title: '基础用法', component: TourBasic, source: tourBasicSrc },
    { title: '受控步骤', component: TourControlled, source: tourControlledSrc },
  ],
  qrcode: [
    { title: '基础用法', component: QrcodeBasic, source: qrcodeBasicSrc },
    { title: '颜色', component: QrcodeColor, source: qrcodeColorSrc },
    { title: '点阵形状', component: QrcodeDot, source: qrcodeDotSrc },
    { title: '中心图标', component: QrcodeIcon, source: qrcodeIconSrc },
    { title: '状态', component: QrcodeStatus, source: qrcodeStatusSrc },
    { title: '下载', component: QrcodeDownload, source: qrcodeDownloadSrc },
  ],
  confirm: [
    { title: '基础用法', component: ConfirmBasic, source: confirmBasicSrc },
    { title: '不同类型', component: ConfirmTypes, source: confirmTypesSrc },
  ],
  statistic: [
    { title: '基础用法', component: StatisticBasic, source: statisticBasicSrc },
    { title: '前后缀', component: StatisticUnit, source: statisticUnitSrc },
    { title: '精度', component: StatisticPrecision, source: statisticPrecisionSrc },
    { title: '加载', component: StatisticLoading, source: statisticLoadingSrc },
    { title: '倒计时', component: StatisticCountdown, source: statisticCountdownSrc },
    ...tier2ExtraDemos.statistic,
  ],
  watermark: [
    { title: '基础用法', component: WatermarkBasic, source: watermarkBasicSrc },
    { title: '多行文案', component: WatermarkMulti, source: watermarkMultiSrc },
    { title: '自定义样式', component: WatermarkCustom, source: watermarkCustomSrc },
    { title: '图片水印', component: WatermarkImage, source: watermarkImageSrc },
  ],
  segmented: [
    { title: '基础用法', component: SegmentedBasic, source: segmentedBasicSrc },
    { title: '撑满宽度', component: SegmentedBlock, source: segmentedBlockSrc },
    { title: '不同尺寸', component: SegmentedSize, source: segmentedSizeSrc },
    { title: '图标', component: SegmentedIcon, source: segmentedIconSrc },
    { title: '禁用', component: SegmentedDisabled, source: segmentedDisabledSrc },
    { title: '形状', component: SegmentedShape, source: segmentedShapeSrc },
  ],
  descriptions: [
    { title: '基础用法', component: DescriptionsBasic, source: descriptionsBasicSrc },
    { title: '带边框', component: DescriptionsBordered, source: descriptionsBorderedSrc },
    { title: '垂直布局', component: DescriptionsVertical, source: descriptionsVerticalSrc },
    { title: '不同尺寸', component: DescriptionsSize, source: descriptionsSizeSrc },
    { title: '栏数', component: DescriptionsColumn, source: descriptionsColumnSrc },
    { title: '不显示冒号', component: DescriptionsColon, source: descriptionsColonSrc },
    { title: '对齐', component: DescriptionsAlign, source: descriptionsAlignSrc },
  ],
  masonry: [
    { title: '基础用法', component: MasonryBasic, source: masonryBasicSrc },
    { title: '响应式列数', component: MasonryResponsive, source: masonryResponsiveSrc },
    { title: '卡片流', component: MasonryCards, source: masonryCardsSrc },
    { title: '间距', component: MasonryGutter, source: masonryGutterSrc },
  ],
  'float-button': [
    { title: '基础用法', component: FloatButtonBasic, source: floatButtonBasicSrc },
    { title: '类型与形状', component: FloatButtonTypes, source: floatButtonTypesSrc },
    { title: '角标与提示', component: FloatButtonBadgeTooltip, source: floatButtonBadgeTooltipSrc },
    { title: '展开按钮组', component: FloatButtonGroup, source: floatButtonGroupSrc },
    { title: '悬停与方形', component: FloatButtonHover, source: floatButtonHoverSrc },
    { title: '受控展开', component: FloatButtonControlled, source: floatButtonControlledSrc },
  ],
}
