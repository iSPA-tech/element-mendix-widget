import type { ReactElement } from 'react'
import { ICard } from '@ispa-tech/element-react'
import type { CardContainerProps } from '../typings/CardProps'
import './ui/Card.css'

export function Card({ class: className, style, title, extra, content, loading, size, bordered }: CardContainerProps): ReactElement {
  return (
    <ICard className={className} style={style} title={title?.value} extra={extra} size={size} bordered={bordered} loading={loading?.value === true}>
      {content}
    </ICard>
  )
}
