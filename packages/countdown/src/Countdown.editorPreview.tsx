import { useState, type ReactElement } from 'react'
import { ICountdown, IspaProvider } from '@ispa-tech/element-react'
import type { CountdownPreviewProps } from '../typings/CountdownProps'
import { language } from 'widget-shared'

export function preview(props: CountdownPreviewProps): ReactElement {
  // The date is known only in the running app: three days from now, as an example.
  const [to] = useState(() => Date.now() + 3 * 86_400_000)
  const texts: Record<string, string> = {
    'ispa.countdown.days': props.daysText,
    'ispa.countdown.hours': props.hoursText,
    'ispa.countdown.minutes': props.minutesText,
    'ispa.countdown.seconds': props.secondsText,
  }
  return (
    <IspaProvider t={(key, fallback) => texts[key] || fallback}>
      <ICountdown
        className={props.class}
        style={props.styleObject}
        to={to}
        units={[...(props.showDays ? ['days' as const] : []), ...(props.showHours ? ['hours' as const] : []), ...(props.showMinutes ? ['minutes' as const] : []), ...(props.showSeconds ? ['seconds' as const] : [])]}
        look={props.look}
        showDate={props.showDate}
        locale={language(props.language)}
      />
    </IspaProvider>
  )
}

export function getPreviewCss(): string {
  return require('./ui/Countdown.css')
}
