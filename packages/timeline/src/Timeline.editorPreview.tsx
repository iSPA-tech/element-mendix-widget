import type { ReactElement } from 'react'
import { ITimeline, ITimelineItem } from '@ispa-tech/element-react'
import { chosen, literal } from 'widget-shared'
import type { TimelinePreviewProps } from '../typings/TimelineProps'
import { EventText } from './EventText'

export function preview(props: TimelinePreviewProps): ReactElement {
  const Content = props.content.renderer
  const color = props.colourChoice === 'value' ? props.colourValue : chosen(props.colourChoice, literal(props.eventColor))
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
