import type { ReactElement } from 'react'
import { ITimeline, ITimelineItem } from '@ispa-tech/element-react'
import type { TimelinePreviewProps } from '../typings/TimelineProps'
import { EventText } from './EventText'

// An expression arrives as typed. A plain text ('success') can be shown; anything else is only known in the running app.
const literal = (expression: string): string | undefined => /^\s*'([^']*)'\s*$/.exec(expression)?.[1]

export function preview(props: TimelinePreviewProps): ReactElement {
  const Content = props.content.renderer
  const color = literal(props.eventColor)
  return (
    <ITimeline className={props.class} style={props.styleObject} progress={props.progress}>
      <ITimelineItem color={color}>
        <EventText title={props.eventTitle || 'Title'} time={props.eventTime} text={props.eventText} />
        <Content caption="Content of the event">
          <div />
        </Content>
      </ITimelineItem>
      <ITimelineItem color={color}>
        <EventText title={props.eventTitle || 'Title'} time={props.eventTime} text={props.eventText} />
      </ITimelineItem>
    </ITimeline>
  )
}

export function getPreviewCss(): string {
  return require('./ui/Timeline.css')
}
