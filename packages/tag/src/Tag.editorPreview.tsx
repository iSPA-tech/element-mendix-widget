import type { ReactElement } from 'react'
import { ITag } from '@ispa-tech/element-react'
import { chosen, literal, withClass } from 'widget-shared'
import type { TagPreviewProps } from '../typings/TagProps'

export function preview(props: TagPreviewProps): ReactElement {
  const { class: className, styleObject, text, colourChoice, colour, colourValue, colourClass, bordered, onRemove } = props
  return (
    <ITag
      className={withClass(className, colourChoice, colourClass)}
      style={styleObject}
      color={colourChoice === 'value' ? colourValue : chosen(colourChoice, literal(colour))}
      bordered={bordered}
      closable={onRemove !== null}
    >
      {text || 'Tag'}
    </ITag>
  )
}

export function getPreviewCss(): string {
  return require('./ui/Tag.css')
}
