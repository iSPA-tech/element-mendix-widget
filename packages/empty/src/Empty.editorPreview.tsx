import type { ReactElement } from 'react'
import { IEmpty } from '@ispa-tech/element-react'
import type { EmptyPreviewProps } from '../typings/EmptyProps'

export function preview({ class: className, styleObject, title, description, buttons: { renderer: Buttons }, simple }: EmptyPreviewProps): ReactElement {
  return (
    <IEmpty
      className={className}
      style={styleObject}
      title={title}
      description={description}
      simple={simple}
      action={
        <Buttons caption="Button">
          <div />
        </Buttons>
      }
    />
  )
}

export function getPreviewCss(): string {
  return require('./ui/Empty.css')
}
