import type { ReactElement } from 'react'
import { ICountdown, IspaProvider } from '@ispa-tech/element-react'
import type { CountdownContainerProps } from '../typings/CountdownProps'
import { language } from 'widget-shared'
import './ui/Countdown.css'

export function Countdown(props: CountdownContainerProps): ReactElement | null {
  const { class: className, style, target, look, showDate, label, onFinish } = props
  if (!target.value) return null
  const texts: Record<string, string | undefined> = {
    'ispa.countdown.days': props.daysText?.value,
    'ispa.countdown.hours': props.hoursText?.value,
    'ispa.countdown.minutes': props.minutesText?.value,
    'ispa.countdown.seconds': props.secondsText?.value,
    'ispa.countdown.ended': props.endedText?.value,
    // Braces are the parameters of a text template in Mendix, so the placeholder has brackets there.
    'ispa.countdown.left': props.leftText?.value?.replace('[time]', '{time}'),
  }
  return (
    <IspaProvider t={(key, fallback) => texts[key] || fallback}>
      <ICountdown
        className={className}
        style={style}
        to={target.value}
        units={[...(props.showDays ? ['days' as const] : []), ...(props.showHours ? ['hours' as const] : []), ...(props.showMinutes ? ['minutes' as const] : []), ...(props.showSeconds ? ['seconds' as const] : [])]}
        look={look}
        // The cards turn only below this switch. The look of the widget is the switch here.
        data-motion={look === 'flip' ? 'expressive' : undefined}
        showDate={showDate}
        label={label?.value}
        locale={language(props.language?.value)}
        onFinish={() => {
          if (onFinish?.canExecute) onFinish.execute()
        }}
      />
    </IspaProvider>
  )
}
