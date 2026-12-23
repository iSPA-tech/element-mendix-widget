import type { ReactElement } from 'react'

export function EventText({ title, time, text }: { title?: string; time?: string; text?: string }): ReactElement {
  return (
    <>
      {title && <div className="ispa-timeline-event__title">{title}</div>}
      {time && <div className="ispa-timeline-event__time">{time}</div>}
      {text && <div className="ispa-timeline-event__text">{text}</div>}
    </>
  )
}
