import { DayPicker, type DayPickerProps } from '@daypicker/react'
import { ar } from 'date-fns/locale'
import { cn } from '@/utils/cn'

type LocalizedCalendarProps<Props> = Props extends DayPickerProps ? Omit<Props, 'locale'> : never

export type CalendarProps = LocalizedCalendarProps<DayPickerProps> & {
  locale?: string
  fromYear?: number
  toYear?: number
}

export function Calendar({
  className,
  showOutsideDays = true,
  locale,
  captionLayout = 'dropdown',
  fromYear = 1900,
  toYear = new Date().getFullYear() + 10,
  ...props
}: CalendarProps) {
  const isRtl = locale === 'ar'

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('p-3', isRtl && 'dir-rtl', className)}
      dir={isRtl ? 'rtl' : 'ltr'}
      locale={isRtl ? ar : undefined}
      captionLayout={captionLayout}
      startMonth={new Date(fromYear, 0)}
      endMonth={new Date(toYear, 11)}
      {...props}
    />
  )
}
