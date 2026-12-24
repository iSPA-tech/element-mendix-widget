import type { ReactElement } from 'react'
import { IReadMore } from '@ispa-tech/element-react'
import type { ReadMoreContainerProps } from '../typings/ReadMoreProps'
import './ui/ReadMore.css'

export function ReadMore({ class: className, style, text, content, lines, moreText, lessText }: ReadMoreContainerProps): ReactElement {
  return (
    <IReadMore className={className} style={style} lines={lines} moreLabel={moreText?.value} lessLabel={lessText?.value}>
      {/* The line breaks of a text that a user typed stay. */}
      {text?.value && <span style={{ whiteSpace: 'pre-line' }}>{text.value}</span>}
      {content}
    </IReadMore>
  )
}
