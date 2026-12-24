import type { ReactElement } from 'react'
import { ITimeline, ITimelineItem } from '@ispa-tech/element-react'
import { chosen } from 'widget-shared'
import type { TimelineContainerProps } from '../typings/TimelineProps'
import { EventText } from './EventText'
import './ui/Timeline.css'

export function Timeline(props: TimelineContainerProps): ReactElement | null {
  const { class: className, style, data, eventTitle, eventTime, eventText, colourChoice, eventColor, colourValue, content, progress, listLabel, emptyText } = props
  // While the data source reloads it still has the previous items, so the list does not blink.
  const items = data.items ?? []
  if (items.length === 0) {
    const text = data.status === 'available' ? emptyText?.value : undefined
    return text ? <p className={['ispa-timeline-empty', className].filter(Boolean).join(' ')} style={style}>{text}</p> : null
  }
  return (
    <ITimeline
      className={className}
      style={style}
      aria-label={listLabel?.value || undefined}
      progress={progress}
      // The components move only below this switch. The property of the widget is the switch here.
      data-motion={progress ? 'expressive' : undefined}
    >
      {items.map((item) => (
        <ITimelineItem key={item.id} color={colourChoice === 'value' ? colourValue : chosen(colourChoice, eventColor?.get(item).value)}>
          <EventText title={eventTitle?.get(item).value} time={eventTime?.get(item).value} text={eventText?.get(item).value} />
          {content?.get(item)}
        </ITimelineItem>
      ))}
    </ITimeline>
  )
}
