import type { XfDateInput } from '../date-picker/datetime'
import type { XfCalendarHoliday } from './holidays'
import type { XfCalendarExtraFestival, XfCalendarFestivalKind } from './festivals'

export type { XfCalendarHoliday } from './holidays'
export type { XfCalendarExtraFestival, XfCalendarFestivalKind, XfFestivalMark } from './festivals'

export type XfCalendarMode = 'month' | 'year'

export type XfCalendarValue = Date | string

export type XfCalendarMarkShape = 'circle' | 'square'

export interface XfCalendarMarkStyle {
  shape?: XfCalendarMarkShape
  color?: string
  textColor?: string
  background?: string
  radius?: string
}

export interface XfCalendarPanel {
  year: number
  month: number
  mode: XfCalendarMode
}

export interface XfCalendarProps {
  modelValue?: XfDateInput
  valueFormat?: string
  mode?: XfCalendarMode
  fullscreen?: boolean
  firstDayOfWeek?: number
  disabledDate?: (date: Date) => boolean
  validRange?: [XfDateInput, XfDateInput]
  /** true 展示节气、传统节日、法定节日与纪念日；也可只列出其中几类 */
  festivals?: boolean | XfCalendarFestivalKind[]
  extraFestivals?: XfCalendarExtraFestival[]
  /** 休假与调休。由使用方传入，组件不会请求外网 */
  holidays?: XfCalendarHoliday[]
  background?: string
  hoverBackground?: string
  textColor?: string
  sundayColor?: string
  selectedStyle?: XfCalendarMarkStyle
  todayStyle?: XfCalendarMarkStyle
}
