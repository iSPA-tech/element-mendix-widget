import type { ReactElement } from 'react'
import { ICard } from '@ispa-tech/element-react'
import type { CardPreviewProps } from '../typings/CardProps'

export function preview({ class: className, styleObject, title, extra, content, size, bordered }: CardPreviewProps): ReactElement {
  const Extra = extra.renderer
  const Content = content.renderer
  return (
    <ICard
      className={className}
      style={styleObject}
      title={title || undefined}
      extra={
        <Extra caption="End of the title bar">
          <div />
        </Extra>
      }
      size={size}
      bordered={bordered}
    >
      <Content caption="Content">
        <div />
      </Content>
    </ICard>
  )
}

export function getPreviewCss(): string {
  return require('./ui/Card.css')
}
