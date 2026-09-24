import type { DemoEntry } from './demos'
import DateBasic from './examples/date-picker/Basic.vue'
import dateBasicSrc from './examples/date-picker/Basic.vue?raw'
import DateUnits from './examples/date-picker/Units.vue'
import dateUnitsSrc from './examples/date-picker/Units.vue?raw'
import DateRange from './examples/date-picker/Range.vue'
import dateRangeSrc from './examples/date-picker/Range.vue?raw'
import DateDateTime from './examples/date-picker/DateTime.vue'
import dateDateTimeSrc from './examples/date-picker/DateTime.vue?raw'
import DateShortcut from './examples/date-picker/Shortcut.vue'
import dateShortcutSrc from './examples/date-picker/Shortcut.vue?raw'
import DateDisabled from './examples/date-picker/Disabled.vue'
import dateDisabledSrc from './examples/date-picker/Disabled.vue?raw'
import DateMultiple from './examples/date-picker/Multiple.vue'
import dateMultipleSrc from './examples/date-picker/Multiple.vue?raw'
import DateSize from './examples/date-picker/Size.vue'
import dateSizeSrc from './examples/date-picker/Size.vue?raw'
import TimeBasic from './examples/time-picker/Basic.vue'
import timeBasicSrc from './examples/time-picker/Basic.vue?raw'
import TimeStep from './examples/time-picker/Step.vue'
import timeStepSrc from './examples/time-picker/Step.vue?raw'
import TimeHour12 from './examples/time-picker/Hour12.vue'
import timeHour12Src from './examples/time-picker/Hour12.vue?raw'
import TimeRange from './examples/time-picker/Range.vue'
import timeRangeSrc from './examples/time-picker/Range.vue?raw'
import TimeDisabled from './examples/time-picker/Disabled.vue'
import timeDisabledSrc from './examples/time-picker/Disabled.vue?raw'
import TimeSize from './examples/time-picker/Size.vue'
import timeSizeSrc from './examples/time-picker/Size.vue?raw'
import CalendarBasic from './examples/calendar/Basic.vue'
import calendarBasicSrc from './examples/calendar/Basic.vue?raw'
import CalendarSelection from './examples/calendar/Selection.vue'
import calendarSelectionSrc from './examples/calendar/Selection.vue?raw'
import CalendarAppearance from './examples/calendar/Appearance.vue'
import calendarAppearanceSrc from './examples/calendar/Appearance.vue?raw'
import CalendarYear from './examples/calendar/Year.vue'
import calendarYearSrc from './examples/calendar/Year.vue?raw'
import CalendarCard from './examples/calendar/Card.vue'
import calendarCardSrc from './examples/calendar/Card.vue?raw'
import CalendarCustom from './examples/calendar/Custom.vue'
import calendarCustomSrc from './examples/calendar/Custom.vue?raw'
import CalendarDisabled from './examples/calendar/Disabled.vue'
import calendarDisabledSrc from './examples/calendar/Disabled.vue?raw'
import CalendarFestival from './examples/calendar/Festival.vue'
import calendarFestivalSrc from './examples/calendar/Festival.vue?raw'
import CalendarHoliday from './examples/calendar/Holiday.vue'
import calendarHolidaySrc from './examples/calendar/Holiday.vue?raw'

export const dateDemos: Record<string, DemoEntry[]> = {
  'date-picker': [
    { title: '基础用法', component: DateBasic, source: dateBasicSrc },
    { title: '周月季度年', component: DateUnits, source: dateUnitsSrc },
    { title: '范围', component: DateRange, source: dateRangeSrc },
    { title: '日期时间', component: DateDateTime, source: dateDateTimeSrc },
    { title: '快捷选项', component: DateShortcut, source: dateShortcutSrc },
    { title: '禁用日期', component: DateDisabled, source: dateDisabledSrc },
    { title: '多选', component: DateMultiple, source: dateMultipleSrc },
    { title: '尺寸', component: DateSize, source: dateSizeSrc },
  ],
  'time-picker': [
    { title: '基础用法', component: TimeBasic, source: timeBasicSrc },
    { title: '步长', component: TimeStep, source: timeStepSrc },
    { title: '十二小时', component: TimeHour12, source: timeHour12Src },
    { title: '范围', component: TimeRange, source: timeRangeSrc },
    { title: '禁用时刻', component: TimeDisabled, source: timeDisabledSrc },
    { title: '尺寸', component: TimeSize, source: timeSizeSrc },
  ],
  calendar: [
    { title: '基础用法', component: CalendarBasic, source: calendarBasicSrc },
    { title: '选中与当天', component: CalendarSelection, source: calendarSelectionSrc },
    { title: '外观', component: CalendarAppearance, source: calendarAppearanceSrc },
    { title: '年视图', component: CalendarYear, source: calendarYearSrc },
    { title: '卡片', component: CalendarCard, source: calendarCardSrc },
    { title: '自定义日期', component: CalendarCustom, source: calendarCustomSrc },
    { title: '禁用日期', component: CalendarDisabled, source: calendarDisabledSrc },
    { title: '节日节气', component: CalendarFestival, source: calendarFestivalSrc },
    { title: '休假调休', component: CalendarHoliday, source: calendarHolidaySrc },
  ],
}
