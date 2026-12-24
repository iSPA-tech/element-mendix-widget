import { hide, type Group } from 'widget-shared/editor'
import type { CountdownPreviewProps } from '../typings/CountdownProps'

export function getProperties(values: CountdownPreviewProps, properties: Group[]): Group[] {
  return hide<CountdownPreviewProps>(properties, {
    daysText: !values.showDays,
    hoursText: !values.showHours,
    minutesText: !values.showMinutes,
    secondsText: !values.showSeconds,
  })
}
