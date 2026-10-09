import { describe, expect, it } from 'vitest'
import { XfzhVueResolver } from './resolver'

describe('XfzhVueResolver', () => {
  it('resolves xf-prefixed components from subpaths', () => {
    const resolved = XfzhVueResolver().resolve('XfButton')
    expect(resolved).toMatchObject({
      name: 'XfButton',
      from: 'xfzh-ui-vue/components/button',
    })
    expect(resolved?.sideEffects).toEqual([
      'xfzh-theme/variables.css',
      'xfzh-theme/scrollbar.css',
      'xfzh-ui-vue/style.css',
    ])
  })

  it('resolves table, pagination and typography names', () => {
    const resolver = XfzhVueResolver()
    expect(resolver.resolve('XfTable')?.from).toBe('xfzh-ui-vue/components/table')
    expect(resolver.resolve('XfPagination')?.from).toBe('xfzh-ui-vue/components/pagination')
    expect(resolver.resolve('XfThemeToggle')?.from).toBe('xfzh-ui-vue/components/theme-toggle')
    expect(resolver.resolve('XfSwitch')?.from).toBe('xfzh-ui-vue/components/switch')
    expect(resolver.resolve('XfSlider')?.from).toBe('xfzh-ui-vue/components/slider')
    expect(resolver.resolve('XfForm')?.from).toBe('xfzh-ui-vue/components/form')
    expect(resolver.resolve('XfFormItem')?.name).toBe('XfFormItem')
    expect(resolver.resolve('XfInput')?.from).toBe('xfzh-ui-vue/components/input')
    expect(resolver.resolve('XfInputTag')?.from).toBe('xfzh-ui-vue/components/input-tag')
    expect(resolver.resolve('XfOtpInput')?.from).toBe('xfzh-ui-vue/components/otp-input')
    expect(resolver.resolve('XfQrcode')?.from).toBe('xfzh-ui-vue/components/qrcode')
    expect(resolver.resolve('XfInputNumber')?.from).toBe('xfzh-ui-vue/components/input-number')
    expect(resolver.resolve('XfTextarea')?.name).toBe('XfTextarea')
    expect(resolver.resolve('XfSelect')?.from).toBe('xfzh-ui-vue/components/select')
    expect(resolver.resolve('XfCheckboxGroup')?.name).toBe('XfCheckboxGroup')
    expect(resolver.resolve('XfRadioGroup')?.from).toBe('xfzh-ui-vue/components/radio')
    expect(resolver.resolve('XfUpload')?.from).toBe('xfzh-ui-vue/components/upload')
    expect(resolver.resolve('XfRate')?.name).toBe('XfRate')
    expect(resolver.resolve('XfColorPicker')?.from).toBe('xfzh-ui-vue/components/color-picker')
    expect(resolver.resolve('XfCascader')?.from).toBe('xfzh-ui-vue/components/cascader')
    expect(resolver.resolve('XfTreeSelect')?.from).toBe('xfzh-ui-vue/components/tree-select')
    expect(resolver.resolve('XfAutoComplete')?.name).toBe('XfAutoComplete')
    expect(resolver.resolve('XfTransfer')?.from).toBe('xfzh-ui-vue/components/transfer')
    expect(resolver.resolve('XfMentions')?.from).toBe('xfzh-ui-vue/components/mentions')
    expect(resolver.resolve('XfDatePicker')?.from).toBe('xfzh-ui-vue/components/date-picker')
    expect(resolver.resolve('XfTimePicker')?.from).toBe('xfzh-ui-vue/components/time-picker')
    expect(resolver.resolve('XfCalendar')?.from).toBe('xfzh-ui-vue/components/calendar')
    expect(resolver.resolve('XfAvatar')?.from).toBe('xfzh-ui-vue/components/avatar')
    expect(resolver.resolve('XfAvatarGroup')?.name).toBe('XfAvatarGroup')
    expect(resolver.resolve('XfImage')?.from).toBe('xfzh-ui-vue/components/image')
    expect(resolver.resolve('XfTag')?.from).toBe('xfzh-ui-vue/components/tag')
    expect(resolver.resolve('XfBadge')?.from).toBe('xfzh-ui-vue/components/badge')
    expect(resolver.resolve('XfCard')?.from).toBe('xfzh-ui-vue/components/card')
    expect(resolver.resolve('XfStatistic')?.from).toBe('xfzh-ui-vue/components/statistic')
    expect(resolver.resolve('XfCountdown')?.name).toBe('XfCountdown')
    expect(resolver.resolve('XfWatermark')?.from).toBe('xfzh-ui-vue/components/watermark')
    expect(resolver.resolve('XfSegmented')?.from).toBe('xfzh-ui-vue/components/segmented')
    expect(resolver.resolve('XfDescriptions')?.from).toBe('xfzh-ui-vue/components/descriptions')
    expect(resolver.resolve('XfDescriptionsItem')?.name).toBe('XfDescriptionsItem')
    expect(resolver.resolve('XfList')?.from).toBe('xfzh-ui-vue/components/list')
    expect(resolver.resolve('XfListItem')?.name).toBe('XfListItem')
    expect(resolver.resolve('XfTree')?.from).toBe('xfzh-ui-vue/components/tree')
    expect(resolver.resolve('XfSkeleton')?.from).toBe('xfzh-ui-vue/components/skeleton')
    expect(resolver.resolve('XfCarousel')?.from).toBe('xfzh-ui-vue/components/carousel')
    expect(resolver.resolve('XfCarouselItem')?.name).toBe('XfCarouselItem')
    expect(resolver.resolve('XfEmpty')?.from).toBe('xfzh-ui-vue/components/empty')
    expect(resolver.resolve('XfCollapse')?.from).toBe('xfzh-ui-vue/components/collapse')
    expect(resolver.resolve('XfCollapseItem')?.name).toBe('XfCollapseItem')
    expect(resolver.resolve('XfPopover')?.from).toBe('xfzh-ui-vue/components/popover')
    expect(resolver.resolve('XfPopconfirm')?.from).toBe('xfzh-ui-vue/components/popconfirm')
    expect(resolver.resolve('XfRow')?.from).toBe('xfzh-ui-vue/components/grid')
    expect(resolver.resolve('XfCol')?.name).toBe('XfCol')
    expect(resolver.resolve('XfFlex')?.from).toBe('xfzh-ui-vue/components/flex')
    expect(resolver.resolve('XfFlexItem')?.name).toBe('XfFlexItem')
    expect(resolver.resolve('XfSplitter')?.from).toBe('xfzh-ui-vue/components/splitter')
    expect(resolver.resolve('XfSplitterPanel')?.name).toBe('XfSplitterPanel')
    expect(resolver.resolve('XfAffix')?.from).toBe('xfzh-ui-vue/components/affix')
    expect(resolver.resolve('XfScrollbar')?.from).toBe('xfzh-ui-vue/components/scrollbar')
    expect(resolver.resolve('XfLayout')?.from).toBe('xfzh-ui-vue/components/layout')
    expect(resolver.resolve('XfSider')?.name).toBe('XfSider')
    expect(resolver.resolve('XfMenu')?.from).toBe('xfzh-ui-vue/components/menu')
    expect(resolver.resolve('XfSubMenu')?.name).toBe('XfSubMenu')
    expect(resolver.resolve('XfNavbar')?.from).toBe('xfzh-ui-vue/components/navbar')
    expect(resolver.resolve('XfBreadcrumb')?.from).toBe('xfzh-ui-vue/components/breadcrumb')
    expect(resolver.resolve('XfBreadcrumbItem')?.name).toBe('XfBreadcrumbItem')
    expect(resolver.resolve('XfTabs')?.from).toBe('xfzh-ui-vue/components/tabs')
    expect(resolver.resolve('XfTabPane')?.name).toBe('XfTabPane')
    expect(resolver.resolve('XfSteps')?.from).toBe('xfzh-ui-vue/components/steps')
    expect(resolver.resolve('XfStep')?.name).toBe('XfStep')
    expect(resolver.resolve('XfDropdown')?.from).toBe('xfzh-ui-vue/components/dropdown')
    expect(resolver.resolve('XfDropdownItem')?.name).toBe('XfDropdownItem')
    expect(resolver.resolve('XfAnchor')?.from).toBe('xfzh-ui-vue/components/anchor')
    expect(resolver.resolve('XfAnchorLink')?.name).toBe('XfAnchorLink')
    expect(resolver.resolve('XfOverlay')?.from).toBe('xfzh-ui-vue/components/overlay')
    expect(resolver.resolve('XfTimeline')?.from).toBe('xfzh-ui-vue/components/timeline')
    expect(resolver.resolve('XfTimelineItem')?.name).toBe('XfTimelineItem')
    expect(resolver.resolve('XfModal')?.from).toBe('xfzh-ui-vue/components/modal')
    expect(resolver.resolve('XfDrawer')?.from).toBe('xfzh-ui-vue/components/drawer')
    expect(resolver.resolve('XfProgress')?.from).toBe('xfzh-ui-vue/components/progress')
    expect(resolver.resolve('XfResult')?.from).toBe('xfzh-ui-vue/components/result')
    expect(resolver.resolve('XfSpin')?.from).toBe('xfzh-ui-vue/components/spin')
    expect(resolver.resolve('XfTour')?.from).toBe('xfzh-ui-vue/components/tour')
    expect(resolver.resolve('XfParagraph')?.from).toBe('xfzh-ui-vue/components/typography')
    expect(resolver.resolve('XfParagraph')?.name).toBe('XfParagraph')
  })

  it('resolves message and XfMessage for auto-import', () => {
    const resolver = XfzhVueResolver()
    expect(resolver.resolve('message')).toMatchObject({
      name: 'message',
      from: 'xfzh-ui-vue/components/message',
    })
    expect(resolver.resolve('XfMessage')).toMatchObject({
      name: 'message',
      as: 'XfMessage',
      from: 'xfzh-ui-vue/components/message',
    })
  })

  it('resolves confirm and XfConfirm for auto-import', () => {
    const resolver = XfzhVueResolver()
    expect(resolver.resolve('confirm')).toMatchObject({
      name: 'confirm',
      from: 'xfzh-ui-vue/components/confirm',
    })
    expect(resolver.resolve('XfConfirm')).toMatchObject({
      name: 'confirm',
      as: 'XfConfirm',
      from: 'xfzh-ui-vue/components/confirm',
    })
  })

  it('resolves notification and XfNotification for auto-import', () => {
    const resolver = XfzhVueResolver()
    expect(resolver.resolve('notification')).toMatchObject({
      name: 'notification',
      from: 'xfzh-ui-vue/components/notification',
    })
    expect(resolver.resolve('XfNotification')).toMatchObject({
      name: 'notification',
      as: 'XfNotification',
      from: 'xfzh-ui-vue/components/notification',
    })
  })

  it('skips unknown names and can disable style injection', () => {
    const resolver = XfzhVueResolver({ importStyle: false })
    expect(resolver.resolve('XfUnknown')).toBeUndefined()
    expect(resolver.resolve('Button')).toBeUndefined()
    expect(resolver.resolve('XfButton')?.sideEffects).toBeUndefined()
  })
})
