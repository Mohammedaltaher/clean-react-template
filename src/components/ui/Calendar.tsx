import { DayPicker } from 'react-day-picker'
import { ar } from 'date-fns/locale'
import type { Locale } from 'date-fns'
import { cn } from '@/utils/cn'

export type CalendarProps = {
  locale?: string
  className?: string
  classNames?: Record<string, string>
  showOutsideDays?: boolean
  captionLayout?: 'label' | 'dropdown' | 'dropdown-months' | 'dropdown-years'
  fromYear?: number
  toYear?: number
  [key: string]: any
}

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  locale,
  captionLayout = 'dropdown',
  fromYear = 1900,
  toYear = new Date().getFullYear() + 10,
  ...props
}: CalendarProps) {
  const isRTL = locale === 'ar'
  const dateFnsLocale: Locale | undefined = isRTL ? ar : undefined

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('p-3', isRTL && 'dir-rtl', className)}
      dir={isRTL ? 'rtl' : 'ltr'}
      locale={dateFnsLocale}
      captionLayout={captionLayout}
      fromYear={fromYear}
      toYear={toYear}
      classNames={{
        months: 'flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0',
        month: 'space-y-4',
        caption: 'flex justify-center pt-1 pb-4 items-center',
        caption_label: 'hidden',
        caption_dropdowns: 'flex gap-3 items-center justify-center',
        dropdown: 'appearance-none bg-white border border-gray-300 rounded-md px-3 py-1.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#009688] focus:border-[#009688]',
        dropdown_month: 'min-w-[120px]',
        dropdown_year: 'min-w-[90px]',
        nav: 'hidden',
        nav_button: 'hidden',
        nav_button_previous: 'hidden',
        nav_button_next: 'hidden',
        table: 'w-full border-collapse space-y-1',
        head_row: 'flex',
        head_cell:
          'text-gray-500 rounded-md w-9 font-normal text-[0.8rem]',
        row: 'flex w-full mt-2',
        cell: 'h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-gray-100/50 [&:has([aria-selected])]:bg-gray-100 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20',
        day: cn(
          'h-9 w-9 p-0 font-normal aria-selected:opacity-100'
        ),
        day_range_end: 'day-range-end',
        day_selected:
          'bg-[#009688] text-white hover:bg-[#00796B] hover:text-white focus:bg-[#009688] focus:text-white',
        day_today: 'bg-gray-100 text-gray-900',
        day_outside:
          'day-outside text-gray-500 opacity-50 aria-selected:bg-gray-100/50 aria-selected:text-gray-500 aria-selected:opacity-30',
        day_disabled: 'text-gray-500 opacity-50',
        day_range_middle:
          'aria-selected:bg-gray-100 aria-selected:text-gray-900',
        day_hidden: 'invisible',
        ...classNames,
      }}
      {...props}
    />
  )
}
Calendar.displayName = 'Calendar'

export { Calendar }
